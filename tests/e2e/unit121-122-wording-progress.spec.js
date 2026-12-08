'use strict';
const {test,expect}=require('@playwright/test');
const {definition}=require('../../server/progress');
const {courseReadyForAssertions}=require('../support/completion-layout');
const {openLearningRecord}=require('../support/course-controls');
const {devices,contextOptions}=require('../support/required-phone-devices');
const {unitId,publishedNotebook,key}=require('../fixtures/unit121122-wording-progress.cjs');
const unit=definition(process.cwd(),unitId,'/');
for(const device of devices)test(device.name+' 旧草稿续做并保留已获星和答题记录',async({browser})=>{
 const context=await browser.newContext(contextOptions(device));
 try{
  const notebook=publishedNotebook(unit,['grammar','exam'],['apply']);
  await context.addInitScript(({storageKey,notebook})=>{
   if(!localStorage.getItem(storageKey))localStorage.setItem(storageKey,JSON.stringify(notebook));
  },{storageKey:unit.progress.learningKey,notebook});
  const page=await context.newPage();
  await page.goto('/unit121-122/#learn/apply');
  await courseReadyForAssertions(page);
  const area=page.locator('.stage-apply');
  await expect(page.locator('#starCount')).toHaveText('2');
  await expect(area.locator('.progress-copy')).toHaveText('第 3 / 8 题');
  await area.getByRole('group',{name:'待选词块'}).getByRole('button',{name:'These are the books',exact:true}).tap();
  await page.reload();
  await courseReadyForAssertions(page);
  await expect(area.getByRole('button',{name:'撤回 These are the books',exact:true})).toBeVisible();
  const progress=await page.evaluate(({storageKey,groupKey})=>{
   const saved=JSON.parse(localStorage.getItem(storageKey));
   return {group:saved.groups[groupKey], completed:saved.activity.unitCompleted, claims:saved.activity.unitAwardClaims};
  },{storageKey:unit.progress.learningKey,groupKey:key('apply')});
  expect(progress.group.runId).toBe(notebook.groups[key('apply')].runId);
  expect(progress.group.states.slice(0,2)).toEqual(notebook.groups[key('apply')].states);
  expect(progress.completed).toEqual(notebook.activity.unitCompleted);
  expect(progress.claims).toEqual(notebook.activity.unitAwardClaims);
  await openLearningRecord(page);
  const notebookDialog=page.locator('#unitNotebook');
  await expect(notebookDialog).toContainText('用 whom 组成关系从句（whom 作宾语）');
  await expect(notebookDialog).not.toContainText('宾语从句');
 }finally{await context.close();}
});
