'use strict';
const {studentDocument,openStudentDocument}=require('../support/student-document');

const {test,expect}=require('@playwright/test');
const fs=require('node:fs/promises'),os=require('node:os'),path=require('node:path');
const {execFileSync}=require('node:child_process');
const {createApp}=require('../../server/app'),{openStore}=require('../../server/store');
const {completeActivity}=require('../support/account-course13');
const historicalCourse=require('../support/unit13-14-flow');
const {createSite,removeTemporaryDirectory}=require('../support/historical-site');
const { saveCourses, adminLogin,addStudent,signIn,fillLogin,setPassword,openCourseDirectory,readInitialPassword,enterDirectoryCourse}=require('./helpers');
const {openMyAccount}=require('./helpers');
test('停服务备份恢复后，原学号密码、班级和真实成果仍可使用',async({browser})=>{
 test.setTimeout(60000);const root=await fs.mkdtemp(path.join(os.tmpdir(),'canran-recovery-'));let server,context;
 const active=path.join(root,'active'),restored=path.join(root,'restored'),backup=path.join(root,'backup');
 const store=openStore(active);store.setAdmin('teacher','Test-only-classroom-2026!');store.close();
 async function start(dataDir){server=await createApp({dataDir,origin:require('../support/login-test-ports').origin(4194)});await new Promise(r=>server.listen(require('../support/login-test-ports').port(4194),'127.0.0.1',r));}
 try{
  await start(active);context=await browser.newContext({baseURL:require('../support/login-test-ports').origin(4194)});const page=await context.newPage();
  await page.goto('/lesson/admin/');await page.getByLabel('管理员账号').fill('teacher');await page.getByLabel('管理员密码').fill('Test-only-classroom-2026!');await page.getByRole('button',{name:'登录管理页'}).click();
  await page.getByLabel('新班级名称').fill('备份班');await page.getByRole('button',{name:'创建班级',exact:true}).click();await page.getByRole('checkbox',{name:/Lesson 13–14 /}).check();await saveCourses(page);await expect(page.getByRole('status')).toContainText('开放课程已保存');
  const account=await addStudent(page,'豆豆'),pending=await addStudent(page,'待领取同学');await signIn(page,account);await completeActivity(page,'grammar','/lesson');await expect(page.locator('#studentSyncStatus')).toHaveText('学习成果已同步');
  await page.goto('/lesson/unit13-14/#learn/certificate');const firstDate=await page.locator('#certificateDate').innerText();
  await context.close();context=null;await new Promise(r=>server.close(r));server=null;
  execFileSync(process.execPath,['server/manage.js','backup',backup],{env:{...process.env,LESSON_DATA_DIR:active}});
  execFileSync(process.execPath,['server/manage.js','restore',backup],{env:{...process.env,LESSON_DATA_DIR:restored}});
  await start(restored);context=await browser.newContext({baseURL:require('../support/login-test-ports').origin(4194)});const recovered=await context.newPage();await recovered.goto('/lesson/');await fillLogin(recovered,account);await expect(recovered.getByRole('heading',{name:'豆豆的课程'})).toBeVisible();await expect(recovered.locator('.course')).toContainText('1 / 5');
  await openCourseDirectory(recovered);await enterDirectoryCourse(recovered);const course=await studentDocument(recovered,/unit13-14\//);await expect(course.locator('#starCount')).toHaveText('1');
  const certificate=await openStudentDocument(recovered,'/lesson/unit13-14/#learn/certificate');
  await expect(certificate.locator('#certificateName')).toHaveText('豆豆');await expect(certificate.locator('#certificateDate')).toHaveText(firstDate);
  await adminLogin(recovered);await recovered.getByRole('button',{name:'管理 备份班',exact:true}).click();
  const pendingRow=recovered.locator('.student-row').filter({hasText:pending.number});
  expect(await readInitialPassword(recovered,pendingRow)).toBe(pending.initialPassword);
  await recovered.goto('/lesson/');await openMyAccount(recovered);await recovered.getByRole('button',{name:'退出登录',exact:true}).click();
  await expect(recovered.getByLabel('学号',{exact:true})).toBeVisible();
  await fillLogin(recovered,pending);await setPassword(recovered);await expect(recovered.getByRole('heading',{name:'待领取同学的课程'})).toBeVisible();
 }finally{await context?.close();if(server)await new Promise(r=>server.close(r));await fs.rm(root,{recursive:true,force:true});}
});

test('学习卡数据库升级保留原学生成果，旧卡及旧会话失效，重启不重复分配学号',async({browser})=>{
 test.setTimeout(90000);const directory=await fs.mkdtemp(path.join(os.tmpdir(),'canran-card-upgrade-'));let server,context;
 const coursework=await createSite(path.join(directory,'historical-course'),{overlays:{'unit13-14':path.resolve(__dirname,'../fixtures/classroom-before-fivezones/unit13-14')}});
 const origin=require('../support/login-test-ports').origin(4196);
 async function stop(){await new Promise(r=>server.close(r));server=null;}
 async function start(factory){server=await factory({root:coursework,dataDir:directory,origin});await new Promise(r=>server.listen(require('../support/login-test-ports').port(4196),'127.0.0.1',r));}
 try{
  const oldStore=require('../fixtures/learning-card-before/store').openStore(directory);oldStore.setAdmin('teacher','Test-only-classroom-2026!');oldStore.close();
  await start(require('../fixtures/learning-card-before/app').createApp);context=await browser.newContext({baseURL:origin});const page=await context.newPage();
  await page.goto('/lesson/admin/');await page.getByLabel('管理员账号').fill('teacher');await page.getByLabel('管理员密码').fill('Test-only-classroom-2026!');await page.getByRole('button',{name:'登录管理页'}).click();
  await page.getByLabel('新班级名称').fill('升级前班级');await page.getByRole('button',{name:'创建班级',exact:true}).click();await page.getByRole('checkbox',{name:/Lesson 13–14 /}).check();await page.getByRole('button',{name:'保存开放课程'}).click();await expect(page.getByRole('status')).toContainText('开放课程已保存');
  await page.getByLabel('学生姓名或课堂称呼，每行一位').fill('段晓东');await page.getByRole('button',{name:'添加学生',exact:true}).click();await page.getByRole('button',{name:'学习卡',exact:true}).click();const oldCode=(await page.locator('.learning-code').textContent()).replace(/-/g,'');
  await page.goto('/lesson/#card='+oldCode);await expect(page.locator('.course')).toBeVisible();await historicalCourse.completeActivity(page,'colours','/lesson');await expect(page.locator('#studentSyncStatus')).toHaveText('学习成果已同步');
  await stop();await start(createApp);
  await page.reload();await expect(page.getByLabel('学号',{exact:true})).toBeVisible();await expect(page.locator('.stage-colours')).toHaveCount(0);
  await page.goto('/lesson/#card='+oldCode);await expect(page.getByRole('status')).toContainText('旧学习码不再使用');expect(new URL(page.url()).hash).toBe('');
  expect(await page.evaluate(async code=>(await fetch('/lesson/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code})})).status,oldCode)).toBe(401);
  await page.goto('/lesson/admin/');await page.getByRole('button',{name:'管理 升级前班级'}).click();await expect(page.locator('.student-number')).toHaveText('d00000001');
  await page.getByRole('button',{name:'查看账号'}).click();const initialPassword=await page.locator('.initial-password').textContent();expect(initialPassword).not.toBe('duanxiaodong');
  await page.goto('/lesson/');await fillLogin(page,{number:'d00000001',password:initialPassword});await setPassword(page,'Upgrade-journey-2026');await expect(page.locator('.course')).toContainText('3 / 15');
  await stop();await start(createApp);await page.reload();await expect(page.locator('.course')).toContainText('3 / 15');
  await page.goto('/lesson/admin/');await page.getByRole('button',{name:'管理 升级前班级'}).click();const next=await addStudent(page,'李明');expect(next.number).toBe('l00000002');
 }finally{await context?.close();if(server)await stop();await removeTemporaryDirectory(directory);}
});

test('旧公开缓存在线迁移后要求登录，真实匿名成果保留而不认领',async({browser})=>{
 test.setTimeout(60000);
 const directory=await fs.mkdtemp(path.join(os.tmpdir(),'canran-migrate-'));
 const {origin,port}=require('../support/login-test-ports');
 let server,protectedApp,context,release;
 try{
  const oldRoot=await createSite(path.join(directory,'public-before'),{overlays:{'unit13-14':path.resolve(__dirname,'../fixtures/classroom-before-fivezones/unit13-14')}});
  server=await require('../../scripts/preview-courses').serveCourses({root:oldRoot,port:port(4195),courseIds:['unit13-14','lesson49']});
  const publicHandler=server.listeners('request')[0];
  let handler=publicHandler, arrived;
  const started=new Promise(resolve=>{arrived=resolve;});
  const pending=new Promise(resolve=>{release=resolve;});
  server.removeListener('request',publicHandler);
  server.on('request',async (req,res)=>{
    if(req.url==='/lesson/core/course-loader.js?migration-pending'){
      arrived();
      await pending;
      return publicHandler(req,res);
    }
    return handler(req,res);
  });
  const store=openStore(directory);store.setAdmin('teacher','Test-only-classroom-2026!');store.close();
  protectedApp=await createApp({dataDir:directory,origin:origin(4195)});
  context=await browser.newContext({baseURL:origin(4195)});
  const legacy=await context.newPage();
  await historicalCourse.completeActivity(legacy,'colours','/lesson');await expect(legacy.locator('#starCount')).toHaveText('3');
  const old=await context.newPage();await old.goto('/lesson/lesson49/');await expect(old.locator('#courseLoader')).toHaveCount(0);
  await old.evaluate(() => {
    window.previousPublicController = navigator.serviceWorker.controller;
    void fetch('/lesson/core/course-loader.js?migration-pending').catch(()=>{});
  });
  expect(await old.evaluate(() => Boolean(window.previousPublicController))).toBe(true);
  await started;
  handler=protectedApp.listeners('request')[0];
  const page=await context.newPage();
  await page.goto('/lesson/admin/');await page.getByLabel('管理员账号').fill('teacher');await page.getByLabel('管理员密码').fill('Test-only-classroom-2026!');await page.getByRole('button',{name:'登录管理页'}).click();
  // An in-flight request can leave the downloaded replacement waiting. Let
  // the old fetch finish, then verify controller takeover and the actual UI.
  await old.waitForFunction(async () => {
    const reg = await navigator.serviceWorker.getRegistration();
    return reg?.waiting || (reg?.active && reg.active !== window.previousPublicController);
  });
  release();
  await old.waitForFunction(() => {
    const worker = navigator.serviceWorker.controller;
    return worker && worker !== window.previousPublicController && worker.state === 'activated';
  }, null, {timeout: 15000});
  await expect(old.getByRole('heading',{name:'这节课已下架',exact:true})).toBeVisible();
  await expect(legacy.getByLabel('学号',{exact:true})).toBeVisible();
  await old.close();
  await legacy.close();
  await page.getByLabel('新班级名称').fill('迁移班');await page.getByRole('button',{name:'创建班级',exact:true}).click();await page.getByRole('checkbox',{name:/Lesson 13–14 /}).check();await saveCourses(page);await expect(page.getByRole('status')).toContainText('开放课程已保存');const account=await addStudent(page,'新同学');await signIn(page,account);await expect(page.locator('.journey-home > .journey-legacy')).toHaveCount(0);await openMyAccount(page);await page.getByRole('button',{name:'本机旧记录',exact:true}).click();await expect(page.getByRole('dialog',{name:'本机旧记录',exact:true})).toBeVisible();await expect(page.locator('#legacy')).toContainText('Lesson 13–14');await expect(page.locator('#legacy')).toContainText('1 项活动完成');await page.getByRole('button',{name:'关闭本机旧记录',exact:true}).click();
  await enterDirectoryCourse(page);const course=await studentDocument(page,/unit13-14\//);await expect(course.locator('#starCount')).toHaveText('0');
  const grammar=await openStudentDocument(page,'/lesson/unit13-14/#learn/grammar');
  await expect(grammar.locator('.stage-grammar').getByRole('button',{name:'检查答案',exact:true})).toBeDisabled();
 }finally{
   release?.();
   await context?.close();
   if(server)await new Promise(resolve=>server.close(resolve));
   if(protectedApp)await new Promise(resolve=>protectedApp.close(resolve));
   await removeTemporaryDirectory(directory);
 }
});

for(const [legacyBase,base] of [['/lesson/','/lesson/'],['/','/'],['/lesson/','/']])
test(`旧缓存未注册时清退已下架页面，保留当前登录输入（${legacyBase} → ${base}）`,async({browser})=>{
  test.setTimeout(60000);
  const directory=await fs.mkdtemp(path.join(os.tmpdir(),'canran-uncontrolled-retired-'));
  const {origin,port}=require('../support/login-test-ports');
  const address=origin(4195);
  const oldPath=legacyBase+'lesson49/', movedToRoot=legacyBase!==base;
  let server,context,release;
  try {
    server=await require('../../scripts/preview-courses').serveCourses({port:port(4195),basePath:legacyBase,courseIds:['lesson49']});
    const serve=server.listeners('request')[0];
    server.removeListener('request',serve);
    let publicWorkerRequests=0;
    server.on('request',(req,res)=>{
      if(req.url===legacyBase+'core/subpath-worker.js'){
        publicWorkerRequests++;
        res.writeHead(503).end();
      }else serve(req,res);
    });
    context=await browser.newContext({baseURL:address});
    const old=await context.newPage();
    await old.goto(oldPath);
    await expect(old.getByRole('heading',{name:'肉店大冒险',exact:true})).toBeVisible();
    expect(publicWorkerRequests).toBeGreaterThan(0);
    expect(await old.evaluate(async()=>!navigator.serviceWorker.controller && !(await navigator.serviceWorker.getRegistration()))).toBe(true);
    await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});
    server=await createApp({dataDir:directory,origin:address,basePath:base});
    const protect=server.listeners('request')[0];
    server.removeListener('request',protect);
    const installing=new Promise(resolve=>{release=resolve;});
    server.on('request',async(req,res)=>{
      if(req.url===base+'core/course-worker.js')await installing;
      protect(req,res);
    });
    await new Promise(resolve=>server.listen(port(4195),'127.0.0.1',resolve));

    // This current course URL shares the same scope. Its login form must
    // survive the very same claim() that retires the historical tab.
    const login=await context.newPage();
    await login.goto(base+'unit7-8/#learn/exam');
    const number=login.getByLabel('学号',{exact:true});
    await number.fill('d00000001');
    const retiredResponse=old.waitForResponse(response=>
      response.request().isNavigationRequest() &&
      new URL(response.url()).pathname===(movedToRoot?'/':oldPath) && response.status()===(movedToRoot?200:410));
    // Keep failures attached to the test while activation is under way.
    retiredResponse.catch(()=>{});
    release();
    await login.waitForFunction(()=>navigator.serviceWorker.controller?.state==='activated');
    if(movedToRoot){
      await expect(old).toHaveURL(address+'/');
      await expect(old.getByLabel('学号',{exact:true})).toBeVisible();
    }else await expect(old.getByRole('heading',{name:'这节课已下架',exact:true})).toBeVisible();
    await retiredResponse;
    await expect(number).toHaveValue('d00000001');
  } finally {
    release?.();
    await context?.close();
    if(server)await new Promise(resolve=>server.close(resolve));
    await removeTemporaryDirectory(directory);
  }
});
