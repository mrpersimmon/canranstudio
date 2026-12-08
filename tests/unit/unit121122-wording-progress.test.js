'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {definition,normalize}=require('../../server/progress');
const {validClaim}=require('../../core/award-rules');
const learning=require('../../server/learning');
const observer=require('../../server/public/learning-observer');
const {unitId,affected,originalQuestions,publishedNotebook,key}=require('../fixtures/unit121122-wording-progress.cjs');

for(const route of ['/','/lesson/'])test('121–122 wording keeps exact published assessment evidence at '+route,()=>{
 const unit=definition(process.cwd(),unitId,route),original=originalQuestions(unit),old=publishedNotebook(unit);
 assert.equal(Object.values(unit.questions).flat().length,70);
 assert.doesNotMatch(JSON.stringify(unit.questions),/宾语从句/);
 for(const [id,questions] of Object.entries(unit.questions)){
  assert.equal(JSON.stringify(unit.progressQuestions(questions)),JSON.stringify(original[id]),id);
 }
 const validated=normalize(old,unit,unitId,true);
 for(const id of affected){
  assert.ok(validClaim(unit,id,old.activity.unitAwardClaims[id]),id);
  assert.equal(validated.activity.unitCompleted[id],old.activity.unitCompleted[id],id);
  assert.deepEqual(validated.groups[key(id)],old.groups[key(id)],id);
  assert.deepEqual(validated.activity.unitAwardClaims[id],old.activity.unitAwardClaims[id],id);
 }
 assert.deepEqual(validated.records,old.records);
 const published={...unit,questions:original,progressQuestions:undefined};
 const oldObservations=learning.submissions(observer.snapshot(old),published,unitId);
 assert.ok(oldObservations.length>0);
 assert.deepEqual(learning.submissions(observer.snapshot(old),unit,unitId),oldObservations);
 const summary=learning.courseSummary({unit,course:unitId,value:old,observations:oldObservations});
 assert.equal(summary.hasHistoricalVersion,false);
 assert.equal(summary.completedActivities,3);
 assert.equal(Object.keys(normalize(publishedNotebook(unit,[],affected),unit,unitId,true).activity.unitAwardClaims).length,0);
});

test('121–122 wording does not accept changed prompts, changed answers, or invalid past submissions',()=>{
 const unit=definition(process.cwd(),unitId),old=publishedNotebook(unit);
 for(const field of ['prompt','answer','target']){
  const changed={...unit,questions:{...unit.questions,apply:unit.questions.apply.map((q,i)=>i===2?{...q,[field]:q[field]+' changed'}:q)}};
  assert.equal(validClaim(changed,'apply',old.activity.unitAwardClaims.apply),false,field);
  assert.equal(normalize(old,changed,unitId,true).activity.unitCompleted.apply,undefined,field);
 }
 for(const id of affected){
  const wrong=structuredClone(old);
  wrong.activity.unitAwardClaims[id].states[0].selection='not the answer';
  wrong.groups[key(id)].states[0].selection='not the answer';
  const normalized=normalize(wrong,unit,unitId,true);
  assert.equal(normalized.activity.unitAwardClaims[id],undefined,id);
  assert.equal(normalized.activity.unitCompleted[id],undefined,id);
 }
});
