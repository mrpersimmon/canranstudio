'use strict';
const {readyCourse}=require('../support/course-controls');
// Frozen paper certificates used the learner's local date. Generate the
// historical original in Shanghai; compare its current copy on a UTC device.
const {test,expect}=require('@playwright/test');
const fs=require('node:fs/promises'),os=require('node:os'),path=require('node:path');
const {createApp}=require('../../server/app'),{openStore}=require('../../server/store');
const {adminLogin,createStudent,signIn}=require('./helpers');
const {expectPreservedRounds}=require('../support/v153-required-rounds');
const old=require('../support/unit2324-before-v153'),fresh=require('../support/unit2324-fivezones');
const {FILES}=require('../support/unit2324-v153-legacy');
const readLearning=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('canran:lesson:unit23-24:learning:v1')));
const {defaultBrowserType,...mobileProfile}=require('@playwright/test').devices['iPhone 13'];
test.use({actionTimeout:10000,...(process.env.UNIT2324_BROWSER==='webkit'?{...mobileProfile,browserName:'webkit'}:{})});
async function linkOrCopy(a,b){if((await fs.stat(a)).isDirectory())await fs.symlink(a,b,process.platform==='win32'?'junction':'dir');else await fs.copyFile(a,b);}
test('原45题五星同库更新：原卡全部帧、日期、未改轮次和跨设备历史保留',async({browser},info)=>{
 test.setTimeout(360000);
 const root=path.resolve(__dirname,'../..'),temporary=await fs.mkdtemp(path.join(os.tmpdir(),'canran-u2324-v153-')),oldRoot=path.join(temporary,'old-site'),dataDir=path.join(temporary,'accounts');
 const base=process.env.AWARD_TEST_BASE||'/lesson/',prefix=base.slice(0,-1),ports=require('../support/login-test-ports'),origin=ports.origin(4271),chain=process.env.UNIT2324_CHAIN_LEGACY==='1';
 let server,first,second,oldIssuedAt,oldDate;
 const ledger=()=>{const {DatabaseSync}=require('node:sqlite'),db=new DatabaseSync(path.join(dataDir,'learning.sqlite'),{readOnly:true});try{return db.prepare('SELECT edition,value FROM unit_awards WHERE course=? ORDER BY edition').all('unit23-24');}finally{db.close();}};
 const ready=async p=>readyCourse(p);
 const restore45=async()=>{for(const n of FILES)await fs.copyFile(path.join(root,'tests/fixtures/unit23-24-before-v153',n),path.join(oldRoot,'unit23-24',n));};
 try{
  await fs.mkdir(oldRoot);for(const entry of await fs.readdir(root,{withFileTypes:true})){if(['.git','unit23-24'].includes(entry.name))continue;if(/^unit\d+-\d+$/.test(entry.name)){await fs.mkdir(path.join(oldRoot,entry.name));for(const n of await fs.readdir(path.join(root,entry.name)))await linkOrCopy(path.join(root,entry.name,n),path.join(oldRoot,entry.name,n));}else await linkOrCopy(path.join(root,entry.name),path.join(oldRoot,entry.name));}
  await fs.mkdir(path.join(oldRoot,'unit23-24'));await restore45();
  if(chain){for(const n of ['index.html','content.js','unit.js','unit.css','scene.js'])await fs.copyFile(path.join(root,'tests/fixtures/unit23-24-before-fivezones',n),path.join(oldRoot,'unit23-24',n));await fs.copyFile(path.join(root,'core/course-catalog.js'),path.join(oldRoot,'unit23-24/legacy-catalog.js'));const html=path.join(oldRoot,'unit23-24/index.html');await fs.writeFile(html,(await fs.readFile(html,'utf8')).replaceAll('/tests/fixtures/unit23-24-before-fivezones/','/unit23-24/').replace('/core/course-catalog.js','/unit23-24/legacy-catalog.js'));}
  const store=openStore(dataDir);store.setAdmin('teacher','Test-only-classroom-2026!');store.close();
  const stop=async()=>{await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});server=null;};const start=async previous=>{server=await createApp({root:previous?oldRoot:root,dataDir,origin,basePath:base});await new Promise(resolve=>server.listen(ports.port(4271),'127.0.0.1',resolve));};
  await start(true);first=await browser.newContext({baseURL:origin,timezoneId:chain?'Asia/Shanghai':'UTC',...(process.env.UNIT2324_BROWSER==='webkit'?mobileProfile:{})});const p=await first.newPage();await adminLogin(p,base);const account=await createStudent(p,'五星记录保留验收班','小禾',[/Lesson 23–24/]);await signIn(p,account,base);
  if(chain){await require('../support/unit23-24-flow').completeUnit2324(p,prefix);await p.getByRole('textbox',{name:'证书上的名字',exact:true}).fill('小禾');await p.getByRole('button',{name:'领取单元证书',exact:true}).click();oldDate=await p.locator('#certificateDate').innerText();oldIssuedAt=(await readLearning(p)).activity.unitClassroomCertificateIssuedAt;await p.keyboard.press('Escape');await expect(p.locator('#studentSyncStatus')).toHaveText('学习成果已同步');await stop();await restore45();await start(true);await p.goto(base+'unit23-24/?course-retry=1#learn/certificate');await ready(p);await expect(p.locator('#starCount')).toHaveText('0');info.annotations.push({type:'historical-chain',description:'Real 32-question 15-star certificate -> real 45-question five-star edition -> current 45-question edition'});}
  await old.story(p,prefix);for(const id of Object.keys(old.ANSWERS)){const room=await old.activity(p,id,{base:prefix,expectPerfect:!chain});if(chain){await room.getByRole('button',{name:'再练一轮',exact:true}).click();await old.activity(p,id,{base:prefix});}}
  await expect(p.locator('#starCount')).toHaveText('5');await expect(p.locator('#studentSyncStatus')).toHaveText('学习成果已同步');await p.goto(base+'unit23-24/#learn/certificate');await ready(p);
  const date=await p.locator('#certificateDate').innerText(),before=await readLearning(p),awards=ledger();await fs.writeFile(info.outputPath('before45-progress.json'),JSON.stringify(before));expect(awards).toHaveLength(1);expect(awards[0].edition).toBe('glasses-five-zones-v1');const priorRecords={...before.records};if(chain){expect(Object.keys(priorRecords)).toHaveLength(46);expect(priorRecords['u2324-v1-final-v2-on']).toEqual(before.activity.unit2324LegacySnapshot.records['u2324-v1-final-v2-on']);delete priorRecords['u2324-v1-final-v2-on'];}expect(Object.keys(priorRecords)).toHaveLength(45);expect(Boolean(before.records['u2324-v1-on-contact'].revealed)).toBe(false);
  await fs.writeFile(info.outputPath('before45-progress.json'),JSON.stringify(before));
  const original=info.outputPath('original-five-star.gif');let download=p.waitForEvent('download');await p.getByRole('button',{name:'保存动图',exact:true}).click();await(await download).saveAs(original);
  await stop();await start(false);await p.goto(base+'unit23-24/?course-retry=1#learn/certificate');await ready(p);await expect(p.locator('#starCount')).toHaveText('5');await expect(p.locator('#certificateDate')).toHaveText(date);await expect(p.locator('#certificateName')).toHaveText('小禾');await p.getByText('之前的五星学习记录',{exact:true}).click();await expect(p.locator('.historical-learning li')).toHaveCount(45);
  const retained=info.outputPath('retained-five-star.gif');download=p.waitForEvent('download');await p.getByRole('button',{name:'保存动图',exact:true}).click();await(await download).saveAs(retained);const sharp=require('sharp');expect((await sharp(original,{animated:true}).raw().toBuffer()).equals(await sharp(retained,{animated:true}).raw().toBuffer())).toBe(true);expect(ledger()).toEqual(awards);await p.locator('.stage-certificate .story-award-paper').screenshot({path:info.outputPath('retained-five-star-card.png')});
  second=await browser.newContext({baseURL:origin,timezoneId:'UTC',...(process.env.UNIT2324_BROWSER==='webkit'?mobileProfile:{})});const other=await second.newPage();await signIn(other,account,base);await other.goto(base+'unit23-24/#learn/certificate');await ready(other);await expect(other.locator('#starCount')).toHaveText('5');await expect(other.locator('#certificateDate')).toHaveText(date);await expect(other.locator('#certificateName')).toHaveText('小禾');
  const after=await readLearning(other);await fs.writeFile(info.outputPath('after45-progress.json'),JSON.stringify(after));info.annotations.push({type:'history-storage',description:JSON.stringify({snapshot:Boolean(after.activity.unit2324V153Snapshot),remote:Boolean(after.activity.unit2324V153Progress),marker:after.activity.unit2324V153Migration,remoteRecords:Object.keys(after.activity.unit2324V153Progress?.records||{}).length})});expect((after.activity.unit2324V153Snapshot||after.activity.unit2324V153Progress).records).toEqual(priorRecords);if(chain){expect(Object.keys(after.activity.unit2324LegacyProgress.records)).toHaveLength(32);expect(after.activity.unit2324LegacyProgress.records).toEqual(before.activity.unit2324LegacyProgress.records);}await other.getByText('之前的五星学习记录',{exact:true}).click();await expect(other.locator('.historical-learning li')).toHaveCount(45);
  await expectPreservedRounds(other,'unit23-24',['listen','grammar','apply'],before,readLearning,{base,secondDevice:true});
  await other.goto(base+'unit23-24/#learn/roles');await expect(other.locator('.stage-roles .progress-copy')).toHaveText('第 2 / 2 题');await expect(other.locator('.stage-roles').getByRole('button',{name:'检查答案',exact:true})).toBeDisabled();await fresh.activity(other,'roles',{base:prefix,expectPerfect:false});
  await other.goto(base+'unit23-24/#learn/exam');
  const currentExam=after.groups['unit2324-exam-practice/v153'];
  const oldExam=before.groups['unit2324-exam-practice/five-zones-v1'];
  expect(currentExam.index).toBe(10);
  // The v1.53 handoff carries answers, but does not establish statistics
  // for a single newly practiced round.
  expect(currentExam.statisticsIncomplete).toBe(true);
  await expect(other.locator('.stage-exam .completion-number')).toHaveText(['—','—','—']);
  for(const state of currentExam.states){
    const prior=oldExam.states.find(row=>row.questionId===state.questionId);
    expect(prior).toBeDefined();
    expect(state.selection).toBe(prior.selection);
    expect(state.attempts).toBe(prior.attempts);
    expect(state.firstCorrect).toBe(prior.firstCorrect);
  }
  // Re-practising unchanged questions records the new visible support without
  // rewriting the frozen original independent submissions or old award date.
  await other.goto(base+'unit23-24/#learn/grammar');await other.locator('.stage-grammar').getByRole('button',{name:'再练一轮',exact:true}).click();await fresh.activity(other,'grammar',{base:prefix});await expect(other.locator('#studentSyncStatus')).toHaveText('学习成果已同步');expect(ledger()).toEqual(awards);await p.reload();await ready(p);expect((await readLearning(p)).activity.unit2324V153Snapshot.records).toEqual(before.records);await expect(p.locator('#certificateDate')).toHaveText(date);
  if(chain){for(const tab of [p,other]){await tab.goto(base+'unit23-24/#learn/certificate');await ready(tab);await tab.locator('.legacy-learning>summary').click();await expect(tab.locator('.legacy-issued-date')).toHaveAttribute('data-issued-at',oldIssuedAt);await tab.getByRole('button',{name:'查看旧证书',exact:true}).click();await expect(tab.locator('#legacyCertificateDate')).toHaveText(oldDate);await expect(tab.locator('#legacyCertificateName')).toHaveText('小禾');await tab.keyboard.press('Escape');}await p.locator('.legacy-learning').screenshot({path:info.outputPath('retained-15-star-history.png')});}
 }finally{await first?.close();await second?.close();if(server)await new Promise(resolve=>{server.close(resolve);server.closeAllConnections();});if(!path.resolve(temporary).startsWith(path.join(os.tmpdir(),'canran-u2324-v153-')))throw Error('Unexpected test cleanup path');await fs.rm(temporary,{recursive:true,force:true});}
});
