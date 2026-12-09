'use strict';
const {test, expect} = require('@playwright/test');
const {adminLogin, createStudent, studentLogin} = require('./helpers');
const {readyCourse} = require('../support/course-controls');
const {definition} = require('../../server/progress');
const {questionState} = require('../../review-bench/state-model');

const base = process.env.AWARD_TEST_BASE || '/lesson/';
const course = 'unit1-2', zone = 'trans', key = 'unit12-trans-practice/five-zones-v1';

for (const version of ['原版','精简版']) test(version+'另一轮已在服务器完成，本机长轮的有效草稿优先续做，修改过的旧题组不会覆盖服务器成绩',async({page,browser})=>{
  test.setTimeout(75000);
  await adminLogin(page,base);
  const student=await createStudent(page,'题量升级','还包同学',[/^Lesson 1–2 /]);
  const {page:p,context}=await studentLogin(browser,student,base);
  try {
    await p.goto(base+course+'/#learn/trans');await readyCourse(p);
    const u=definition(process.cwd(),course,base),old=u.priorRequiredQuestions[zone];
    const contentSignature=JSON.stringify([u.version,old],(k,v)=>k==='hint'?undefined:v);
    const origin=new URL(p.url()).origin,headers={Origin:origin};
    const enter=() => p.request.post(base+'api/courses/'+course+'/enter',{headers,data:{}}).then(r=>r.json());
    const access=await enter(), runId='already-completed-elsewhere';
    const peer=version==='原版'?old:u.questions[zone], states=peer.map(q=>questionState(q,runId,'correct'));
    const saved={draftVersion:2,runId,index:peer.length,signature:peer.map(q=>q.id).join('|'),
      contentSignature:JSON.stringify([u.version,peer],(k,v)=>k==='hint'?undefined:v),states,roundPolicy:u.reward.edition+':completed-round-v1'};
    const response=await p.request.post(base+'api/progress',{headers,data:{
      studentId:access.student.id,course,grant:access.grant,generation:access.progress.generation,epoch:access.systemUpgrade?.epoch,
      value:{groups:{[key]:saved},records:{},activity:{unitCompleted:{[zone]:JSON.stringify([u.version,peer])},
        unitAwardClaims:{[zone]:{edition:u.reward.edition,...saved}}}}
    }});
    expect(response.ok()).toBe(true);
    const canonical=await enter();
    expect(canonical.progress.value.groups[key].index).toBe(10);
    expect(canonical.progress.priorRequiredSignatures[key]).toBe(old.map(q=>q.id).join('|'));
    if(version==='原版')expect(canonical.progress.value.groups[key].priorRequiredSignature).toBe(saved.signature);
    else expect(canonical.progress.value.groups[key]).toEqual(saved);
    const partialId='unfinished-on-this-device';
    const half={...saved,runId:partialId,index:2,signature:old.map(q=>q.id).join('|'),contentSignature,
      states:old.slice(0,2).map(q=>questionState(q,partialId,'correct'))};
    half.states.push({...questionState(old[2],partialId,'before'),tokens:[old[2].tokens.indexOf('Is')]});
    const loadDraft=async(draft)=>{
      await p.evaluate(({key,draft})=>{
        const storageKey=CanranCore.unit12.progress.learningKey;
        const book=JSON.parse(localStorage.getItem(storageKey));
        book.groups[key]=draft;
        localStorage.setItem(storageKey,JSON.stringify(book));
      },{key,draft});
      await p.reload();await readyCourse(p);
    };
    await loadDraft(half);
    const room=p.locator('.stage-trans');
    await expect(room.locator('.progress-copy')).toHaveText('第 2 / 10 题');
    await expect(room.getByRole('group',{name:'已选词块'})).toContainText('Is');
    const run=()=>p.evaluate(key=>JSON.parse(localStorage.getItem(CanranCore.unit12.progress.learningKey)).groups[key].runId,key);
    expect(await run()).toBe(partialId);
    await expect(p.locator('#starCount')).toHaveText('1');
    // The IDs alone are insufficient. In this candidate only the old prompt
    // is altered; the genuine completed server round remains available.
    const changed=JSON.parse(contentSignature);changed[1][1].prompt+='（与发布版不同）';
    await loadDraft({...half,contentSignature:JSON.stringify(changed)});
    await expect(room.locator('.completion-stats')).toBeVisible();
    expect(await run()).toBe(runId);
    await expect(p.locator('#starCount')).toHaveText('1');
  }finally{await context.close();}
});
