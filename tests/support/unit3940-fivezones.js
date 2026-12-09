'use strict';
const {courseButton,restoredPracticeIndex}=require('./course-controls');
const {expect}=require('@playwright/test');
const {select:commonSelect}=require('./unit39-40-flow');
const {ANSWERS:OLD,DIALOGUE}=require('./unit39-40-flow');
// Independent manuscript: reviewed source pages and target map, never runtime answers.
const SPEAKERS=['Sam','Penny','Sam','Sam','Penny','Sam','Penny','Penny','Penny','Penny','Sam','Sam','Penny'];
const PUBLISHED_ANSWERS={listen:OLD.listen,roles:OLD.roles,
grammar:[{cloze:['close']},{cloze:['Be','be']},'Don’t touch the vase.',{cloze:['in front of','in the front of']},{cloze:['to']},{cloze:['them off']},'温和地提醒小心。',...OLD.observe],
apply:[...OLD.be,...OLD.trans,'从要求对方穿，改成自己说打算穿。'],
exam:[...OLD.exam,{cloze:['be']},'Don’t open the box.',{cloze:['in the front of','in front of']},'不能，还需要语气和上下文。','Don’t open the window.']};
const ANSWERS = require('./required-answers').requiredAnswers('unit39-40', PUBLISHED_ANSWERS);

async function select(room,answer){await commonSelect(room,answer);}
async function story(page,base=''){
 await page.goto(base+'/unit39-40/#learn/text');const room=page.locator('.stage-text');await expect(room).toBeVisible({timeout:30000});
 if(await room.locator(':scope > .practice-finish').isVisible())return;
 if(await courseButton(room, "startStory").isVisible())await courseButton(room, "startStory").click();
 while(await room.getByRole('button',{name:'下一句',exact:true}).isVisible())await room.getByRole('button',{name:'下一句',exact:true}).click();
 await expect(room.locator('.btext span')).toHaveText(DIALOGUE);await expect(room.locator('.bname')).toHaveText(SPEAKERS);await courseButton(room, "finishStory").click();
}
async function activity(page,id,{base='',inspect,keepAward=false,expectPerfect=true}={}){
 await require('./reward-dialog').handleRewardDialog(page,keepAward);
 await page.goto(base+'/unit39-40/#learn/'+id);const room=page.locator('.stage-'+id),answers=ANSWERS[id];await expect(room).toBeVisible({timeout:30000});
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
