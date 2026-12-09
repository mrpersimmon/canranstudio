'use strict';
const path = require('node:path');
const {expect} = require('@playwright/test');
const {definition} = require('../../server/progress');
const {expectNoVerdict} = require('./course-controls');

// Locate the reviewed task by identity; answers come from the independent test manuscript.
async function openRequiredQuestion(page, unit, zone, questionId, answers, select) {
  const questions = definition(path.resolve(__dirname, '../..'), unit, '/').questions[zone];
  const index = questions.findIndex(question => question.id === questionId);
  expect(index, unit + '/' + questionId).toBeGreaterThanOrEqual(0);
  await page.goto('/' + unit + '/#learn/' + zone);
  const room = page.locator('.stage-' + zone);
  const check = room.getByRole('button', {name:'检查答案', exact:true});
  for (const answer of answers[zone].slice(0, index)) {
    await select(room, answer);
    await check.click();
    await expect(room.locator('.fb')).toHaveText('答对了！');
    await room.getByRole('button', {name:'下一题', exact:true}).click();
  }
  await expect(room.locator('.progress-copy')).toHaveText('第 ' + (index + 1) + ' / ' + questions.length + ' 题');
  return {room, check, answer:answers[zone][index]};
}

async function expectTwoBlankDraft(page, unit, zone, questionId, answers, select) {
  const {room, check, answer} = await openRequiredQuestion(page, unit, zone, questionId, answers, select);
  expect(answer.fills).toHaveLength(2);
  const group = i => room.getByRole('group', {name:'第' + (i + 1) + '处填空', exact:true});
  const option = i => group(i).getByRole('button', {name:answer.fills[i], exact:true});
  await option(0).click();
  await expect(check).toBeDisabled();
  await page.reload();
  await expect(option(0)).toHaveAttribute('aria-pressed', 'true');
  await expect(group(1).getByRole('button', {pressed:true})).toHaveCount(0);
  await expect(check).toBeDisabled();
  await expectNoVerdict(room.locator('.fb'));
  await option(1).click();
  await expect(check).toBeEnabled();
  await check.click();
  await expect(room.locator('.fb')).toHaveText('答对了！');
}
module.exports = {openRequiredQuestion, expectTwoBlankDraft};
