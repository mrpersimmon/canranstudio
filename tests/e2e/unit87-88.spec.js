'use strict';
const {courseButton,courseReference,expectNoVerdict,expectRecordExample,expectCompletionDestination,expectResultIcons,expectRoundCounts,expectVocabulary,incorrectFeedback,openCourseReference,openLearningRecord}=require('../support/course-controls');
const {test,expect}=require('@playwright/test');
test.use(process.env.UNIT87_BROWSER==='webkit'?{browserName:'webkit'}:{});const {publishedIndex,activity,story,ANSWERS,select}=require('../support/unit8788');
test.use({actionTimeout:7000});
test('43题、五区五星、统一三卡、示范记录与零英语配音',async({page},info)=>{
 test.setTimeout(210000);const errors=[],voices=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(/\/audio\/|\/tts(?:\/|\?)/.test(r.url()))voices.push(r.url());});
 await story(page);await expect(page.locator('.bubble-row')).toHaveCount(13);await expect(page.locator('#starCount')).toHaveText('0');let n=0;
 for(const id of Object.keys(ANSWERS)){
  const room=await activity(page,id,{inspect:async(room,currentIndex,phase)=>{const i=publishedIndex(id,currentIndex);if(phase==='before'&&id==='exam'&&i===8)await expect(room.locator('.practice-context p')).toHaveText(['Started ten minutes ago.','Completion status: unknown.']);if(phase==='before'&&((id==='grammar'&&[0,3,6,13].includes(i))||(id==='apply'&&[1,3,6].includes(i))))await room.screenshot({path:info.outputPath(`${id}-${i+1}.png`)});}});
  await expect(page.locator('#starCount')).toHaveText(String(++n));await expect(room.getByRole('list',{name:'本轮成果'}).locator('li')).toHaveCount(3);
  await expectResultIcons(room);
  await expect(room.getByRole('group',{name:'完成后的操作'}).getByRole('button')).toHaveCount(2);
 }
 await openLearningRecord(page);await expectRecordExample(page,"当前结果与过去事实",true);await expectRecordExample(page,"撤去示范区分已结束和仍持续",false);await page.getByRole('button',{name:'关闭',exact:true}).click();await page.reload();await page.goto('/unit87-88/#learn/certificate');await expect(page.locator('.stage-certificate .story-award-paper')).toHaveAttribute('data-stars','5');await page.locator('.stage-certificate').screenshot({path:info.outputPath('card.png')});expect(await page.locator('img').evaluateAll(imgs=>imgs.every(i=>i.complete&&i.naturalWidth>0))).toBe(true);expect(errors).toEqual([]);expect(voices).toEqual([]);
});
test('26张图鉴、完整IPA、末组推进与刷新',async({page})=>{
 await page.goto('/unit87-88/#learn/words');const room=page.locator('.stage-words'),first=room.getByRole('button',{name:'attendant',exact:true});await expect(first).toContainText('/əˈtendənt/');await expect(first.locator('.word-meaning')).toBeHidden();await first.press('Enter');await expect(first.locator('.word-meaning')).toHaveText('接待员');await expect(courseButton(room, "previousWords")).toBeDisabled();const words=[];
 for(let i=0;i<5;i++){await expect(room.locator('.unit-word')).toHaveCount(i===4?2:6);words.push(...await room.locator('.unit-word strong').allTextContents());expect(await room.locator('.word-phonetic').evaluateAll(els=>els.every(e=>getComputedStyle(e).fontFamily.startsWith('Arial')))).toBe(true);if(i<4)await courseButton(room, "nextWords").click();}
 await expectVocabulary(page, words, ['attendant','bring','garage','crash','lamp-post','repair','try','brought','mechanic','ready','yet','still','finish','truth','bought','found','got','had','heard','left','lost','made','met','sent','swept','told']);await page.reload();await expect(room.locator('#wordPageProgress')).toHaveText('5 / 5');await room.getByRole('button',{name:'下一站：单词寻宝',exact:true}).click();await expect(page).toHaveURL(/#learn\/listen/);
});
test('连续错答、词块撤回、提示与刷新；订正后得星',async({page})=>{
 test.setTimeout(140000);await page.goto('/unit87-88/#learn/grammar');const room=page.locator('.stage-grammar'),check=room.getByRole('button',{name:'检查答案',exact:true});
 for(let i=0;i<2;i++){await select(room,'过去某一天几点丢的');await check.click();await expect(room.locator('.fb')).toHaveText(await incorrectFeedback(room));await expect(room.locator('.grammar-rule')).toBeHidden();await expect(room.locator('.is-correct')).toHaveCount(0);await page.reload();await room.getByRole('button',{name:'再试一次',exact:true}).click();}
 for(const[currentIndex,a]of ANSWERS.grammar.entries()){
  const i=publishedIndex('grammar',currentIndex);
  if(i===3){
   // The next frame focuses the grammar progress row. Wait for that transition
   // before Enter, then prove a real draft exists before testing its reload.
   await expect(room.locator('.progress-copy')).toHaveText('第 4 / 10 题');
   await expect(room.locator('.grammar-intro .practice-progress')).toBeFocused();
   const token=room.getByRole('group',{name:'待选词块',exact:true}).getByRole('button',{name:'They',exact:true});
   const undo=room.getByRole('group',{name:'已选词块',exact:true}).getByRole('button',{name:'撤回 They',exact:true});
   await token.press('Enter');await expect(undo).toBeVisible();await expect(check).toBeDisabled();
   await page.reload();await expect(undo).toBeVisible();await undo.click();await expect(undo).toHaveCount(0);await expect(check).toBeDisabled();
  }
  if(i===5){await room.getByRole('button',{name:'给点线索',exact:true}).click();await page.reload();await expect(room.locator('.practice-hint')).toBeVisible();}
  if(i>=14)await expect(room.getByRole('region',{name:'短示范'})).toHaveCount(0);
  await select(room,a);await check.click();await expect(room.locator('.fb')).toHaveText('答对了！');await courseButton(room, currentIndex===ANSWERS.grammar.length-1?"finishPractice":'下一题').click();
 }await expectRoundCounts(room.locator('.completion-number'), ['10','10','2']);await expect(page.locator('#starCount')).toHaveText('1');await page.reload();await expectRoundCounts(room.locator('.completion-number'), ['10','10','2']);await room.getByRole('button',{name:'再练一轮',exact:true}).click();await activity(page,'grammar');await expect(page.locator('#starCount')).toHaveText('1');
});
test('配对撤销、错误不消除选项、刷新保留但不代答',async({page})=>{
 await page.goto('/unit87-88/#learn/listen');const room=page.locator('.stage-listen'),check=room.getByRole('button',{name:'检查答案',exact:true});for(let i=0;i<2;i++){await select(room,ANSWERS.listen[i]);await check.click();await room.getByRole('button',{name:'下一题',exact:true}).click();}
 await select(room,{pairs:[['bring','带来']]});await expect(check).toBeDisabled();await page.reload();await expect(check).toBeDisabled();await room.getByRole('group',{name:'英文',exact:true}).getByRole('button',{name:'bring',exact:true}).click();await room.getByRole('group',{name:'词义',exact:true}).getByRole('button',{name:'带来',exact:true}).click();await expect(room.locator('.match-count')).toHaveText('已配 0 / 3 对');
 const wrong=[['bring','修理'],['repair','设法'],['try','带来']];await select(room,{pairs:wrong});await check.click();await expect(room.locator('.fb')).toHaveText(await incorrectFeedback(room));await expect(room.locator('.is-correct')).toHaveCount(0);await page.reload();await room.getByRole('button',{name:'再试一次',exact:true}).click();for(const[l,r]of wrong){await room.getByRole('group',{name:'英文',exact:true}).getByRole('button',{name:l,exact:true}).click();await room.getByRole('group',{name:'词义',exact:true}).getByRole('button',{name:r,exact:true}).click();}await select(room,ANSWERS.listen[2]);await check.click();await expect(room.locator('.fb')).toHaveText('答对了！');
});
test('检查正确才更新维修记录；第二题错两次三卡为7／8／2',async({page})=>{
 test.setTimeout(100000);await page.goto('/unit87-88/#learn/apply');const room=page.locator('.stage-apply'),check=room.getByRole('button',{name:'检查答案',exact:true}),world=room.locator('.garage-application');
 for(let i=0;i<8;i++){
  if(i===0)await expect(room.locator('.practice-context p')).toHaveText(['Car A · Repair record','The mechanic is still repairing the car.']);
  if(i===1)for(let k=0;k<2;k++){await select(room,['We','haven’t','repaired','your car']);await check.click();await expect(room.locator('.fb')).toHaveText(await incorrectFeedback(room));await expect(world).toHaveAttribute('data-opened','false');await page.reload();await room.getByRole('button',{name:'再试一次',exact:true}).click();for(const token of ['your car','repaired','haven’t','We'])await room.getByRole('button',{name:'撤回 '+token,exact:true}).click();}
  await select(room,ANSWERS.apply[i]);await expect(world).toHaveAttribute('data-opened','false');if(i===1){await page.reload();await expect(world).toHaveAttribute('data-opened','false');}await check.click();await expect(room.locator('.fb')).toHaveText('答对了！');await expect(world).toHaveAttribute('data-opened',String([0,1].includes(i)));
  if([0,1].includes(i)){await page.reload();await expect(world).toHaveAttribute('data-opened','true');await expect(world.locator('.record-page strong')).toHaveText(i===0?'Car A · 维修中':'Car B · 留言已写好');}await courseButton(room, i===7?"finishPractice":'下一题').click();
 }await expectRoundCounts(room.locator('.completion-number'), ['7','8','2']);await expect(page.locator('#starCount')).toHaveText('1');
});
test('两处填空未完成时不允许提交；刷新不代答',async({page})=>{
 test.setTimeout(90000);await page.goto('/unit87-88/#learn/exam');const room=page.locator('.stage-exam'),check=room.getByRole('button',{name:'检查答案',exact:true});for(let i=0;i<4;i++){await select(room,ANSWERS.exam[i]);await check.click();await expect(room.locator('.fb')).toHaveText('答对了！');await room.getByRole('button',{name:'下一题',exact:true}).click();}await room.getByRole('group',{name:'第1处填空',exact:true}).getByRole('button',{name:'met',exact:true}).click();await expect(check).toBeDisabled();await page.reload();await expect(check).toBeDisabled();await expectNoVerdict(room.locator('.fb'));await room.getByRole('group',{name:'第2处填空',exact:true}).getByRole('button',{name:'met',exact:true}).click();await expect(check).toBeEnabled();await check.click();await expect(room.locator('.fb')).toHaveText('答对了！');
});
test('全部声音失效也能完成五区',async({page})=>{test.setTimeout(210000);let failures=0;await page.route(/\.(mp3|wav|ogg)(?:\?|$)/,r=>{failures++;return r.abort();});await story(page);for(const id of Object.keys(ANSWERS))await activity(page,id);await expect(page.locator('#starCount')).toHaveText('5');expect(failures).toBeGreaterThan(0);});
test('88课4组问答、12组动词、Grammar与A6/B10完整参考',async({page},info)=>{
 await page.goto('/unit87-88/#learn/apply');await openCourseReference(page,'课本小参考 · 4组问答与12组动词');await expect(courseReference(page).locator(".reference-card")).toHaveCount(4);await expect(courseReference(page).locator(".reference-card").nth(2).locator('p')).toHaveText(['Have you had breakfast yet?','Yes, we have.','When did you have it?','We had it at half past seven.']);await expect(courseReference(page).locator(".verb-reference tbody tr")).toHaveCount(12);expect(await courseReference(page).locator(".verb-reference tbody tr").allTextContents()).toEqual(['buyboughtbought','findfoundfound','getgotgot','havehadhad','hearheardheard','leaveleftleft','loselostlost','makemademade','meetmetmet','sendsentsent','sweepsweptswept','telltoldtold']);await courseReference(page).locator(".reference-grid").screenshot({path:info.outputPath('materials.png')});
 await page.goto('/unit87-88/#learn/grammar');await openCourseReference(page,'语法小参考');for(const str of ['have／has＋过去分词','When did','did／didn’t后用原形','for本身不决定时态','since she left school','不保证事情对现在没有影响','bring–brought–brought'])await expect(courseReference(page).first()).toContainText(str);
 await page.goto('/unit87-88/#learn/certificate');await page.getByText('课后练习纸',{exact:true}).click();await expect(page.locator('#unitWriting ol').nth(0).locator('li')).toHaveCount(6);await expect(page.locator('#unitWriting ol').nth(1).locator('li')).toHaveCount(10);for(const text of ['He found his pen a minute ago.','I swept the floor this morning.','he / meet Mrs. Jones (two weeks ago)','she / tell him the truth (last night)','Did he buy a house last year?','Yes, they have already bought a new house.'])await expect(page.locator('#unitWriting')).toContainText(text);
});
for(const width of [320,390,768,1280])test(`${width}宽与短屏：题型、三卡、字体及操作`,async({page},info)=>{
 test.setTimeout(210000);await page.setViewportSize({width,height:width===320?568:width===390?500:844});
 for(const id of ['grammar','apply','exam']){
  const room=await activity(page,id,{inspect:async(room,currentIndex,phase)=>{const i=publishedIndex(id,currentIndex);if(phase==='before'){
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);expect(await room.locator('img').evaluateAll(els=>els.every(e=>e.complete&&e.naturalWidth>0))).toBe(true);
   for(const btn of await room.locator('button:visible').all()){const b=await btn.boundingBox();expect(b.height).toBeGreaterThanOrEqual(43);}
   if(id==='exam'||(id==='grammar'&&i>=14))await expect(room.getByRole('region',{name:'短示范'})).toHaveCount(0);
   if((id==='grammar'&&[2,9,13].includes(i))||(id==='apply'&&[1,4,6].includes(i)))await room.screenshot({path:info.outputPath(`${id}-${i}.png`)});
  }}});
  await room.locator('.completion-stats').scrollIntoViewIfNeeded();await expect(room.locator('.completion-card')).toHaveAttribute('data-result-motion','finished');await room.screenshot({path:info.outputPath(id+'-completed.png')});
  await expectCompletionDestination(room,id);
  const ys=await room.locator('.completion-stat').evaluateAll(els=>els.map(e=>e.getBoundingClientRect().y));expect(Math.max(...ys)-Math.min(...ys)).toBeLessThan(2);
  for(const btn of await room.getByRole('group',{name:'完成后的操作'}).getByRole('button').all())await btn.scrollIntoViewIfNeeded();
  expect(await room.locator('.completion-stat,.practice-finish-actions button').evaluateAll(els=>els.every(e=>{const b=e.getBoundingClientRect();return b.top>=0&&b.bottom<=innerHeight;}))).toBe(true);
 }
});
for(const width of [320,390,768,1280])test(`${width}宽：长词组音标翻卡不截断`,async({page},info)=>{
 await page.setViewportSize({width,height:844});await page.goto('/unit87-88/#learn/words');const room=page.locator('.stage-words');await expect(room.getByRole('button',{name:'attendant',exact:true})).toBeVisible();
 for(let i=0;i<5;i++){
  for(const card of await room.locator('.unit-word').all()){await card.click();expect(await card.evaluate(e=>e.scrollHeight<=e.clientHeight+2)).toBe(true);}
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);if(i===2)await room.screenshot({path:info.outputPath('long-word.png')});if(i<4)await courseButton(room, "nextWords").click();
 }
});
