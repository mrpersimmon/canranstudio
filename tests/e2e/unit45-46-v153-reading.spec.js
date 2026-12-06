'use strict';
const {courseButton,courseTimeline,finishStoryAndReturn}=require('../support/course-controls');
const {test,expect}=require('@playwright/test');
const {viewports}=require('../support/required-phone-devices');
test.use({actionTimeout:7000,...(process.env.UNIT4546_BROWSER==='webkit'?{browserName:'webkit'}:{})});

async function expectReadable(line, advance, timeline, translated) {
  const [button, nav] = await Promise.all([advance.elementHandle(), timeline.elementHandle()]);
  try {
    // The transcript follows the new line during layout. Read all bounds
    // together after the first layout pass, including the translated text.
    const view = await line.evaluate(async (row, {button, nav}) => {
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const bounds = element => {
        const {top, bottom, width, height} = element.getBoundingClientRect();
        if (!width || !height) throw new Error('阅读区域或控件不可见');
        return {top, bottom};
      };
      const cn = row.querySelector('.bcn');
      return {
        text: bounds(row.querySelector('.btext')),
        cn: cn?.getClientRects().length ? bounds(cn) : null,
        log: bounds(row.closest('.dialogue-log')),
        nav: bounds(nav), next: bounds(button), height: innerHeight, scroll: scrollY
      };
    }, {button, nav});
    expect(view.text.top).toBeGreaterThanOrEqual(Math.max(view.nav.bottom, view.log.top));
    expect(view.text.bottom).toBeLessThanOrEqual(view.log.bottom);
    expect(view.log.bottom).toBeLessThanOrEqual(view.next.top);
    expect(view.next.bottom).toBeLessThanOrEqual(view.height);
    if (translated) expect(view.cn).not.toBeNull();
    if (view.cn) {
      expect(view.cn.top).toBeGreaterThanOrEqual(view.log.top);
      expect(view.cn.bottom).toBeLessThanOrEqual(view.log.bottom);
    }
    return view.scroll;
  } finally {
    await Promise.all([button.dispose(), nav.dispose()]);
  }
}

for(const [width,height]of [[320,568],[390,500],...viewports(),[1280,720]])test(`${width}x${height} 逐句阅读与中文展开时当前对白和推进按钮同屏`,async({page},info)=>{
 await page.setViewportSize({width,height});await page.goto('/unit45-46/#learn/text');const room=page.locator('.stage-text');
 for(let i=0;i<14;i++){
  await courseButton(room, i?'下一句':"startStory").click();
  const line=room.locator('.bubble-row').last(),advance=courseButton(room, i===13?"finishStory":'下一句');
  const scroll = await expectReadable(line, advance, courseTimeline(page), false);
  await line.getByRole('button',{name:'看中文',exact:true}).click();
  const translatedScroll = await expectReadable(line, advance, courseTimeline(page), true);
  expect(Math.abs(translatedScroll-scroll)).toBeLessThan(2);
  await expect(line.locator('.bcn')).toBeVisible();
 }
 await page.screenshot({path:info.outputPath(`reading-${width}x${height}.png`)});
 await finishStoryAndReturn(room);const next=await room.getByRole('button',{name:'下一站：故事小侦探',exact:true}).boundingBox();expect(next.y).toBeGreaterThanOrEqual(0);expect(next.y+next.height).toBeLessThanOrEqual(height);
});
