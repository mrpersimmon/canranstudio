'use strict';
const {courseButton,restoredPracticeIndex}=require('./course-controls');
const {expect}=require('@playwright/test');
const {select:commonSelect}=require('./units1-30-tasks');
const {ANSWERS:OLD,DIALOGUE,SPEAKERS}=require('./unit17-18-flow');
// Independent manuscript: reviewed source pages and target map, never runtime answers.
const PUBLISHED_ANSWERS={
listen:OLD.listen,
roles:[...OLD.roles,'Jackson评价Michael和Jeremy'],
grammar:[
 'She is Anna.',"They're engineers.",{fills:['is','are']},OLD.forms[0],
 {pairs:[['child','children'],['foot','feet'],['tooth','teeth'],['mouse','mice']],leftLabel:'单数',rightLabel:'复数'},
 {fills:['Englishmen','Germans']},{fills:['sheep','deer']},{fills:['is','are']},{fills:['are','are']},{fills:['person','police officer']},
 'one head of cattle',{fills:['are']},{fills:['is','is']},'School Friends is a book.',{fills:['are','are']},{fills:['is','are']},
 'These clothes are clean.','The goods are ready.',{fills:['They','Their']},['Those','women','are','nurses.']
],
apply:[...OLD.refer,...OLD.trans],
exam:[...OLD.exam,
 {fills:['children','feet']},{fills:['teeth','mice']},'Englishmen / Germans',{fills:['deer','sheep']},{fills:['is','are']},
 {fills:['are','are']},{fills:['person','people']},{fills:['are']},{fills:['is','is']},{fills:['is','are']},
 'These clothes are new.','水域',['Who','are','those','women?']
]};
const ANSWERS = require('./required-answers').requiredAnswers('unit17-18', PUBLISHED_ANSWERS);

async function select(room,answer){await commonSelect(room,answer);}
async function story(page,base=''){
 await page.goto(base+'/unit17-18/#learn/text');const room=page.locator('.stage-text');await expect(room).toBeVisible({timeout:30000});
 if(await room.locator(':scope > .practice-finish').isVisible())return;
 if(await courseButton(room, "startStory").isVisible())await courseButton(room, "startStory").click();
 while(await room.getByRole('button',{name:'下一句',exact:true}).isVisible())await room.getByRole('button',{name:'下一句',exact:true}).click();
 await expect(room.locator('.btext span')).toHaveText(DIALOGUE);await expect(room.locator('.bname')).toHaveText(SPEAKERS);await courseButton(room, "finishStory").click();
}
async function activity(page,id,{base='',inspect,keepAward=false,expectPerfect=true}={}){
 await require('./reward-dialog').handleRewardDialog(page,keepAward);
 await page.goto(base+'/unit17-18/#learn/'+id);const room=page.locator('.stage-'+id),answers=ANSWERS[id];await expect(room).toBeVisible({timeout:30000});
 const index=await restoredPracticeIndex(room,room.locator('.practice-finish:visible'));
 if(index===null)return room;
 for(let i=index;i<answers.length;i++){const check=room.getByRole('button',{name:'检查答案',exact:true});await expect(room.locator('.progress-copy')).toHaveText(`第 ${i+1} / ${answers.length} 题`);await inspect?.(room,i,'before');await select(room,answers[i]);await check.click();await expect(room.locator('.fb')).toHaveText('答对了！');await inspect?.(room,i,'correct');await courseButton(room, i===answers.length-1?"finishPractice":'下一题').click();}
 if(expectPerfect)await expect(room.locator('.completion-number')).toHaveText([String(answers.length),String(answers.length),'0']);
 if(!keepAward){
  const card=room.locator('.completion-card');
  // A server-confirmed award may appear after numeric results are already in
  // the DOM. Follow the public settlement sequence before the next activity.
  await room.locator('.completion-stats').scrollIntoViewIfNeeded();
  await expect(card).toHaveAttribute('data-result-motion','finished');
 }
 return room;
}
module.exports={PUBLISHED_ANSWERS,ANSWERS,DIALOGUE,SPEAKERS,select,story,activity};
