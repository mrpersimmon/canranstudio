'use strict';
const {test, expect} = require('@playwright/test');
const {devices, contextOptions} = require('../support/required-phone-devices');
const {select} = require('../support/units1-30-tasks');
const {finishRewardPresentation} = require('../support/reward-dialog');

const cases = [
  ['unit1-2','trans','u12-grammar-v4-independent-answer-self',{fills:['am']}],
  ['unit3-4','exam','u34-grammar-v1-exam-am-are',{fills:['am not','are not']}],
  ['unit5-6','introduce','u56-v154-wh-independent',{fills:['She is Sophie.','It is a Mini.']}],
  ['unit5-6','exam','u56-v154-exam-neither',"It's an American car."]
];
for (const device of devices) test.describe(device.name, () => {
  test.use(contextOptions(device));
  for (const [unit,zone,id,answer] of cases) test(unit+' '+zone+' 第十题可以直接完成本轮',async({page})=>{
    const query=new URLSearchParams({unit,page:'q:'+id,state:'before',device:device.id,stars:'5'});
    await page.goto('/?'+query);
    await expect(page.locator('#loading')).toBeHidden({timeout:30000});
    const lesson=page.frameLocator('#frame-shell iframe:not(.pending)'),room=lesson.locator('.stage-'+zone);
    await expect(room.locator('.progress-copy')).toHaveText('第 10 / 10 题');
    const check=room.getByRole('button',{name:'检查答案',exact:true});
    // The bench scales the outer iframe. Check the actual phone's CSS pixels.
    expect(await check.evaluate(button => {
      const r = button.getBoundingClientRect(), win = button.ownerDocument.defaultView;
      return r.width > 0 && r.height > 0 && r.top >= 0 && r.bottom <= win.innerHeight &&
        r.left >= 0 && r.right <= win.innerWidth;
    })).toBe(true);
    await select(room,answer);await check.tap();
    await expect(room.locator('.fb')).toHaveText('答对了！');
    await room.getByRole('button',{name:/^完成(挑战|练习|这一站)/}).tap();
    await expect(lesson.locator('dialog.award-reveal[open], .learning-surface .completion-stats:visible').first()).toBeVisible();
    await finishRewardPresentation(lesson,room);
    await expect(room.locator('.completion-number')).toHaveText(['10','10','0']);
    expect(await room.evaluate(el=>el.ownerDocument.documentElement.scrollWidth<=el.ownerDocument.defaultView.innerWidth)).toBe(true);
  });
});
