'use strict';
const {test, expect} = require('@playwright/test');
const {createHash} = require('node:crypto');
const {ANSWERS, publishedGrammar, select} = require('../support/thirteen-types-flow');
const {courseButton} = require('../support/course-controls');
const {dismissRewardDialog} = require('../support/reward-dialog');

const route = '/unit1-2/#learn/trans';
const key = 'unit12-trans-practice/five-zones-v1';
// Emulate the published question definitions while the learner actually works
// through the old UI. Pin the proof independently of today's content filter.
async function seePublishedQuestions(page) {
  await page.addInitScript(() => {
    window.CanranStudentAccess = {preview:true, systemUpgrade:{epoch:'cap-test'}};
  });
  const pattern = '**/unit1-2/content.js*';
  await page.route(pattern, async request => {
    const response = await request.fetch();
    const source = await response.text();
    await request.fulfill({response,body:source+`
      CanranCore.unit12.questions.trans = CanranCore.unit12.priorRequiredQuestions.trans;
      delete CanranCore.unit12.priorRequiredQuestions;`});
  });
  await page.goto(route);
  const room = page.locator('.stage-trans');
  await expect(room.locator('.progress-copy')).toHaveText('第 1 / 12 题');
  return {room, async upgrade(){await page.unroute(pattern);await page.reload();}};
}
async function readDraft(page) {
  return page.evaluate(k => {
    const book = JSON.parse(localStorage.getItem(CanranCore.unit12.progress.learningKey));
    return {group:book.groups[k], recovered:book.recoveredDrafts?.[k], records:book.records};
  },key);
}
async function checkAnswer(room, answer, advance=true) {
  await select(room,answer);
  await room.getByRole('button',{name:'检查答案',exact:true}).click();
  await expect(room.locator('.fb')).toHaveText('答对了！');
  if(advance)await courseButton(room,'下一题').click();
}

test('已升级账号的长轮续做：保留未提交词块和已移出题的错误，重练才清除历史影响', async ({page})=>{
  const {room,upgrade}=await seePublishedQuestions(page);
  await checkAnswer(room,publishedGrammar[0]);
  await select(room,'你的铅笔在哪里。');
  await room.getByRole('button',{name:'检查答案',exact:true}).click();
  await room.getByRole('button',{name:'再试一次',exact:true}).click();
  await checkAnswer(room,publishedGrammar[1]);
  await room.getByRole('button',{name:'Is',exact:true}).click();
  const old=(await readDraft(page)).group;
  expect(createHash('sha256').update(old.contentSignature).digest('hex')).toBe('25eefa910e5ba4713097382f8edfb66621e0655c9ea3dfa160f656591a27e8ed');
  expect(old.states[1].attempts).toBe(2);
  expect(old.states[2].tokens).toHaveLength(1);
  await upgrade();
  await expect(room.locator('.progress-copy')).toHaveText('第 2 / 10 题');
  const next=await readDraft(page);
  expect(next.group.runId).toBe(old.runId);
  expect(next.group.states).toEqual([old.states[0],old.states[2]]);
  expect(next.recovered.draft).toEqual(old);
  expect(next.records[old.states[1].questionId].attempts).toBe(2);
  expect(next.group.priorCorrectedCount).toBe(1);
  await expect(room.getByRole('group',{name:'已选词块'})).toContainText('Is');
  await room.getByRole('button',{name:'this',exact:true}).click();
  await room.getByRole('button',{name:'your car',exact:true}).click();
  await room.getByRole('button',{name:'检查答案',exact:true}).click();
  await courseButton(room,'下一题').click();
  for (const [i,answer] of ANSWERS['1-2'].trans.entries()) if(i>=2)await checkAnswer(room,answer,i<9);
  await courseButton(room,'finishPractice').click();
  await dismissRewardDialog(page);
  await expect(page.locator('#starCount')).toHaveText('1');
  await expect(room.locator('.award-round-result')).toHaveAttribute('data-perfect','false');
  await expect(room.locator('.award-round-result')).toContainText('精简前有 1 题答错过');
  await room.getByRole('button',{name:'再练一轮',exact:true}).click();
  const restarted=await readDraft(page);
  expect(restarted.group.runId).not.toBe(old.runId);
  expect(restarted.group.priorCorrectedCount).toBeUndefined();
});

test('旧最后一题已检查但尚未完成，缩短和刷新都等学生主动结算',async({page})=>{
  const {room,upgrade}=await seePublishedQuestions(page);
  for(const [i,answer] of publishedGrammar.entries())await checkAnswer(room,answer,i<11);
  const old=(await readDraft(page)).group;
  expect(old.index).toBe(11);
  await upgrade();
  await expect(room.locator('.progress-copy')).toHaveText('第 10 / 10 题');
  await expect(page.locator('#starCount')).toHaveText('0');
  await expect(room.locator('.practice-finish')).toHaveCount(0);
  await page.reload();
  await expect(room.locator('.progress-copy')).toHaveText('第 10 / 10 题');
  await expect(page.locator('#starCount')).toHaveText('0');
  await courseButton(room,'finishPractice').click();
  await dismissRewardDialog(page);
  await expect(page.locator('#starCount')).toHaveText('1');
  await expect(room.locator('.award-round-result')).toHaveAttribute('data-perfect','true');
  expect((await readDraft(page)).group.runId).toBe(old.runId);
});
