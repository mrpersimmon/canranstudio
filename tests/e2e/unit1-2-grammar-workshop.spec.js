"use strict";
const {expectRoundCounts}=require('../support/course-controls');
const { test, expect } = require('@playwright/test');
const flow = require('../support/thirteen-types-flow');
const { finishRewardPresentation } = require('../support/reward-dialog');
test.use({ actionTimeout: 5000, reducedMotion: 'reduce' });

test('旧锦囊入口进入连续十题，短示范与答对小结嵌入题目', async ({ page }) => {
  await page.goto('/unit1-2/#learn/phrases');
  const room = page.getByRole('region', { name: '语法小工坊', exact: true });
  await expect(room).toBeVisible();
  await expect(page).toHaveURL(/#learn\/trans$/);
  await expect(room.locator('.progress-copy')).toHaveText('第 1 / 10 题');
  await expect(room.getByRole('region', { name: '短示范' })).toContainText('This is your pen.');
  await expect(room.getByRole('region', { name: '短示范' })).toContainText('Is this your pen?');
  const check = room.getByRole('button', { name: '检查答案', exact: true });
  await expect(check).toBeDisabled();
  await flow.select(room, 'This is your book.'); await check.click();
  await expect(room.locator('.fb')).toHaveText('答错了，再试试。');
  await expect(room.locator('.grammar-rule')).toBeHidden();
  await expect(room.locator('.is-correct')).toHaveCount(0);
  await room.getByRole('button', { name: '再试一次', exact: true }).click();
  await flow.select(room, 'Is this your book?'); await check.click();
  await expect(room.locator('.grammar-rule')).toContainText('询问');
  await room.getByRole('button', { name: '下一题', exact: true }).click();
  await expect(room.locator('.progress-copy')).toHaveText('第 2 / 10 题');
  await expect(room.getByRole('heading', {name:'用词块问：这是你的小汽车吗？'})).toBeVisible();
  await expect(check).toBeDisabled();
});

test('十题循序学习，are 与 am 不混教，提示和错答保留，结算统计实际提交次数', async ({ page }) => {
  test.setTimeout(60000);
  const errors = [], voice = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('request', r => { if (/\/audio\/|\/tts(?:\/|\?)/.test(r.url())) voice.push(r.url()); });
  await page.goto('/unit1-2/#learn/trans');
  const room = page.locator('.stage-trans');
  for (const [i, answer] of flow.ANSWERS['1-2'].trans.entries()) {
    const check = room.getByRole('button', { name: '检查答案', exact: true });
    await expect(room.locator('.progress-copy')).toHaveText(`第 ${i + 1} / 10 题`);
    await expect(check).toBeDisabled();
    if (i === 2) {
      await expect(room).toContainText('You are a student.');
      for (let attempt = 0; attempt < 2; attempt++) {
        await flow.select(room, { fills: [attempt ? 'Am' : 'Is'] }); await check.click();
        await expect(room.locator('.fb')).toHaveText('答错了，再试试。');
        await expect(room.locator('.grammar-rule')).toBeHidden();
        await expect(room.locator('.is-correct')).toHaveCount(0);
        await page.reload();
        await expect(room.locator('.progress-copy')).toHaveText('第 3 / 10 题');
        await room.getByRole('button', { name: '再试一次', exact: true }).click();
      }
    }
    if (i === 3) {
      await expect(room).toContainText('用词块问：我是学生吗？');
      // This grammar scene completes next-question focus on the progress row.
      await expect(room.locator('.grammar-intro .practice-progress')).toBeFocused();
      const bank = room.getByRole('group', { name: '待选词块', exact: true });
      const undo = room.getByRole('group', { name: '已选词块', exact: true }).getByRole('button', { name: '撤回 Am', exact: true });
      await bank.getByRole('button', { name: 'Am', exact: true }).press('Enter');
      await expect(undo).toBeVisible();
      await expect(check).toBeDisabled(); await page.reload();
      await expect(room.getByRole('group', { name: '已选词块', exact: true })).toContainText('Am');
      await expect(undo).toBeVisible();
      await expect(check).toBeDisabled();
    }
    if (i === 4) {
      await expect(room).toContainText('I 指说话人；you 指听话人。');
      await expect(room).toContainText('I am a student.');
      await room.getByRole('button', { name: '给点线索', exact: true }).click();
      await expect(room.locator('.practice-hint')).toContainText('现在换男士直接问她');
      await page.reload(); await expect(room.locator('.practice-hint')).toBeVisible();
    }
    if (i >= 8) {
      await expect(room.getByRole('region', { name: '短示范' })).toHaveCount(0);
      await expect(room.locator('.grammar-phase')).toHaveCount(0);
      await expect(room.locator('.fb')).toHaveText(/^(本组全部答对得一颗星，订正也算。)?$/);
    }
    await flow.select(room, answer); await check.click();
    await expect(room.locator('.fb')).toHaveText('答对了！');
    if (i === 3 || i === 4) {
      await room.getByRole('button', {name:'讲解',exact:true}).click();
      const explanation=page.getByRole('dialog',{name:'这一题的讲解',exact:true});
      await expect(explanation).toContainText(i === 3 ? 'I 不变，am 放前面：Am I a student?' : '不是一变问句就改成 you');
      await explanation.getByRole('button',{name:'知道了',exact:true}).click();
    }
    await expect(room.getByRole('progressbar')).toHaveAttribute('aria-valuenow', String(i + 1));
    await room.getByRole('button', { name: i === 9 ? '完成练习' : '下一题', exact: true }).click();
  }
  await expect(page.locator('dialog.award-reveal[open]')).toBeVisible();
  await finishRewardPresentation(page, room);
  const result = room.getByRole('list', { name: '本轮成果', exact: true });
  await expectRoundCounts(result.locator('.completion-number'), ['8', '10', '2']);
  await page.reload(); await expectRoundCounts(result.locator('.completion-number'), ['8', '10', '2']);
  await room.getByRole('button', { name: '下一站：帮忙还手提包', exact: true }).click();
  await expect(page).toHaveURL(/#learn\/manners$/);
  await page.goto('/unit1-2/#learn/trans');
  await room.getByRole('button', { name: '再练一轮', exact: true }).click(); await page.reload();
  await expect(room.locator('.progress-copy')).toHaveText('第 1 / 10 题');
  await expect(room.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0');
  await expect(room.getByRole('button', { name: '检查答案', exact: true })).toBeDisabled();
  await expect(result).toHaveCount(0);
  expect(errors).toEqual([]); expect(voice).toEqual([]);
});
