'use strict';
const {courseButton,restoredPracticeIndex}=require('./course-controls');
const {expect}=require('@playwright/test');
const {select:commonSelect}=require('./units1-30-tasks');
// Independent answer sheet reviewed against source pages and the teaching brief.
// Never read runtime answer fields or inject records and stars.
const ANSWERS={
listen:['beard',{pairs:[['during the trip','旅行期间'],['a trip','一次旅行'],['travel','旅行（动词）']]},{pairs:[['offer','提供；提出'],['job','工作'],['guess','猜']]},{fills:['grew']},'小猫','我拍了一张照片','我把胡子刮掉了',{locate:'during'}],
roles:['Mike','旅行时认识的人','不能，原文没有说明we是否包含Scott','Scott赞叹这条船漂亮','那个人提供过工作机会，未说明Mike是否接受','I是Mike，you是Scott','Mike自己','旅行期间留了胡子，回家时刮掉','他说妻子不喜欢那胡子','不能，只知道Mike这样描述妻子的喜好'],
grammar:[{fills:['I met','I took']},'That’s the man who offered me a job.',['The man','standing behind the counter','is Ben'],'The boy on the blue bike is Ben.','The woman I spoke to is May.',{fills:['you','me']},{fills:['a','an']},['How','beautiful','the ship','is'],{fills:['What','How']},['The woman','reading by the window','is May']],
apply:['A',['The man','standing by the ship','is Ben'],'That’s right. This is the film you told me about.',{fills:['on','about']},'What beautiful ships!',['How','beautifully','she','sings'],['That’s right.','This is something','you must decide','about'],'不能，仍需保留Ben travelled on这段辨认线索'],
exam:['旅行期间的Mike',{fills:['I saw','I bought']},['The people','waiting by the door','are our friends'],{fills:['was reading']},'The house we live in is small.',{fills:['bought']},'What beautiful flowers!','What lovely weather!',['How','quickly','he','runs'],'Mike说妻子不喜欢那胡子，这是他给出的刮胡子理由']
};

async function select(room,answer){if(answer?.locate)await room.locator('.locate-sentence').getByRole('button',{name:answer.locate,exact:true}).click();else await commonSelect(room,answer);}
async function story(page,base=''){
 await page.goto(base+'/unit123-124/#learn/text');const room=page.locator('.stage-text');await expect(room).toBeVisible({timeout:30000});
 if(await room.locator(':scope > .practice-finish').isVisible())return;
 if(await courseButton(room, "startStory").isVisible())await courseButton(room, "startStory").click();
 while(await room.getByRole('button',{name:'下一句',exact:true}).isVisible())await room.getByRole('button',{name:'下一句',exact:true}).click();
 await courseButton(room, "finishStory").click();
}
async function activity(page,id,{base='',inspect,keepAward=false}={}){
 await require('./reward-dialog').handleRewardDialog(page,keepAward);
 await page.goto(base+'/unit123-124/#learn/'+id);const room=page.locator('.stage-'+id),answers=ANSWERS[id];await expect(room).toBeVisible({timeout:30000});
 const index=await restoredPracticeIndex(room);
 if(index===null){if(!keepAward)await require('./reward-dialog').finishRewardPresentation(page,room);return room;}
 for(let i=index;i<answers.length;i++){
  const check=room.getByRole('button',{name:'检查答案',exact:true});await expect(check).toBeDisabled();await expect(room.locator('.progress-copy')).toHaveText('第 '+(i+1)+' / '+answers.length+' 题');await inspect?.(room,i,'before');await select(room,answers[i]);await check.click();
  await expect(room.locator('.fb')).toHaveText('答对了！');await inspect?.(room,i,'correct');await courseButton(room, i===answers.length-1?"finishPractice":'下一题').click();
 }
 await expect(room.locator('.completion-number')).toHaveText([String(answers.length),String(answers.length),'0']);
 if(!keepAward)await require('./reward-dialog').finishRewardPresentation(page,room);return room;
}
module.exports={ANSWERS,select,story,activity};
