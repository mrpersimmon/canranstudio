'use strict';
const {test,expect}=require('@playwright/test');
const {devices}=require('../support/required-phone-devices');
for(const device of devices){
  test('Lesson 49–50 订正得星预览 on '+device.name,async({page},info)=>{
    await page.goto('/?'+new URLSearchParams({unit:'unit49-50',page:'award:exam',state:'correctedStar',device:device.id,stars:'1'}));
    const frame=page.frameLocator('#frame-shell iframe:not(.pending)');
    await expect(page.locator('#loading')).toBeHidden({timeout:30000});
    await expect(page.locator('#error')).toBeHidden();
    const dialog=frame.locator('dialog.award-reveal[open]');
    await expect(dialog).toHaveAttribute('data-kind','earned');
    await expect(dialog).toHaveAttribute('data-dismissible','true',{timeout:15000});
    await expect(dialog.getByRole('group',{name:'已获得 1 / 5 颗星',exact:true})).toBeVisible();
    await expect(frame.locator('.stage-exam .award-round-result')).toHaveAttribute('data-perfect','false');
    await page.locator('#frame-shell').screenshot({path:info.outputPath('corrected-star-'+device.id+'.png')});
  });
}
