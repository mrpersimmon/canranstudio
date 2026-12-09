'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const os = require('node:os');
const {definition, normalize, merge} = require('../../server/progress');
const {openStore} = require('../../server/store');
const {activities, submissions, courseSummary} = require('../../server/learning');
const {validClaim, isPerfectClaim, completionPolicy} = require('../../core/award-rules');
const {questionState} = require('../../review-bench/state-model');
const root = path.resolve(__dirname, '../..');
const courses = Object.keys(require('../support/required-rounds-baseline.json').courses);
const affected = courses.flatMap(course => Object.entries(definition(root,course,'/').priorRequiredQuestions || {})
  .map(([zone,previous]) => [course,zone,previous.length]));

function makeRound(unit, zone, questions, runId) {
  return {edition:unit.reward.edition, roundPolicy:completionPolicy(unit.reward.edition), runId,
    draftVersion:2, signature:questions.map(q=>q.id).join('|'), index:questions.length,
    contentSignature:JSON.stringify([unit.version,questions], (k,v)=>k==='hint'?undefined:v),
    states:questions.map(q=>questionState(q,runId,'correct'))};
}

for (const [course,zone,oldSize] of affected) {
  test(course+' '+zone+': exact cached awards, completion proof and correction history survive shortening',()=>{
    const unit=definition(root,course,'/'), old=unit.priorRequiredQuestions[zone], now=unit.questions[zone];
    assert.equal(old.length,oldSize);
    assert.equal(now.length,10);
    const removed=old.find(q=>!now.some(current=>current.id===q.id));
    const round=makeRound(unit,zone,old,'old-round'), fresh=makeRound(unit,zone,now,'new-round');
    Object.assign(round.states[old.indexOf(removed)], {attempts:2,firstCorrect:false});
    const key=course.replace('-','')+'-'+zone+'-practice/'+(unit.taskSessions?.[zone] || 'v1');
    const freshBook={groups:{[key]:fresh},records:{},activity:{unitCompleted:{[zone]:JSON.stringify([unit.version,now])}}};
    assert.deepEqual(normalize(freshBook,unit,course,true).groups[key],fresh,
      'a round started in the current version must survive sync and reload unchanged');
    const book={groups:{[key]:round},records:Object.fromEntries(round.states.map(s=>[s.questionId,s])),
      activity:{unitCompleted:{[zone]:JSON.stringify([unit.version,old])},unitAwardClaims:{[zone]:round}}};
    assert.ok(validClaim(unit,zone,round));
    assert.ok(isPerfectClaim(unit,zone,fresh));
    assert.equal(isPerfectClaim(unit,zone,round),false);
    assert.equal(validClaim(unit,zone,{...round,roundPolicy:unit.reward.edition}),false);
    // Retain the original signed proof; only the active completed exercise is projected.
    for(const currentOnly of [true,false]){
      const saved=normalize(book,unit,course,currentOnly), projected=saved.groups[key];
      assert.equal(saved.activity.unitCompleted[zone],JSON.stringify([unit.version,now]));
      assert.equal(saved.activity.unitAwardClaims[zone].contentSignature,round.contentSignature);
      assert.equal(saved.records[removed.id].attempts,2);
      assert.equal(saved.activity.priorRequiredCompletions[zone].index,oldSize);
      assert.equal(projected.runId,round.runId);
      assert.deepEqual(Array.from(projected.states,s=>s.questionId),Array.from(now,q=>q.id));
      assert.equal(projected.priorCorrectedCount,1);
      assert.equal(projected.priorRequiredSignature,round.signature);
      assert.ok(validClaim(unit,zone,projected));
      assert.equal(isPerfectClaim(unit,zone,projected),false);
      assert.equal(validClaim(unit,zone,{...projected,roundPolicy:unit.reward.edition}),false);
      const reloaded=normalize(merge(saved,normalize({},unit,course,currentOnly)),unit,course,currentOnly);
      assert.deepEqual(reloaded.groups[key],projected);
      assert.deepEqual(reloaded.activity.priorRequiredCompletions[zone],saved.activity.priorRequiredCompletions[zone]);
      assert.deepEqual(reloaded.records[removed.id],saved.records[removed.id]);
    }
    for(const invalid of [
      {...round,index:now.length,states:round.states.slice(0,now.length)},
      {...round,contentSignature:fresh.contentSignature},
      {...round,signature:fresh.signature},
      {...fresh,contentSignature:'[]'}, {...fresh,states:[...fresh.states].reverse()},
      {...fresh,states:fresh.states.map((s,i)=>i===0?{...s,runId:'other'}:s)},
      {...round,states:round.states.map((s,i)=>i===0?{...s,selection:'wrong'}:s)},
      {...round,priorCorrectedCount:1}, {...fresh,priorCorrectedCount:oldSize},
      {...fresh,priorCorrectedCount:null}
    ]){
      assert.equal(validClaim(unit,zone,invalid),false);
      assert.equal(normalize({...book,groups:{[key]:invalid}},unit,course,true).activity.unitCompleted[zone],undefined);
    }
  });
}

test('teacher totals retain old submissions under the old revision and count retained questions once',()=>{
  const course='unit5-6',zone='exam',unit=definition(root,course,'/');
  const old=unit.priorRequiredQuestions[zone], now=unit.questions[zone];
  const oldRound=makeRound(unit,zone,old,'kept-run'), newRound=makeRound(unit,zone,now,'kept-run');
  const oldRows=submissions({version:1,groups:[oldRound]},unit,course);
  const newRows=submissions({version:1,groups:[newRound]},unit,course);
  assert.equal(oldRows.length,old.length);
  assert.equal(newRows.length,now.length);
  assert.equal(oldRows[0].revision,activities({...unit,questions:{...unit.questions,[zone]:old}},course).find(s=>s.id===zone).revision);
  assert.notEqual(oldRows[0].revision,newRows[0].revision);
  const removed=oldRows.find(row=>!now.some(q=>q.id===row.question));
  const rows=[oldRows.find(r=>r.question===now[0].id),removed,newRows[0],newRows[1],
    {...newRows[2],revision:'unpublished'}];
  const summary=courseSummary({course,unit,observations:rows});
  const part=summary.activities.find(a=>a.id===zone);
  assert.equal(part.questionTotal,10);
  assert.equal(part.submitted,2);
  assert.equal(part.correct,2);
  assert.ok(summary.hasHistoricalVersion);
  assert.equal(submissions({version:1,groups:[{...oldRound,contentSignature:newRound.contentSignature}]},unit,course).length,0);
  // If a later change reuses an ID with different teaching content, the old
  // submission stays in history, not in the current set of answered questions.
  const revised={...unit,questions:{...unit.questions,[zone]:now.map((q,i)=>i===0?{...q,prompt:'a different task'}:q)}};
  const afterEdit=courseSummary({course,unit:revised,observations:[rows[0]]});
  assert.equal(afterEdit.activities.find(a=>a.id===zone).submitted,0);
  const key=course.replace('-','')+'-'+zone+'-practice/'+unit.taskSessions[zone];
  const book={groups:{[key]:oldRound},activity:{unitCompleted:{[zone]:JSON.stringify([unit.version,old])}}};
  assert.equal(normalize(book,revised,course,true).activity.unitCompleted[zone],undefined);
});

test('a late long-round star can finish the original card; a new short round and a replay keep its first date',t=>{
  const unit=definition(root,'unit5-6','/'), course=unit.id;
  const directory=fs.mkdtempSync(path.join(os.tmpdir(),'canran-cap-date-')), store=openStore(directory);
  t.after(()=>{store.close();fs.rmSync(directory,{recursive:true,force:true});});
  const group=store.createClass('题量验收');
  store.updateClass(group.id,group.name,[course]);
  const [student]=store.createStudents([{name:'验收同学',pinyin:'yanshoutongxue'}],group.id);
  const oldClaims=unit.reward.zones.map(({id})=>[id,makeRound(unit,id,unit.priorRequiredQuestions[id]||unit.questions[id],'old-'+id)]);
  const award=claims=>store.grantAwards(student.id,course,unit.reward,claims.filter(([zone,claim])=>validClaim(unit,zone,claim)));
  const four=award(oldClaims.filter(([zone])=>zone!=='exam'));
  assert.equal(Object.keys(four.zones).length,4);
  assert.equal(four.firstFullStarAt,null);
  const pending=oldClaims.find(([zone])=>zone==='exam'), issued=award([pending]);
  assert.equal(Object.keys(issued.zones).length,5);
  assert.equal(issued.zones.exam.runId,pending[1].runId);
  assert.equal(new Date(issued.firstFullStarAt).toISOString(),issued.firstFullStarAt);
  assert.deepEqual(award([pending]),issued);
  const short=makeRound(unit,'exam',unit.questions.exam,'after-shortening');
  assert.ok(validClaim(unit,'exam',short));
  assert.deepEqual(award([['exam',short]]),issued);
});
