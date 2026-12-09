'use strict';
const {test, expect} = require('@playwright/test');
const {devices, contextOptions} = require('../support/required-phone-devices');
const {ANSWERS, publishedIndex} = require('../support/unit4950');
const {select} = require('../support/units1-30-tasks');
const {courseButton} = require('../support/course-controls');
const {dismissRewardDialog} = require('../support/reward-dialog');

for (const device of devices) {
  test.describe(device.name, () => {
    test.use(contextOptions(device));
    test('Lesson 49–50 完整 10 题，订正仍能得星，刷新和重练不多发', async ({page}, info) => {
      test.setTimeout(180000);
      const initial = '/unit49-50/#learn/exam';
      await page.goto(initial);
      const room = page.locator('.stage-exam');
      const result = room.locator('.award-round-result');
      const check = room.getByRole('button', {name: '检查答案', exact: true});
      const dialog = page.getByRole('dialog', {name: /纪念卡结算/});
      const stars = page.locator('#starCount');
      const answers = ANSWERS.exam;
      expect(answers).toHaveLength(10);

      for (const corrected of [true, false]) {
        if (!corrected) await room.getByRole('button', {name: '再练一轮', exact: true}).click();
        for (const [index, answer] of answers.entries()) {
          if (corrected && publishedIndex('exam', index) === 5) {
            await select(room, 'Yes, please.');
            await check.click();
            await expect(room.locator('.practice-star-reminder')).toBeVisible();
            await expect(stars).toHaveText('0');
            await page.screenshot({path: info.outputPath('first-error.png'), scale: 'css'});
            await page.reload();
            await room.getByRole('button', {name: '再试一次', exact: true}).click();
          }
          await select(room, answer);
          await check.click();
          await expect(room.locator('.fb')).toHaveText('答对了！');
          await courseButton(room, index + 1 === answers.length ? 'finishPractice' : '下一题').click();
        }
        await expect(dialog).toHaveAttribute('data-kind', corrected ? 'earned' : 'replay');
        await dismissRewardDialog(page);
        await expect(room.locator('.completion-card')).toHaveAttribute('data-result-motion', 'finished');
        await expect(result).toHaveAttribute('data-perfect', String(!corrected));
        await expect(room.locator('.stat-incorrect .completion-number')).toHaveText(corrected ? '1' : '0');
        await expect(stars).toHaveText('1');
        if (corrected) await expect(room.locator('.completion-card')).not.toContainText('一次全对');
        else await expect(room.locator('.completion-card')).toContainText('一次全对');
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
        await page.screenshot({path: info.outputPath(corrected ? 'corrected.png' : 'perfect.png'), scale: 'css'});
        await page.reload();
        await expect(stars).toHaveText('1');
        await expect(result).toHaveAttribute('data-perfect', String(!corrected));
        await expect(dialog).toBeHidden();
      }
    });
  });
}
