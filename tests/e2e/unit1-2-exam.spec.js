'use strict';
const {expectRoundCounts,openLearningRecord}=require('../support/course-controls');
const { test, expect } = require('@playwright/test');
const { EXAMS, choose } = require('../support/units1-6-exam');
const { finishRewardPresentation } = require('../support/reward-dialog');
test.use({ reducedMotion: 'reduce', actionTimeout: 5000 });
test('1–2 十题覆盖礼貌话轮、指代、词义以及 is are am 的独立运用', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('/unit1-2/#learn/exam'); const room = page.locator('.stage-exam');
  await expect(room.getByRole('progressbar')).toHaveAttribute('aria-valuemax', '10');
  for (const [i, question] of EXAMS['1-2'].entries()) {
    await expect(room.locator('.practice-content')).toContainText(question.prompt.replace(/。$/u,''));
    const check = room.getByRole('button', { name: '检查答案', exact: true }); await expect(check).toBeDisabled();
    if (i === 0) {
      await choose(room,{answer:{fills:['Yes, it is.','Yes?']}}); await check.click();
      await expect(room.getByRole('status')).toHaveText('答错了，再试试。');
      await expect(room.locator('.practice-options .correct')).toHaveCount(0);
      await room.getByRole('button', { name: '再试一次', exact: true }).click();
    }
    if (i === 3) await room.getByRole('button', { name: '给点线索', exact: true }).click();
    if (i >= 5) { await page.reload(); await expect(check).toBeDisabled(); }
    await choose(room, question); await check.click(); await expect(room.getByRole('status')).toHaveText('答对了！');
    await expect(room.getByRole('progressbar')).toHaveAttribute('aria-valuenow', String(i + 1));
    await room.getByRole('button', { name: i === 9 ? '完成挑战' : '下一题', exact: true }).click();
  }
  await expect(page.locator('dialog.award-reveal[open]')).toBeVisible();
  await finishRewardPresentation(page, room);
  await expectRoundCounts(room.getByRole('list', { name: '本轮成果', exact: true }).locator('.completion-number'), ['10', '10', '1']);
  await expect(room.getByText(/首次独立答对/)).toHaveCount(0);
  await openLearningRecord(page);
  await expect(page.locator('#learningRecord')).toContainText('用过线索');
  await expect(page.locator('#learningRecord')).toContainText('订正完成');
  await page.locator('#unitNotebook').getByRole('button', { name: '关闭', exact: true }).click();
  await expect(room.getByRole('group', { name: '完成后的操作', exact: true }).getByRole('button')).toHaveCount(2);
  await room.getByRole('button', { name: '再练一轮', exact: true }).click(); await page.reload();
  await expect(room.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0');
  await expect(room.getByRole('button', { name: '检查答案', exact: true })).toBeDisabled();
});
