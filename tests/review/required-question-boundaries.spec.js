'use strict';
const path = require('node:path');
const {test, expect} = require('@playwright/test');
const {definition} = require('../../server/progress');
const {devices, contextOptions} = require('../support/required-phone-devices');
const {finishRewardPresentation} = require('../support/reward-dialog');
const root = path.resolve(__dirname, '../..');

test.describe.configure({mode:'parallel'});
for (const device of devices) test.describe(device.name, () => {
  test.use(contextOptions(device));
  for (let n = 7; n < 144; n += 2) {
    const course = 'unit' + n + '-' + (n + 1);
    test(course + ' 缩短环节的末题与结算', async ({page}) => {
      const unit = definition(root, course, '/');
      for (const zone of Object.keys(unit.priorRequiredQuestions)) {
        const id = unit.questions[zone].at(-1).id;
        const query = new URLSearchParams({unit:course,page:'q:'+id,state:'selected',device:device.id,stars:'5'});
        await page.goto('/?' + query);
        const lesson = page.frameLocator('#frame-shell iframe:not(.pending)'), room = lesson.locator('.stage-' + zone);
        await expect(room.locator('.progress-copy')).toHaveText('第 10 / 10 题', {timeout:20000});
        const check = room.getByRole('button',{name:'检查答案',exact:true});
        expect(await check.evaluate(button => {
          const r = button.getBoundingClientRect(), win = button.ownerDocument.defaultView;
          return r.width > 0 && r.height > 0 && r.top >= 0 && r.bottom <= win.innerHeight &&
            r.left >= 0 && r.right <= win.innerWidth && win.document.documentElement.scrollWidth <= win.innerWidth;
        })).toBe(true);
        await check.tap();
        await expect(room.locator('.fb')).toHaveText('答对了！');
        await room.getByRole('button',{name:/^完成(挑战|练习|这一站)/}).tap();
        await expect(lesson.locator('dialog.award-reveal[open], .learning-surface .completion-stats:visible').first()).toBeVisible();
        await finishRewardPresentation(lesson,room);
        await expect(room.locator('.completion-number')).toHaveText(['10','10','0']);
      }
    });
  }
});
