'use strict';
const {returnToHome}=require('../support/student-document');
const {courseTimeline,readyCourse}=require('../support/course-controls');
const sharp = require('sharp');
const { test, expect } = require('@playwright/test');
const { adminLogin, createStudent, addStudent, studentLogin, openCourseSettings } = require('./helpers');
const { finishZone, readStory } = require('../support/unit1-2-award-flow');

test.use({ actionTimeout: 10000, browserName: process.env.UNIT12_REVIEW_BROWSER || 'chromium' });

// Exercise page behaviour only after the loader exposes the actual page.
// Keep the ordinary assertion/action deadlines; the loader owns preparation.
async function readyUnit(page){await readyCourse(page);await expect(page.locator('html')).not.toHaveAttribute('data-course-painting','',{timeout:30000});}
async function gotoUnit(page,url){await page.goto(url);await readyUnit(page);}

async function expectManagedLearning(page, account, mount, status, stars) {
  await page.goto(mount + 'admin/');
  await page.getByLabel('查找学生（姓名或学号）').fill(account.number);
  await page.locator('.student-row').filter({ hasText: account.number }).getByRole('button', { name:'查看学习进度', exact:true }).click();
  const row = page.locator('[data-learning-course="unit1-2"]');
  await expect(row.locator('.learning-state')).toHaveText(status);
  await expect(row.getByLabel(`已获得 ${stars} 颗星`, { exact:true })).toBeVisible();
}
test('账号姓名、跨设备五星、首次日期、重开练习与学生隔离', async ({ browser, page }) => {
  test.setTimeout(180000);
  const mount = process.env.AWARD_TEST_BASE || '/lesson/';
  await adminLogin(page, mount);
  const account = await createStudent(page, '纪念卡测试班', '小雨', [/Lesson 1–2/]);
  const other = await addStudent(page, '小明');
  const longName = '热爱探险和英语学习的小朋友李明小明';
  const longAccount = await addStudent(page, longName);
  const first = await studentLogin(browser, account, mount);
  const learner = first.page, base = mount + 'unit1-2/';
  const errors=[];learner.on('pageerror',error=>errors.push(error.message));
  await gotoUnit(learner, base + '#learn/trans');
  // A course entry first prepares its package and fonts. The following
  // assertion measures the ready lesson, not an arbitrary 5-second load race.
  await expect(learner.locator('html')).not.toHaveAttribute('data-course-preparing','',{timeout:30000});
  await expect(learner.locator('.stage-trans').getByRole('button', { name:'Is this your book?', exact:true })).toBeVisible();
  await first.context.setOffline(true);
  // Continue answering the already open page while offline. Reloading this
  // same URL tests a separate offline-entry contract, not offline submission.
  await finishZone(learner, 'trans', { base, keepAward: true, navigate: false });
  await expect(learner.locator('.stage-trans .award-round-result')).toHaveText('已在本机获得 · 待同步 · 一次全对');
  await expect(learner.locator('#starCount')).toHaveText('1');
  const reveal=learner.getByRole('dialog',{name:/纪念卡结算/});
  await expect(reveal).toBeVisible();
  await require('../support/reward-dialog').dismissRewardDialog(learner);
  const offlineResult = learner.locator('.stage-trans .completion-card');
  await offlineResult.locator('.completion-stats').scrollIntoViewIfNeeded();
  await expect(offlineResult).toHaveAttribute('data-result-motion', 'finished');
  await first.context.setOffline(false);
  await expect(learner.locator('#starCount')).toHaveText('1');
  await expect(learner.locator('#studentSyncStatus')).toHaveText('已同步');
  // This offline round has already presented its result. The later real
  // confirmation updates the award ledger without replaying a foreground card.
  await expect(reveal).not.toBeVisible();
  await expect(offlineResult).toHaveAttribute('data-result-motion', 'finished');
  await expectManagedLearning(page, account, mount, '学习中', 1);
  const second = await studentLogin(browser, account, mount);
  await expect(second.page.locator('.course').filter({ hasText:'Lesson 1–2' })).toContainText('1 / 5');
  await gotoUnit(second.page, base + '#learn/certificate');
  await expect(second.page.locator('#certificateName')).toHaveText('小雨');
  await expect(second.page.getByRole('group', { name:'已获得 1 / 5 颗星' })).toBeVisible();
  await expect(second.page.getByLabel('纪念卡上的名字')).toHaveCount(0);
  await expect(second.page.locator('#certificateDate')).toBeHidden();
  await second.context.close();
  const workshop = learner.locator('.stage-trans');
  await workshop.getByRole('button', { name:'再练一轮', exact:true }).click();
  await workshop.getByRole('button', { name:'This is your book.', exact:true }).click();
  await workshop.getByRole('button', { name:'检查答案', exact:true }).click();
  await learner.reload(); await readyUnit(learner);
  await expect(workshop.getByRole('button', { name:'再试一次', exact:true })).toBeVisible();
  await expect(learner.locator('#starCount')).toHaveText('1');
  await readStory(learner, base);
  for (const [index, id] of ['roles','listen','manners','exam'].entries()) {
    await finishZone(learner, id, { base, keepAward:true });
    await expect(reveal.getByRole('group', { name:`已获得 ${index + 2} / 5 颗星`, exact:true })).toBeVisible();
    await expect(reveal).not.toHaveAttribute('data-dismissible', 'false'); await reveal.press('Escape');
  }
  await expect(learner.locator('#starCount')).toHaveText('5');
  await expect(learner.locator('#studentSyncStatus')).toHaveText('已同步');
  await expectManagedLearning(page, account, mount, '已完成', 5);
  // The fifth star was earned without opening or downloading the card.
  await gotoUnit(learner, base + '#learn/certificate');
  await expect(learner.locator('#certificateDate')).toBeVisible();
  const firstDate = await learner.locator('#certificateDate').textContent();
  const card=learner.getByRole('article',{name:'我的纪念卡'});
  await expect.poll(()=>card.locator('img').evaluateAll(images=>images.every(image=>image.complete&&image.naturalWidth>0))).toBe(true);
  await learner.evaluate(()=>document.fonts.ready);
  for (const width of [320,390,768,1280]) {
    await learner.setViewportSize({width,height:width>=768?720:844});
    await gotoUnit(learner, base + '#learn/certificate');
    await expect(card.locator('#certificateName')).toHaveText('小雨');
    await expect(learner.getByLabel('纪念卡上的名字')).toHaveCount(0);
    await expect.poll(()=>card.locator('img').evaluateAll(images=>images.every(image=>image.complete&&image.naturalWidth>0))).toBe(true);
    await learner.evaluate(()=>document.fonts.ready);
    const toolbar=await courseTimeline(learner).boundingBox();
    const bounds=await card.boundingBox();
    const contentWidth=await learner.evaluate(()=>document.documentElement.clientWidth);
    expect(bounds.y).toBeGreaterThanOrEqual(toolbar.y+toolbar.height-1);
    expect(bounds.width).toBeLessThanOrEqual(Math.min(contentWidth,720));
    expect(Math.abs(bounds.width/bounds.height-1640/880)).toBeLessThan(.02);
    expect(Math.abs(bounds.x+bounds.width/2-contentWidth/2)).toBeLessThan(2);
    const actions=await learner.locator('.story-award-actions').boundingBox();
    expect(actions.y+actions.height).toBeLessThanOrEqual(width>=768?720:844);
    expect(await learner.evaluate(()=>document.documentElement.scrollWidth)).toBe(contentWidth);
    await learner.screenshot({path:`output/login/award-compact-${width}.png`});
    const download=learner.waitForEvent('download');
    await learner.getByRole('button',{name:'保存动图',exact:true}).click();
    const file=await download;expect(file.suggestedFilename()).toBe('Lesson1-2-礼貌小帮手.gif');
    const filePath=`output/login/award-compact-export-${width}.gif`;await file.saveAs(filePath);
    const info=await sharp(filePath,{animated:true}).metadata();
    expect(info.format).toBe('gif');expect(info.width).toBe(984);expect(info.pageHeight).toBe(528);expect(info.pages).toBe(60);expect(info.loop).toBe(0);
  }
  const save=learner.getByRole('button',{name:'保存动图',exact:true});
  // Exercise a browser export failure, even when all images are cached by the worker.
  await learner.evaluate(()=>{
    const original=CanvasRenderingContext2D.prototype.getImageData;
    CanvasRenderingContext2D.prototype.getImageData=function(){
      CanvasRenderingContext2D.prototype.getImageData=original;throw new Error('Canvas export unavailable');
    };
  });
  await save.click();await expect(learner.locator('.story-award-status')).toContainText('请再试一次');
  const retryDownload=learner.waitForEvent('download');await save.click();await retryDownload;
  await learner.clock.setFixedTime(new Date(Date.now() + 3 * 86400000));
  await learner.reload(); await readyUnit(learner); await expect(learner.locator('#certificateDate')).toHaveText(firstDate);
  await openCourseSettings(learner);
  await learner.getByRole('button', { name:'重开本课', exact:true }).click();
  await Promise.all([
    learner.waitForEvent('load'),
    learner.getByRole('button', { name:'确认重开练习', exact:true }).click()
  ]);
  await readyUnit(learner);
  await expect(learner.getByRole('group', { name:'已获得 5 / 5 颗星' })).toBeVisible();
  await expect(learner.locator('#certificateDate')).toHaveText(firstDate);
  await expectManagedLearning(page, account, mount, '未开始', 5);
  await gotoUnit(learner, base + '#learn/trans');
  await expect(learner.locator('.stage-trans')).toContainText('第 1 / 10 题');
  const fresh = await studentLogin(browser, account, mount);
  await gotoUnit(fresh.page, base + '#learn/certificate');
  await expect(fresh.page.getByRole('group', { name:'已获得 5 / 5 颗星' })).toBeVisible();
  await expect(fresh.page.locator('#certificateDate')).toHaveText(firstDate);
  const different = await studentLogin(browser, other, mount);
  await gotoUnit(different.page, base + '#learn/certificate');
  await expect(different.page.locator('#certificateName')).toHaveText('小明');
  await expect(different.page.getByRole('group', { name:'已获得 0 / 5 颗星' })).toBeVisible();
  await expect(different.page.locator('#certificateDate')).toBeHidden();
  const longStudent=await studentLogin(browser,longAccount,mount);
  for (const width of [320,390,768,1280]) {
    await longStudent.page.setViewportSize({width,height:900});
    await gotoUnit(longStudent.page, base+'#learn/certificate');
    const name=longStudent.page.locator('#certificateName');
    await expect(name).toHaveText(longName);
    await expect(longStudent.page.getByLabel('纪念卡上的名字')).toHaveCount(0);
    await longStudent.page.evaluate(()=>document.fonts.ready);
    expect(await name.evaluate(el=>el.scrollHeight<=el.clientHeight+1&&el.scrollWidth<=el.clientWidth+1)).toBe(true);
    await longStudent.page.locator('.story-award-panel').screenshot({path:`output/login/award-compact-long-name-${width}.png`});
  }
  await longStudent.context.close();
  expect(errors).toEqual([]);
  await Promise.all([first.context.close(), fresh.context.close(), different.context.close()]);
});

// An unfinished correction earns nothing until the whole round is solved.
test('错答尚未得星，订正完成后获星并可继续学习',async({browser,page})=>{
 const mount=process.env.AWARD_TEST_BASE||'/lesson/';
 await adminLogin(page,mount);const account=await createStudent(page,'订正续学班','继续学习同学',[/Lesson 1–2/]);
 const student=await studentLogin(browser,account,mount);
 try{
  const p=student.page,base=mount+'unit1-2/';await gotoUnit(p, base+'#learn/trans');const room=p.locator('.stage-trans');
  await room.getByRole('button',{name:'This is your book.',exact:true}).click();await room.getByRole('button',{name:'检查答案',exact:true}).click();
  await expect(p.locator('#studentSyncStatus')).toHaveText('已同步');
  await expectManagedLearning(page, account, mount, '学习中', 0);
  await room.getByRole('button',{name:'再试一次',exact:true}).click();await finishZone(p,'trans',{base});
  await expect(p.locator('#starCount')).toHaveText('1');await expect(p.locator('#studentSyncStatus')).toHaveText('已同步');
  const home=await returnToHome(p);
  await expect(home.locator('.journey-dock').getByRole('link',{name:'继续学习：礼貌小帮手',exact:true})).toBeVisible();
 }finally{await student.context.close();}
});
