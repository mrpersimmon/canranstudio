'use strict';
const {test,expect,devices}=require('@playwright/test');
const {adminLogin,createStudent,studentLogin}=require('./helpers');
const {waitForModulesReady}=require('../support/journey-modules');
const {devices:requiredPhones,contextOptions}=require('../support/required-phone-devices');
const {studentDocument,returnToHome}=require('../support/student-document');
const {courseResponse}=require('../support/course-response-faults');
const base=process.env.AWARD_TEST_BASE||'/lesson/';
// Honour the WebKit release project as well as an explicit local override.
test.use({...(process.env.JOURNEY_REVIEW_BROWSER?{browserName:process.env.JOURNEY_REVIEW_BROWSER,...(process.env.JOURNEY_REVIEW_BROWSER==='webkit'?devices['iPhone 13']:{})}:{}),actionTimeout:10000});

async function visibleTouchPoint(page,selector,id){
  const target=page.locator(selector);
  await target.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  const point=await target.evaluate(el=>{
    const box=el.getBoundingClientRect(),x=box.x+box.width/2,y=box.y+box.height/2;
    const hit=document.elementFromPoint(x,y)?.closest('[data-landmark-select],[data-map-course]');
    return{x,y,owner:hit?.dataset.landmarkSelect||hit?.dataset.mapCourse};
  });
  expect(point.owner,'the visible touch point belongs to this course').toBe(id);
  return point;
}

test('原生触摸轻点人物在正常抬手后仍选中，连续轻点和下一次选课不丢失',async({page,browser})=>{
  await adminLogin(page,base);const account=await createStudent(page,'原生轻点','轻点同学',[/Lesson 1–2 /,/Lesson 3–4 /,/Lesson 5–6 /]);
  const student=await studentLogin(browser,account,base,{viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'no-preference'}),p=student.page;
  try{
    await p.getByRole('button',{name:'关闭课程目录',exact:true}).click();
    await waitForModulesReady(p,['unit1-2','unit3-4','unit5-6']);
    const before=await(await p.request.get(base+'api/me')).json();
    await p.evaluate(()=>{window.__nativeTaps=[];for(const type of ['pointerdown','pointerup','pointerleave','click'])document.addEventListener(type,event=>{if(event.target.matches?.('[data-landmark-select]'))window.__nativeTaps.push({type,pointerType:event.pointerType,trusted:event.isTrusted});},true);});
    for(const size of [{width:390,height:844},{width:320,height:568}]){
      await p.setViewportSize(size);
      let previous;
      for(const id of ['unit3-4','unit3-4','unit5-6','unit1-2']){
        // A second single tap after the selection bounce is distinct from
        // the double-tap shortcut. Keep testing both interactions.
        if(previous===id)await expect.poll(()=>p.locator(`[data-landmark-select="${id}"] .journey-story-motion`).evaluate(el=>el.getAnimations().length)).toBe(0);
        previous=id;
        const point=await visibleTouchPoint(p,`[data-story-course="${id}"]`,id);
        await p.touchscreen.tap(point.x,point.y);
        await expect(p.locator('.journey-dock')).toHaveAttribute('data-selected-course',id);
        const hit=p.locator(`[data-landmark-select="${id}"]`);
        await expect(hit).toHaveAttribute('aria-pressed','true');await expect(hit).toHaveAttribute('data-pressed','false');
        await expect.poll(()=>hit.locator('.journey-story-motion').evaluate(el=>el.getAnimations().length)).toBeGreaterThan(0);
        expect(await hit.locator('.journey-story-motion').evaluate(el=>el.getAnimations().length)).toBeLessThanOrEqual(1);
      }
    }
    const events=await p.evaluate(()=>window.__nativeTaps);
    expect(events.filter(e=>e.type==='pointerdown')).toHaveLength(8);
    expect(events.filter(e=>e.type==='click')).toHaveLength(8);
    expect(events.every(e=>e.trusted)).toBe(true);
    expect(events.filter(e=>e.type==='pointerdown').every(e=>e.pointerType==='touch')).toBe(true);
    const after=await(await p.request.get(base+'api/me')).json();
    expect(after.courses.map(c=>[c.id,c.stars,c.firstFullStarAt])).toEqual(before.courses.map(c=>[c.id,c.stars,c.firstFullStarAt]));
  }finally{await student.context.close();}
});

for(const device of requiredPhones)test(device.name+' 人物和 Lesson 标签双击进课，单击选课可取消',async({page,browser})=>{
  test.setTimeout(90000);
  await adminLogin(page,base);
  const account=await createStudent(page,'地图双击 '+device.id,'小禾',[/Lesson 1–2 /,/Lesson 3–4 /]);
  const {page:p,context}=await studentLogin(browser,account,base,contextOptions(device));
  const homeURL=p.url(),courseId='unit3-4',enter=base+'api/courses/'+courseId+'/enter';
  const opened=[];
  p.on('request',request=>{if(request.method()==='POST'&&request.url().endsWith(enter)&&request.postDataJSON()?.openedGrant)opened.push(request.url());});
  try{
    await p.getByRole('button',{name:'关闭课程目录',exact:true}).tap();
    await waitForModulesReady(p,['unit1-2','unit3-4']);
    let home=p.mainFrame();
    for(const [i,hit] of ['data-story-course','data-map-course'].entries()){
      const selector=`[${hit}="${courseId}"]`,control=home.locator(`[${i===0?'data-landmark-select':hit}="${courseId}"]`);
      const point=await visibleTouchPoint(home,selector,courseId);
      const tap=()=>p.touchscreen.tap(point.x,point.y);
      await courseResponse(p,enter,{hold:true});
      await tap();
      await expect(home.locator('.journey-dock')).toHaveAttribute('data-selected-course',courseId);
      const target=new URL(await home.locator('.journey-start').getAttribute('href'),homeURL).href;
      expect(p.url()).toBe(homeURL);
      await expect(p.locator('iframe[data-student-view="preparing"]')).toHaveCount(0);
      if(i===0){
        const otherX=point.x+32;
        expect(await home.evaluate(({x,y})=>document.elementFromPoint(x,y)?.closest('[data-landmark-select]')?.dataset.landmarkSelect,{x:otherX,y:point.y})).toBe(courseId);
        await p.touchscreen.tap(otherX,point.y);
        await expect(p.locator('iframe[data-student-view="preparing"]')).toHaveCount(0);
      }
      // Start a fresh pair after the preceding single tap.
      await home.getByRole('button',{name:'搜索 Lesson 或课程名称',exact:true}).tap();
      await home.getByRole('button',{name:'关闭课程目录',exact:true}).tap();
      const pair=await visibleTouchPoint(home,selector,courseId);
      if(i===0){
        // A previously queued scroll arriving between two native taps must
        // preserve the first tap when the viewport has stayed in place.
        await control.evaluate(button=>button.addEventListener('click',()=>{
          button.ownerDocument.dispatchEvent(new Event('scroll'));
        },{once:true}));
      }
      await p.touchscreen.tap(pair.x,pair.y);await p.touchscreen.tap(pair.x+1,pair.y+1);
      await expect(home.getByRole('button',{name:'取消切换'})).toBeInViewport();
      await expect(control).toHaveAttribute('aria-busy','true');
      if(i===0){
        // A third tap on the same landmark during a slow load keeps that request.
        await p.touchscreen.tap(pair.x,pair.y);
        await expect(control).toHaveAttribute('aria-busy','true');
        await home.getByRole('button',{name:'取消切换'}).tap();
        await expect(control).toBeFocused();
        await expect(p.locator('iframe[data-student-view="preparing"]')).toHaveCount(0);
      }
      await courseResponse(p,enter,null,{resumeHeld:true});
      if(i===0){await p.touchscreen.tap(pair.x,pair.y);await p.touchscreen.tap(pair.x,pair.y);}
      const course=await studentDocument(p,target);
      await expect(course.locator('#wordPageProgress')).toBeVisible();
      await expect.poll(()=>opened.length).toBe(i+1);
      home=await returnToHome(p,course);
      await expect(home.locator('.journey-dock')).toHaveAttribute('data-selected-course',courseId);
      expect(await home.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    }
  }finally{await courseResponse(p,enter,null,{resumeHeld:true});await context.close();}
});

test('已经得星的学生双击课名后继续下一环节',async({page,browser})=>{
  test.setTimeout(90000);await adminLogin(page,base);
  const account=await createStudent(page,'双击续学','小禾',[/Lesson 1–2 /]);
  const {page:p,context}=await studentLogin(browser,account,base,{viewport:{width:1280,height:852}});
  try{
    await p.goto(base+'unit1-2/#learn/listen');
    await require('../support/thirteen-types-flow').activity(p,'1-2','listen',{navigate:false});
    const home=await returnToHome(p);
    const entry=home.locator('.journey-start');
    await expect(entry).toHaveAttribute('href',/#learn\/text$/);
    await home.locator('[data-map-course="unit1-2"]').dblclick();
    const course=await studentDocument(p,/#learn\/text$/);
    await expect(course.locator('.learning-surface.stage-text')).toBeVisible();
    await expect(course.locator('#starCount')).toHaveText('1');
  }finally{await context.close();}
});

test('桌面鼠标双击人物与班级预览的学习入口一致',async({page})=>{
  await adminLogin(page,base);
  await createStudent(page,'桌面双击预览','小禾',[/Lesson 1–2 /,/Lesson 3–4 /]);
  const url=await page.getByRole('link',{name:'预览这个班',exact:true}).getAttribute('href');
  await page.goto(url);await waitForModulesReady(page,['unit1-2','unit3-4']);
  const hit=page.locator('[data-landmark-select="unit3-4"]');
  await hit.dblclick();
  await expect(page).toHaveURL(/unit3-4\/\?preview=[^#]+#learn\/words$/);
  await expect(page.locator('#wordPageProgress')).toBeVisible();
  await expect(page.locator('#studentSyncStatus')).toHaveAttribute('data-sync-state','preview');
});

test('Lesson轻点不叠加系统蓝色高亮，选中状态与键盘焦点仍清晰',async({page,browser,browserName},testInfo)=>{
  await adminLogin(page,base);const account=await createStudent(page,'触摸反馈统一','选课同学',[/Lesson 1–2 /,/Lesson 3–4 /,/Lesson 5–6 /]);
  const student=await studentLogin(browser,account,base,{viewport:{width:390,height:844},isMobile:true,hasTouch:true}),p=student.page;
  try{
    await p.getByRole('button',{name:'关闭课程目录',exact:true}).click();await waitForModulesReady(p,['unit1-2','unit3-4','unit5-6']);
    const id='unit3-4',button=p.locator(`[data-map-course="${id}"]`),text=button.locator('.journey-node-lesson-text');
    // Tap the nested text, where a UA may paint its inherited highlight.
    const supportsHighlight=await p.evaluate(()=>CSS.supports('-webkit-tap-highlight-color','transparent'));
    if(browserName==='chromium')expect(supportsHighlight).toBe(true);
    if(supportsHighlight){
      for(const control of [button,text,p.locator(`[data-landmark-select="${id}"]`)])expect(await control.evaluate(el=>getComputedStyle(el).getPropertyValue('-webkit-tap-highlight-color'))).toBe('rgba(0, 0, 0, 0)');
    }else testInfo.annotations.push({type:'compatibility',description:'This WebKit port does not implement tap-highlight-color; native touch selection and keyboard focus are still checked. The supported Chromium engine must verify transparency.'});
    const point=await visibleTouchPoint(p,`[data-map-course="${id}"]`,id);await p.touchscreen.tap(point.x,point.y);
    await expect(button).toHaveAttribute('aria-pressed','true');await expect(p.locator('.journey-dock')).toHaveAttribute('data-selected-course',id);
    await expect(button).toHaveCSS('background-color','rgb(36, 107, 69)');
    expect(await button.evaluate(el=>el.matches(':focus-visible'))).toBe(false);
    await p.keyboard.press('Tab');await p.keyboard.press('Shift+Tab');
    await expect(button).toBeFocused();expect(await button.evaluate(el=>el.matches(':focus-visible'))).toBe(true);
    await expect(button).toHaveCSS('outline-style','solid');await expect(button).toHaveCSS('outline-width','3px');
    await button.press('Enter');await expect(button).toHaveAttribute('aria-pressed','true');
    await p.emulateMedia({reducedMotion:'reduce'});await button.press('Space');await expect(button).toHaveAttribute('aria-pressed','true');
  }finally{await student.context.close();}
});

test('点击三课人物可选中并回弹，重复点击不叠加动画，键盘和短屏仍可用',async({page,browser})=>{
  const account=await (async()=>{await adminLogin(page,base);return createStudent(page,'地标触感','小探索员',[/Lesson 1–2 /,/Lesson 3–4 /,/Lesson 5–6 /]);})();
  const student=await studentLogin(browser,account,base,{viewport:{width:390,height:844},reducedMotion:'no-preference'}),p=student.page;
  try{
    await p.getByRole('button',{name:'关闭课程目录',exact:true}).click();
    const before=await(await p.request.get(base+'api/me')).json();
    await waitForModulesReady(p,['unit1-2','unit3-4','unit5-6']);
    // Hit a visible point on the picture through the real pointer pipeline.
    // A forced image click can land behind the fixed course dock; the image
    // deliberately delegates pointer events to its owning scene button.
    const picture=p.locator('[data-story-course="unit3-4"]');
    await picture.evaluate(img=>img.scrollIntoView({block:'center',behavior:'instant'}));
    const target=await picture.evaluate(img=>{const box=img.getBoundingClientRect(),x=box.x+box.width/2,y=box.y+box.height/2;return{x,y,owner:document.elementFromPoint(x,y)?.closest('[data-landmark-select]')?.getAttribute('data-landmark-select')};});
    expect(target.owner).toBe('unit3-4');await p.mouse.click(target.x,target.y);
    await expect(p.locator('.journey-dock')).toHaveAttribute('data-selected-course','unit3-4');
    for(const id of ['unit5-6','unit1-2','unit3-4']){
      const hit=p.locator(`[data-landmark-select="${id}"]`);
      await hit.click();await expect(p.locator('.journey-dock')).toHaveAttribute('data-selected-course',id);
      const motion=hit.locator('.journey-story-motion');
      await expect.poll(()=>motion.evaluate(el=>el.getAnimations().length)).toBeGreaterThan(0);
      const box=await hit.boundingBox();await p.mouse.move(box.x+box.width/2,box.y+box.height/2);
      await p.mouse.down();await expect(hit).toHaveAttribute('data-pressed','true');await p.mouse.up();
      await hit.click();expect(await motion.evaluate(el=>el.getAnimations().length)).toBeLessThanOrEqual(1);
      await expect.poll(()=>motion.evaluate(el=>el.getAnimations().length)).toBe(0);
    }
    await p.setViewportSize({width:320,height:568});
    const keyboard=p.locator('[data-landmark-select="unit5-6"]');
    await keyboard.focus();await keyboard.press('Enter');
    await expect(p.locator('.journey-dock')).toHaveAttribute('data-selected-course','unit5-6');
    expect(p.viewportSize()).toEqual({width:320,height:568});
    expect(await p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1)).toBe(true);
    await p.emulateMedia({reducedMotion:'reduce'});
    const motion=keyboard.locator('.journey-story-motion');
    await expect.poll(()=>motion.evaluate(el=>el.getAnimations().length)).toBe(0);
    const load=await motion.evaluateHandle(el=>{
      const events=[];const paint=()=>{events.push(el.getAnimations().length);if(events.length<12)requestAnimationFrame(paint);};
      el.closest('[data-landmark-select]').addEventListener('keydown',()=>requestAnimationFrame(paint),{once:true});return events;
    });
    await keyboard.press('Space');
    await p.waitForFunction(list=>list.length===12,load);
    expect(await load.evaluate(list=>Math.max(...list))).toBe(0);
    await load.dispose();
    const after=await(await p.request.get(base+'api/me')).json();
    expect(after.courses.map(c=>[c.id,c.stars,c.firstFullStarAt])).toEqual(before.courses.map(c=>[c.id,c.stars,c.firstFullStarAt]));
  }finally{await student.context.close();}
});

test('地标按下后只因实际滚动取消选课，迟到的滚动通知不会吞掉点击',async({page,browser})=>{
  await adminLogin(page,base);
  const account=await createStudent(page,'滚动后选课','小禾',[/Lesson 1–2 /,/Lesson 3–4 /,/Lesson 5–6 /]);
  const {page:p,context}=await studentLogin(browser,account,base,{viewport:{width:390,height:844}});
  try{
    await p.getByRole('button',{name:'关闭课程目录',exact:true}).click();
    await waitForModulesReady(p,['unit1-2','unit3-4','unit5-6']);
    const id='unit3-4',dock=p.locator('.journey-dock');
    const point=await visibleTouchPoint(p,`[data-story-course="${id}"]`,id);
    await p.mouse.move(point.x,point.y);
    await p.mouse.down();
    const distance=await p.evaluate(()=>{
      const before=scrollY;
      document.addEventListener('scroll',()=>{window.__pressScrolled=true;},{once:true});
      window.scrollBy({top:-8,behavior:'instant'});
      return scrollY-before;
    });
    expect(distance).toBe(-8);
    await expect.poll(()=>p.evaluate(()=>window.__pressScrolled)).toBe(true);
    await p.mouse.up();
    await expect(dock).toHaveAttribute('data-selected-course','unit1-2');

    // Reproduce WebKit's captured event order after the viewport has settled:
    // the press begins, the earlier scroll notification arrives, then click.
    await p.mouse.down();
    await p.evaluate(()=>document.dispatchEvent(new Event('scroll')));
    await p.mouse.up();
    await expect(dock).toHaveAttribute('data-selected-course',id);
  }finally{await context.close();}
});

test('触摸纵向拖动人物是滚动，不误选课程或触发回弹',async({page,browser,browserName})=>{
  await adminLogin(page,base);const account=await createStudent(page,'地图拖动','滑动同学',[/Lesson 1–2 /,/Lesson 3–4 /,/Lesson 5–6 /]);
  const student=await studentLogin(browser,account,base,{viewport:{width:320,height:568},isMobile:true,hasTouch:true}),p=student.page;
  try{
    await p.getByRole('button',{name:'关闭课程目录',exact:true}).click();
    const selected=await p.locator('.journey-dock').getAttribute('data-selected-course');
    const hit=p.locator('[data-landmark-select="unit3-4"]');await expect(hit).toBeVisible();
    // Pointer cancellation is the browser contract when a native touch pan
    // takes over. Also guard against a delayed synthetic click after movement.
    await hit.dispatchEvent('pointerdown',{pointerId:1,pointerType:'touch',isPrimary:true,button:0,clientX:140,clientY:300});
    await hit.dispatchEvent('pointermove',{pointerId:1,pointerType:'touch',isPrimary:true,clientX:140,clientY:220});
    await hit.dispatchEvent('pointercancel',{pointerId:1,pointerType:'touch',isPrimary:true});
    await hit.dispatchEvent('click',{detail:1});
    await expect(p.locator('.journey-dock')).toHaveAttribute('data-selected-course',selected);
    await expect(hit).toHaveAttribute('data-pressed','false');
    expect(await hit.locator('.journey-story-motion').evaluate(el=>el.getAnimations().length)).toBe(0);
    expect(await hit.evaluate(el=>getComputedStyle(el).touchAction)).toContain('pan-y');
    // Check the next tap after the cancellation contract independently of
    // native inertia: tapping a moving page may only stop its scroll.
    const point=await visibleTouchPoint(p,'[data-story-course="unit3-4"]','unit3-4');
    await p.touchscreen.tap(point.x,point.y);
    await expect(p.locator('.journey-dock')).toHaveAttribute('data-selected-course','unit3-4');
    await p.locator(`[data-map-course="${selected}"]`).click();
    await expect(p.locator('.journey-dock')).toHaveAttribute('data-selected-course',selected);
    if(browserName==='chromium'){
      // Also exercise Chromium's native touch pipeline, beyond the cancellation
      // contract above. This is device emulation, not a physical-phone claim.
      const cdp=await student.context.newCDPSession(p),point=await visibleTouchPoint(p,'[data-story-course="unit3-4"]','unit3-4');
      const {x,y}=point,before=await p.evaluate(()=>scrollY);
      await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]});
      for(let step=1;step<=6;step++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y-step*18,id:1}]});
      await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      await expect.poll(()=>p.evaluate(()=>scrollY)).toBeGreaterThan(before+30);
      await expect(p.locator('.journey-dock')).toHaveAttribute('data-selected-course',selected);
      expect(await hit.locator('.journey-story-motion').evaluate(el=>el.getAnimations().length)).toBe(0);
      await cdp.detach();
    }
  }finally{await student.context.close();}
});
