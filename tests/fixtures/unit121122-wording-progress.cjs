'use strict';
const assert=require('node:assert/strict');
const awardRules=require('../../core/award-rules');

const unitId='unit121-122';
const affected=['grammar','apply','exam'];
// This fixture describes the published pre-fix signatures independently of
// the production projection. It fails if a real assessment change sneaks in.
const originalQuestions=unit=>{
  const legacy=JSON.parse(JSON.stringify(unit.questions));
  const question=id=>Object.values(legacy).flat().find(q=>q.id==='u121122-v1-'+id);
  const who=question('g-object-who');
  who.explanation='who在这类宾语从句中很常见，原文不是错误示范；不把合法变体设成错项。';
  who.workshop.rule=who.explanation;
  question('g-preposition').target='宾语从句保留必要介词';
  question('a-books').target='根据记录组织宾语从句';
  question('e-whom').target='独立组织whom宾语从句';
  return legacy;
};
const contentSignature=(unit,items)=>JSON.stringify([unit.version,items],(key,value)=>key==='hint'?undefined:value);
const key=id=>'unit121122-'+id+'-practice/v1';
function correct(q,runId){
  const state={questionId:q.id,runId,checked:true,correct:true,selection:q.answer,attempts:1,firstCorrect:true,hintUsed:false};
  if(q.type==='wordbank'||q.type==='order'){
    let text='';state.tokens=[];
    while(text!==q.answer){
      const next=q.tokens.findIndex((token,i)=>!state.tokens.includes(i)&&
        (q.answer===text+token||q.answer.startsWith(text+token+' ')));
      assert.ok(next>=0,q.id);state.tokens.push(next);text+=q.tokens[next];
      if(text!==q.answer)text+=' ';
    }
  }
  if(q.type==='cloze')state.fills=JSON.parse(q.answer);
  if(q.type==='match')state.pairs=JSON.parse(q.answer);
  if(q.type==='handoff'){const [object,recipient]=JSON.parse(q.answer);state.handoff={object,recipient};}
  return state;
}
function publishedNotebook(unit,completed=affected,partiallyDone=[]){
  const orig=originalQuestions(unit);
  const book={version:1,groups:{},records:{},activity:{unitCompleted:{},unitAwardClaims:{}}};
  for(const id of [...completed,...partiallyDone]){
    const items=orig[id],runId='before-wording-'+id,done=completed.includes(id),index=done?items.length:2;
    const states=items.slice(0,index).map(q=>correct(q,runId));
    for(const [i,state] of states.entries())book.records[state.questionId]={...state,target:items[i].target,prompt:items[i].prompt};
    const signature=contentSignature(unit,items),roundPolicy=awardRules.completionPolicy(unit.reward.edition);
    book.groups[key(id)]={index,runId,states,roundPolicy,draftVersion:2,signature:items.map(q=>q.id).join('|'),contentSignature:signature};
    if(done){
      book.activity.unitCompleted[id]=JSON.stringify([unit.version,items]);
      book.activity.unitAwardClaims[id]={edition:unit.reward.edition,roundPolicy,index,runId,states,contentSignature:signature};
    }
  }
  return book;
}
module.exports={unitId,affected,originalQuestions,publishedNotebook,key};
