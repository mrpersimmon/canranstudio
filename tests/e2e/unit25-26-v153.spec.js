'use strict';
const {courseButton,openLearningRecord}=require('../support/course-controls');
const {test,expect}=require('@playwright/test');
const {ANSWERS,select,story}=require('../support/unit2526-fivezones');
const {definition}=require('../../server/progress');
const unit=definition(process.cwd(),'unit25-26','/');
test.use({actionTimeout:7000,...(process.env.UNIT2526_BROWSER==='webkit'?{browserName:'webkit'}:{})});
async function next(room,answer,last=false){await select(room,answer);await room.getByRole('button',{name:'检查答案',exact:true}).click();await expect(room.locator('.fb')).toHaveText('答对了！');await courseButton(room, last?"finishPractice":'下一题').click();}
test('保留的语法题在未答时展示短示范，实际提交后登记帮助',async({page},info)=>{
 const examples=new Map([
  ['u2526-five-g-there-it','There is a cup on the table. It is clean.'],
  ['u2526-five-g-there-answers','Is there a book on the desk? Yes, there is.'],
  ['u2526-five-g-in-meanings','in the room / in a red dress / in Chinese']
 ]);
 await page.setViewportSize({width:320,height:568});await page.goto('/unit25-26/#learn/grammar');
 const room=page.locator('.stage-grammar');
 for(const [i,answer] of ANSWERS.grammar.entries()){
  const id=unit.questions.grammar[i].id;
  if(examples.has(id)){
   await room.screenshot({path:info.outputPath(id+'-unanswered.png')});
   await expect(room.getByRole('region',{name:'短示范',exact:true})).toContainText(examples.get(id));
   await expect(room.getByRole('button',{name:'检查答案',exact:true})).toBeDisabled();
   expect(await page.evaluate(id=>JSON.parse(localStorage.getItem('canran:unit25-26:learning:v1')).records[id],id)).toBeUndefined();
  }
  await next(room,answer,i===ANSWERS.grammar.length-1);
 }
 const records=await page.evaluate(()=>JSON.parse(localStorage.getItem('canran:unit25-26:learning:v1')).records);
 for(const id of examples.keys())expect(records[id].revealed).toBe(true);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
});
for(const[area,id,lines]of [
 ['roles','u2526-v1-story-it-v153',['The refrigerator is white.','It is on the right.']],
 ['exam','u2526-v1-final-v2-states-v153',['There is a bottle on the table.','The bottle is empty.','There is a cup on the table, too.','The cup is clean.']]
])test(`${id}在未选和刷新后提供完整原文依据`,async({page},info)=>{
 const number=unit.questions[area].findIndex(q=>q.id===id)+1;
 expect(number).toBeGreaterThan(0);
 await page.setViewportSize({width:320,height:568});if(area==='roles')await story(page);await page.goto('/unit25-26/#learn/'+area);const room=page.locator('.stage-'+area);for(const a of ANSWERS[area].slice(0,number-1))await next(room,a);
 await room.screenshot({path:info.outputPath(area+'-'+number+'-unanswered.png')});for(const line of lines)await expect(room.locator('.practice-context')).toContainText(line);await expect(room.getByRole('button',{name:'检查答案',exact:true})).toBeDisabled();await page.reload();for(const line of lines)await expect(room.locator('.practice-context')).toContainText(line);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);await next(room,ANSWERS[area][number-1],number===ANSWERS[area].length);
});
test('前版房间位置综合题保留教材原文，供旧练习升级核验',()=>{
 const id='u2526-v1-final-v2-room-v153';
 expect(unit.questions.exam.some(q=>q.id===id)).toBe(false);
 const old=unit.priorRequiredQuestions.exam.find(q=>q.id===id);
 expect(old.display.material.split('\n')).toEqual(['The refrigerator is white.','It is on the right.','The cooker is blue.','It is on the left.','There is a table in the middle of the room.']);
});
test('五轮故事的手记说明准确，原题身份和已存目标不因标签修正改变',async({page},info)=>{
 await page.goto('/unit25-26/#learn/apply');const room=page.locator('.stage-apply');for(const a of ANSWERS.apply.slice(0,3))await next(room,a);await expect(room.locator('.task-reading-turn')).toHaveCount(5);await expect(room.locator('.task-reading')).not.toContainText('Here you are.');await select(room,ANSWERS.apply[3]);await room.getByRole('button',{name:'检查答案',exact:true}).click();await openLearningRecord(page);const note=page.getByRole('dialog',{name:'学习记录',exact:true});await note.screenshot({path:info.outputPath('notebook-story-target.png')});await expect(note).toContainText('整合请求、属性与位置');await expect(note).not.toContainText('整合六轮故事');
 const r=await page.evaluate(()=>JSON.parse(localStorage.getItem('canran:unit25-26:learning:v1')).records['u2526-five-a-cup-story']);expect(r.target).toBe('整合六轮故事中的物品条件与位置');expect(r.attempts).toBe(1);
});
