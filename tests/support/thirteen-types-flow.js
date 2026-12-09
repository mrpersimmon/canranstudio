'use strict';
const {courseButton,restoredPracticeIndex}=require('./course-controls');
const {expect}=require('@playwright/test');
const legacy=require('./units1-30-tasks');
// Independent transcription of the reviewed teaching draft; no runtime answers.
const ANSWERS={
 '1-2':{
  listen:[{pairs:[['coat','外套'],['dress','连衣裙'],['skirt','半身裙']]},'pen','house','pencil','watch'],
  roles:[['这是','你的','手提包','吗？'],'女士请他重复。','very much','这是不是女士的手提包。','手提包'],
  manners:[{fills:['me']},'Yes?','Yes, it is.','女士',['Thank','you','very much']],
  trans:['Is this your book?','这是不是你的铅笔。',['Is','this','your car'],{fills:['Are']},['Am','I','a student'],'Are you a student?',{fills:['it is']},"No, it isn't.",{pairs:[['Is this your watch?','Yes, it is.'],['Are you ready?','Yes, I am.']],leftLabel:'问句',rightLabel:'肯定回答'},{fills:['is not']},['Are','you','ready'],{fills:['am']}],
  exam:[{fills:['Yes?','Yes, it is.']},"No, it isn't.",{fills:['你的','手提包']},'Pardon?','Excuse me!','铅笔',['Is','this','your coat'],'房子',['Am','I','ready'],{fills:['Are','am']}]
 },
 '25-26':{
  listen:[{pairs:[['on the left','在左边'],['on the right','在右边'],['in the middle','在中间']]},'refrigerator','kitchen','太太','用电的','炉灶；炊具','房间'],
  roles:['of the room','蓝色 · 左边','refrigerator'],
  observe:[['桌子上','有','一个瓶子'],{fills:['an','The']}],
  be:[{fills:['in']},{fills:['clean']},'It is in the cupboard.'],trans:[["There's",'a','fork','on','the','tin']],
  errands:['换成橱柜里干净的杯子。','Where is it?'],
  exam:['甲图','桌上有杯子。','左边 · 右边 · 中间','bottle · cup','It',{fills:['an','The']},['Where','is','the','bottle?'],'There is a bottle in the refrigerator.',"There's a clean cup on the table."]
 }
};
// Preserve the published answer sheet for the historical course fixtures.
const publishedGrammar = ANSWERS['1-2'].trans;
ANSWERS['1-2'].trans = publishedGrammar.filter((_, index) => index !== 1 && index !== 6);
async function select(room,answer){
 if(Array.isArray(answer)&&await room.locator('.translation-input').count()){
  const placed=room.getByRole('group',{name:'已选词块',exact:true});while(await placed.getByRole('button').count())await placed.getByRole('button').first().click();
 }
 return legacy.select(room,answer);
}
async function story(page,pair,base=''){
 await page.goto(`${base}/unit${pair}/#learn/text`);const room=page.locator('.stage-text');
 await expect(page.locator('html')).not.toHaveAttribute('data-course-preparing','',{timeout:30000});await expect(room).toBeVisible();
 if(await room.locator(':scope > .practice-finish').isVisible())return;
 const legacyFirst=pair==='1-2'&&!await page.locator('body[data-learning-shell]').count();
 const start=legacyFirst?room.locator('.stage-ctrl').getByRole('button',{name:/^(开始故事|开始看课文)$/}):courseButton(room,'startStory');
 if(await start.isVisible())await start.click();
 while(await room.getByRole('button',{name:'下一句',exact:true}).isVisible())await room.getByRole('button',{name:'下一句',exact:true}).click();
 const end=legacyFirst?room.locator('.stage-ctrl').getByRole('button',{name:/^(读完了|完成课文)$/}):courseButton(room,'finishStory');
 await end.click();
}
async function activity(page,pair,id,{base='',capture,keepAward=false,navigate=true,answers=ANSWERS[pair][id]}={}){
 await require('./reward-dialog').handleRewardDialog(page,keepAward);
 if(navigate)await page.goto(`${base}/unit${pair}/#learn/${id}`);const room=page.locator('.stage-'+id),items=answers;
 await expect(page.locator('html')).not.toHaveAttribute('data-course-preparing','',{timeout:30000});await expect(room).toBeVisible();
 const first=await restoredPracticeIndex(room,room.locator('.practice-finish:visible'));
 if(first===null)return;
 for(let i=first;i<items.length;i++){
  const check=room.getByRole('button',{name:'检查答案',exact:true});
  // A new scene can briefly hide its controls while the next question renders.
  // Distinguish that transition from a genuinely restored, checked answer.
  await expect(room.locator('.progress-copy')).toHaveText(`第 ${i+1} / ${items.length} 题`);
  await expect(check.or(room.locator('.fb').filter({hasText:/^答对了！$/}))).toBeVisible();
  if(await check.isVisible()){
   if(capture)await capture(room,i,'blank');
   await select(room,items[i]);await expect(check).toBeEnabled();await check.click();
  }
  await expect(room.locator('.fb')).toHaveText('答对了！');
  if(capture)await capture(room,i,'correct');
  let advance='下一题';
  if(i===items.length-1){
   advance=id==='exam'?'finishExam':'finishPractice';
   if(pair==='1-2'&&!await page.locator('body[data-learning-shell]').count())advance=id==='exam'?'完成挑战':'完成这一组';
  }
  await courseButton(room,advance).click();
 }
 // The two actions are prepared in the DOM, but are intentionally inaccessible
 // while the keepsake owns the foreground. Callers may keep that card open.
 await expect(room.getByRole('group',{name:'完成后的操作',exact:true,includeHidden:true}).getByRole('button',{includeHidden:true})).toHaveCount(2);
 if(!keepAward){
  await require('./reward-dialog').dismissRewardDialog(page);
  // Preserve the illustration's natural scroll position for short-screen
  // checks; the results need to be revealed, not forced into the viewport.
  await expect(room.locator('.completion-stats')).toBeVisible();
 }
}
async function complete(page,pair,base='',answers=ANSWERS[pair]){
 await story(page,pair,base);for(const [id,items] of Object.entries(answers))await activity(page,pair,id,{base,answers:items});
 await page.goto(`${base}/unit${pair}/#learn/certificate`);
 if(pair==='1-2')await expect(page.getByRole('article',{name:'我的纪念卡'})).toBeVisible();
 else await expect(page.getByRole('button',{name:'领取单元证书',exact:true})).toBeEnabled();
 // Completion and zero-error stars are separate in the five-zone edition.
 if(pair!=='1-2')await expect(page.locator('#starCount')).toHaveText('15');
}
module.exports={ANSWERS,publishedGrammar,select,story,activity,complete};
