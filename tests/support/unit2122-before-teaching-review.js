'use strict';
const {restoredPracticeIndex}=require('./course-controls');
const {expect}=require('@playwright/test');
const {select:commonSelect}=require('./units1-30-tasks');
const {ANSWERS:OLD,DIALOGUE,SPEAKERS}=require('./unit21-22-flow');
// Independent manuscript: reviewed source pages and target map, never runtime answers.
const PUBLISHED_ANSWERS={
listen:OLD.listen,roles:OLD.roles,
grammar:['me',{fills:['him','her']},{fills:['us','them']},{fills:['you','it']},['Give','her','the book,','please.'],['Which','book','do','you','want?'],{fills:['one','ones']},{fills:['him','his']},...OLD.be],
apply:[...OLD.observe,...OLD.trans,['Which','cups','do','you','want?']],
exam:[...OLD.exam,{fills:['I','me']},{fills:['us','them']},{fills:['you','it']},{fills:['one','ones']},['Which','books','do','you','want?'],{fills:['them','their']}]
};

async function select(room,answer){await commonSelect(room,answer);}
async function story(page,base=''){
 await page.goto(base+'/unit21-22/#learn/text');const room=page.locator('.stage-text');await expect(room).toBeVisible({timeout:30000});
 if(await room.getByRole('button',{name:'再看一遍',exact:true}).isVisible())return;
 if(await room.getByRole('button',{name:'开始看课文',exact:true}).isVisible())await room.getByRole('button',{name:'开始看课文',exact:true}).click();
 while(await room.getByRole('button',{name:'下一句',exact:true}).isVisible())await room.getByRole('button',{name:'下一句',exact:true}).click();
 await expect(room.locator('.btext span')).toHaveText(DIALOGUE);await expect(room.locator('.bname')).toHaveText(SPEAKERS);await room.getByRole('button',{name:'完成课文',exact:true}).click();
}
// This fixture restores the teaching presentation and shares the current
// assessments with the account site. Select its independent manuscript by ID.
const ANSWERS=require('./required-answers').requiredAnswers('unit21-22',PUBLISHED_ANSWERS);
async function activity(page,id,{base='',inspect,keepAward=false,expectPerfect=true}={}){
 await require('./reward-dialog').handleRewardDialog(page,keepAward);
 await page.goto(base+'/unit21-22/#learn/'+id);const room=page.locator('.stage-'+id),answers=ANSWERS[id];await expect(room).toBeVisible({timeout:30000});
 const index=await restoredPracticeIndex(room,room.locator('.practice-finish:visible'));
 if(index===null)return room;
 for(let i=index;i<answers.length;i++){const check=room.getByRole('button',{name:'检查答案',exact:true});await expect(room.locator('.progress-copy')).toHaveText(`第 ${i+1} / ${answers.length} 题`);await inspect?.(room,i,'before');if(await room.locator('.fb').innerText()!=='答对了！'){await select(room,answers[i]);await check.click();}await expect(room.locator('.fb')).toHaveText('答对了！');await inspect?.(room,i,'correct');await room.getByRole('button',{name:i===answers.length-1?'完成这一站':'下一题',exact:true}).click();}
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
module.exports={ANSWERS,DIALOGUE,SPEAKERS,select,story,activity};
