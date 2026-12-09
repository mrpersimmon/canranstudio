'use strict';
const {courseButton,courseReference,courseWord,expectRecordExample,expectResultIcons,expectRoundCounts,expectVocabulary,incorrectFeedback,openCourseReference,openLearningRecord}=require('../support/course-controls');
const {test,expect}=require('@playwright/test');const {publishedIndex,activity,story,ANSWERS}=require('../support/unit5960');const {select}=require('../support/unit5960');
test.use({actionTimeout:7000});
test('43题、五区五星、统一三卡、示范记录与零英语配音',async({page},info)=>{
 test.setTimeout(150000);const errors=[],voices=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(/\/audio\/|\/tts(?:\/|\?)/.test(r.url()))voices.push(r.url());});
 await story(page);await expect(page.locator('.bubble-row')).toHaveCount(16);await expect(page.locator('#starCount')).toHaveText('0');let n=0;
 for(const id of Object.keys(ANSWERS)){
  const room=await activity(page,id,{inspect:async(room,currentIndex,phase)=>{const i=publishedIndex(id,currentIndex);if(phase==='before'&&((id==='grammar'&&[0,5,9,13].includes(i))||(id==='apply'&&[0,4,7].includes(i))))await room.screenshot({path:info.outputPath(`${id}-${i+1}.png`)});}});
  await expect(page.locator('#starCount')).toHaveText(String(++n));await expect(room.getByRole('list',{name:'本轮成果'}).locator('li')).toHaveCount(3);
  await expectResultIcons(room);
  await expect(room.getByRole('group',{name:'完成后的操作'}).getByRole('button')).toHaveCount(2);
 }
 await openLearningRecord(page);
 await expectRecordExample(page,"have表达拥有",true);await expectRecordExample(page,"把you-and-Penny换成we",true);await expectRecordExample(page,"独立完成提问及否定短答",false);
 await page.getByRole('button',{name:'关闭',exact:true}).click();await page.reload();
 await page.goto('/unit59-60/#learn/certificate');await expect(page.locator('.stage-certificate .story-award-paper')).toHaveAttribute('data-stars','5');await page.locator('.stage-certificate').screenshot({path:info.outputPath('card.png')});
 expect(await page.locator('img').evaluateAll(imgs=>imgs.every(i=>i.complete&&i.naturalWidth>0))).toBe(true);expect(errors).toEqual([]);expect(voices).toEqual([]);
});
test('34张购物图鉴完整、IPA、末组推进与刷新',async({page})=>{
 await page.goto('/unit59-60/#learn/words');const room=page.locator('.stage-words'),first=room.getByRole('button',{name:'envelope',exact:true});await expect(first).toContainText('/ˈenvələʊp/');await expect(first.locator('.word-meaning')).toBeHidden();await first.press('Enter');await expect(first.locator('.word-meaning')).toHaveText('信封');await expect(courseButton(room, "previousWords")).toBeDisabled();const words=[];
 for(let i=0;i<6;i++){await expect(room.locator('.unit-word')).toHaveCount(i===5?4:6);words.push(...await room.locator('.unit-word strong').allTextContents());expect(await room.locator('.word-phonetic').evaluateAll(els=>els.every(e=>getComputedStyle(e).fontFamily.startsWith('Arial')))).toBe(true);if(i<5)await courseButton(room, "nextWords").click();}
 await expectVocabulary(page, words, ['envelope','writing paper','shop assistant','size','pad','glue','chalk','change','large','small','cheese','butter','eggs','jam','honey','bread','biscuits','potatoes','tomatoes','peas','beans','cabbages','lettuces','bananas','grapes','peaches','steak','mince','chicken','whisky','beer','wine','tobacco','soap']);
 await page.reload();await expect(room.locator('#wordPageProgress')).toHaveText('6 / 6');await room.getByRole('button',{name:'下一站：单词寻宝',exact:true}).click();await expect(page).toHaveURL(/#learn\/listen/);
});
test('语法错两次、部分填空、撤回、提示及刷新；订正后得星',async({page})=>{
 test.setTimeout(100000);await page.goto('/unit59-60/#learn/grammar');const room=page.locator('.stage-grammar'),check=room.getByRole('button',{name:'检查答案',exact:true});
 for(let i=0;i<2;i++){await select(room,'正在吃');await check.click();await expect(room.locator('.fb')).toHaveText(await incorrectFeedback(room));await expect(room.locator('.grammar-rule')).toBeHidden();await expect(room.locator('.is-correct')).toHaveCount(0);await page.reload();await room.getByRole('button',{name:'再试一次',exact:true}).click();}
 for(const[currentIndex,a]of ANSWERS.grammar.entries()){
  const i=publishedIndex('grammar',currentIndex);
  if(i===2){
   await expect(room.locator('.progress-copy')).toHaveText(`第 ${currentIndex+1} / ${ANSWERS.grammar.length} 题`);
   await expect(room.locator('.grammar-intro .practice-progress')).toBeFocused();
   await room.getByRole('group',{name:'待选词块'}).getByRole('button',{name:'I',exact:true}).press('Enter');
   await expect(room.getByRole('group',{name:'已选词块',exact:true}).getByRole('button',{name:'撤回 I',exact:true})).toBeVisible();
   await page.reload();await room.getByRole('button',{name:'撤回 I',exact:true}).click();await expect(check).toBeDisabled();}
  if(i===1){await room.getByRole('group',{name:'第1处填空',exact:true}).getByRole('button',{name:'have',exact:true}).click();await page.reload();await expect(check).toBeDisabled();await room.getByRole('group',{name:'第1处填空',exact:true}).getByRole('button',{name:'have',exact:true}).click();}
  if(i===7){await room.getByRole('button',{name:'给点线索',exact:true}).click();await page.reload();await expect(room.locator('.practice-hint')).toBeVisible();}
  if([10,11,12,13].includes(i))await expect(room.getByRole('region',{name:'短示范'})).toHaveCount(0);
  await select(room,a);await check.click();await expect(room.locator('.fb')).toHaveText('答对了！');await courseButton(room, currentIndex===ANSWERS.grammar.length-1?"finishPractice":'下一题').click();
 }
 await expectRoundCounts(room.locator('.completion-number'), ['10','10','2']);await expect(page.locator('#starCount')).toHaveText('1');await page.reload();await expectRoundCounts(room.locator('.completion-number'), ['10','10','2']);await room.getByRole('button',{name:'再练一轮',exact:true}).click();await activity(page,'grammar');await expect(page.locator('#starCount')).toHaveText('1');
});
test('配对可撤销、错项不消除、刷新不代答',async({page})=>{
 await page.goto('/unit59-60/#learn/listen');const room=page.locator('.stage-listen'),check=room.getByRole('button',{name:'检查答案',exact:true});
 await select(room,'envelope');await check.click();await room.getByRole('button',{name:'下一题',exact:true}).click();
 await select(room,{pairs:[['writing paper','信纸']]});await expect(check).toBeDisabled();await page.reload();await expect(check).toBeDisabled();
 await room.getByRole('group',{name:'英文',exact:true}).getByRole('button',{name:'writing paper',exact:true}).click();await room.getByRole('group',{name:'词义',exact:true}).getByRole('button',{name:'信纸',exact:true}).click();await expect(room.locator('.match-count')).toHaveText('已配 0 / 2 对');
 const wrong=[['writing paper','信笺簿'],['pad','信纸']];await select(room,{pairs:wrong});await check.click();await expect(room.locator('.fb')).toHaveText(await incorrectFeedback(room));await expect(room.locator('.is-correct')).toHaveCount(0);await page.reload();await room.getByRole('button',{name:'再试一次',exact:true}).click();
 for(const[l,r]of wrong){await room.getByRole('group',{name:'英文',exact:true}).getByRole('button',{name:l,exact:true}).click();await room.getByRole('group',{name:'词义',exact:true}).getByRole('button',{name:r,exact:true}).click();}await select(room,ANSWERS.listen[1]);await check.click();await expect(room.locator('.fb')).toHaveText('答对了！');
});
test('胶水只在检查正确后装袋，错两次后为4／8／2',async({page})=>{
 test.setTimeout(90000);await page.goto('/unit59-60/#learn/apply');const room=page.locator('.stage-apply'),check=room.getByRole('button',{name:'检查答案',exact:true}),world=room.locator('.stationery-application');
 for(let i=0;i<8;i++){
  if(i===4){for(let k=0;k<2;k++){await select(room,'a box of chalk');await check.click();await expect(room.locator('.fb')).toHaveText(await incorrectFeedback(room));await expect(world).toHaveAttribute('data-sent','false');await page.reload();await room.getByRole('button',{name:'再试一次',exact:true}).click();}}
  await select(room,ANSWERS.apply[i]);await expect(world).toHaveAttribute('data-sent','false');if(i===4){await page.reload();await expect(world).toHaveAttribute('data-sent','false');}
  await check.click();await expect(room.locator('.fb')).toHaveText('答对了！');await expect(world).toHaveAttribute('data-sent',String(i===4));
  if(i===4){await page.reload();await expect(world).toHaveAttribute('data-sent','true');await expect(world.locator('.packing-item')).toHaveCount(1);}
  await courseButton(room, i===7?"finishPractice":'下一题').click();
 }await expectRoundCounts(room.locator('.completion-number'), ['4','8','2']);await expect(page.locator('#starCount')).toHaveText('1');
});
test('全部声音失效也能完成五区',async({page})=>{test.setTimeout(150000);let failures=0;await page.route(/\.(mp3|wav|ogg)(?:\?|$)/,r=>{failures++;return r.abort();});await story(page);for(const id of Object.keys(ANSWERS))await activity(page,id);await expect(page.locator('#starCount')).toHaveText('5');expect(failures).toBeGreaterThan(0);});
test('Lesson60十二整点、24个物品与A5/B9书写材料',async({page})=>{
 await page.goto('/unit59-60/#learn/apply');await openCourseReference(page,'几点钟 · 12个整点');await expect(courseReference(page).locator(".clock-grid .reference-card")).toHaveCount(12);await expect(courseReference(page).locator(".clock-grid .reference-card").first()).toContainText('It is one o’clock.');await expect(courseReference(page).locator(".clock-grid .reference-card").last()).toContainText('It is twelve o’clock.');
 await openCourseReference(page,'货架问答 · 24种物品');await expect(courseReference(page).locator(".reference-grid .reference-card")).toHaveCount(24);await expect(courseReference(page).locator(".reference-grid .reference-card").first()).toContainText('Do you have any cheese?');await expect(courseReference(page).locator(".reference-grid .reference-card").last()).toContainText('Do you have any soap?');
 await page.goto('/unit59-60/#learn/certificate');await page.getByText('课后练习纸',{exact:true}).click();await expect(page.locator('#unitWriting ol').nth(0).locator('li')).toHaveCount(5);await expect(page.locator('#unitWriting ol').nth(1).locator('li')).toHaveCount(9);
});
for(const width of [320,390,768,1280])test(`${width}宽与短屏：题型、三卡、字体及操作`,async({page},info)=>{
 test.setTimeout(160000);await page.setViewportSize({width,height:width===320?568:width===390?500:844});
 for(const id of ['grammar','apply','exam']){
  const room=await activity(page,id,{inspect:async(room,currentIndex,phase)=>{const i=publishedIndex(id,currentIndex);if(phase==='before'){
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);expect(await room.locator('img').evaluateAll(els=>els.every(e=>e.complete&&e.naturalWidth>0))).toBe(true);
   for(const btn of await room.locator('button:visible').all()){const b=await btn.boundingBox();expect(b.height).toBeGreaterThanOrEqual(43);}
   if(id==='exam'||(id==='grammar'&&[10,11,12,13].includes(i)))await expect(room.getByRole('region',{name:'短示范'})).toHaveCount(0);
   if((id==='grammar'&&[0,10,13].includes(i))||(id==='apply'&&[1,4,7].includes(i)))await room.screenshot({path:info.outputPath(`${id}-${i}.png`)});
  }}});
  await room.locator('.completion-stats').scrollIntoViewIfNeeded();await expect(room.locator('.completion-card')).toHaveAttribute('data-result-motion','finished');await room.screenshot({path:info.outputPath(id+'-completed.png')});
  const ys=await room.locator('.completion-stat').evaluateAll(els=>els.map(e=>e.getBoundingClientRect().y));expect(Math.max(...ys)-Math.min(...ys)).toBeLessThan(2);
  for(const btn of await room.getByRole('group',{name:'完成后的操作'}).getByRole('button').all())await btn.scrollIntoViewIfNeeded();
  expect(await room.locator('.completion-stat,.practice-finish-actions button').evaluateAll(els=>els.every(e=>{const b=e.getBoundingClientRect();return b.top>=0&&b.bottom<=innerHeight;}))).toBe(true);
 }
});
for(const width of [320,390,768,1280])test(`${width}宽：长词组与音标不截断`,async({page},info)=>{
 await page.setViewportSize({width,height:844});await page.goto('/unit59-60/#learn/words');const room=page.locator('.stage-words');
 await expect(await courseWord(room,'shop assistant')).toBeVisible();expect(await room.locator('.unit-word strong,.word-phonetic').evaluateAll(els=>els.every(e=>e.scrollWidth<=e.clientWidth+1))).toBe(true);await room.screenshot({path:info.outputPath('long-words.png')});
});
