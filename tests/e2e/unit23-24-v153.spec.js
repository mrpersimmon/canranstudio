'use strict';
const {courseButton}=require('../support/course-controls');
const {test,expect}=require('@playwright/test');
const {ANSWERS,select,story}=require('../support/unit2324-fivezones');
const unit=require('../../server/progress').definition(process.cwd(),'unit23-24','/');
test.use({actionTimeout:7000,...(process.env.UNIT2324_BROWSER==='webkit'?{browserName:'webkit'}:{})});
async function next(room,answer,last=false){await select(room,answer);await room.getByRole('button',{name:'检查答案',exact:true}).click();await expect(room.locator('.fb')).toHaveText('答对了！');await courseButton(room, last?"finishPractice":'下一题').click();}
test('两道继承复习题在未答时有短示范，并只向本次提交登记帮助',async({page},info)=>{
 await page.setViewportSize({width:320,height:568});await page.goto('/unit23-24/#learn/grammar');const room=page.locator('.stage-grammar');for(const answer of ANSWERS.grammar.slice(0,7))await next(room,answer);
 const model=room.getByRole('region',{name:'短示范',exact:true});await room.screenshot({path:info.outputPath('grammar-8-unanswered.png')});await expect(model).toContainText('The pens are on the table.');await expect(model).not.toContainText('甲组');await next(room,ANSWERS.grammar[7]);
 await room.screenshot({path:info.outputPath('grammar-9-unanswered.png')});await expect(model).toContainText('Give me my book, please.');await expect(model).toContainText('Give us our pens, please.');await expect(model).not.toContainText('Give us our umbrellas');await next(room,ANSWERS.grammar[8],true);
 const book=await page.evaluate(()=>JSON.parse(localStorage.getItem('canran:unit23-24:learning:v1')));for(const id of ['u2324-v1-on-contact','u2324-v1-recipient-us'])expect(book.records[id].revealed).toBe(true);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
});
test('回指题在选择和提示前显示请求原文，刷新仍能据原文判断',async({page},info)=>{
 await page.setViewportSize({width:320,height:568});
 await story(page);await page.goto('/unit23-24/#learn/roles');const room=page.locator('.stage-roles');await next(room,ANSWERS.roles[0]);await room.screenshot({path:info.outputPath('roles-2-unanswered.png')});await expect(room.locator('.practice-context')).toContainText('Give me some glasses please, Jane.');await expect(room.locator('.practice-context')).toContainText('No, not those. The ones on the shelf.');await expect(room.locator('.practice-context')).not.toContainText('ones代替');await expect(room.getByRole('button',{name:'检查答案',exact:true})).toBeDisabled();await page.reload();await expect(room.locator('.practice-context')).toContainText('Give me some glasses please, Jane.');await next(room,ANSWERS.roles[1],true);
});
test('接收者双空题保留部分作答，综合题明确区分物主和收件人',async({page},info)=>{
 await page.setViewportSize({width:320,height:568});
 const grammarIndex=unit.questions.grammar.findIndex(q=>q.id==='u2324-five-g-receivers');
 expect(grammarIndex).toBeGreaterThanOrEqual(0);
 await page.goto('/unit23-24/#learn/grammar');const grammar=page.locator('.stage-grammar');
 for(const answer of ANSWERS.grammar.slice(0,grammarIndex))await next(grammar,answer);
 const check=grammar.getByRole('button',{name:'检查答案',exact:true});
 await expect(grammar.locator('.practice-context')).toContainText('Tim是男孩，接收衬衫；两个孩子接收书。');
 await expect(check).toBeDisabled();await select(grammar,{fills:['him']});await page.reload();
 await expect(grammar.getByRole('group',{name:'第1处填空',exact:true}).getByRole('button',{name:'him',exact:true})).toHaveAttribute('aria-pressed','true');
 await expect(check).toBeDisabled();
 await grammar.getByRole('group',{name:'第2处填空',exact:true}).getByRole('button',{name:'them',exact:true}).click();
 await check.click();await expect(grammar.locator('.fb')).toHaveText('答对了！');
 const examIndex=unit.questions.exam.findIndex(q=>q.id==='u2324-v1-final-v2-recipient');
 expect(examIndex).toBeGreaterThanOrEqual(0);
 await page.goto('/unit23-24/#learn/exam');const exam=page.locator('.stage-exam');
 for(const answer of ANSWERS.exam.slice(0,examIndex))await next(exam,answer);
 await exam.screenshot({path:info.outputPath('exam-recipient-unanswered.png')});
 await expect(exam).toContainText('这是 Tom 的书，但 Tom 请你交给 Jane（女士）。');
 await expect(exam.locator('.grammar-model')).toHaveCount(0);
 await expect(exam.getByRole('button',{name:'检查答案',exact:true})).toBeDisabled();
 await next(exam,'her');
});
test('前版递回请求的原文和两个正确答案保留在历史题组',()=>{
 const id='u2324-tasks-v4-exam-our-us-v153';
 expect(unit.questions.exam.some(q=>q.id===id)).toBe(false);
 const old=unit.priorRequiredQuestions.exam.find(q=>q.id===id);
 expect(old.display.material).toContain('他们请简把这些盒子递回给自己。');
 expect(JSON.parse(old.answer)).toEqual(['our','us']);
});
test('候选杯组先由简拿起，被否定后放回，再换拿搁板杯组',async({page},info)=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/unit23-24/#learn/text');const room=page.locator('.stage-text');
 for(let i=0;i<8;i++){await courseButton(room, i?'下一句':"startStory").click();const jane=room.locator('.jane .cast-image'),man=room.locator('.man .cast-image');
  await expect(room.locator('.table-set'))[i===2||i===3?'toBeHidden':'toBeVisible']();await expect(room.locator('.shelf-set'))[i<4?'toBeVisible':'toBeHidden']();
  await expect(jane).toHaveAttribute('data-holding',String(i>=2&&i<6));await expect(man).toHaveAttribute('data-holding',String(i>=6));
  if(i===2||i===3){await expect(jane).toHaveAttribute('alt','简双手托着桌上的候选杯组');await room.screenshot({path:info.outputPath('candidate-held-'+i+'.png')});}
  if(i===4){await expect(jane).toHaveAttribute('alt','简双手托着从搁板取下的目标杯组');await page.reload();await expect(room.locator('.btext span')).toHaveCount(5);await expect(room.locator('.table-set')).toBeVisible();await expect(room.locator('.shelf-set')).toBeHidden();await room.screenshot({path:info.outputPath('shelf-held-after-reload.png')});}
 }
});
