'use strict';
const path = require('node:path');
const {expect} = require('@playwright/test');
const {definition} = require('../../server/progress');

async function expectPreservedRounds(page, course, zones, before, readLearning, {base='/', secondDevice=false}={}) {
  const unit = definition(path.resolve(__dirname, '../..'), course, '/');
  for (const zone of zones) {
    await page.goto(base + course + '/#learn/' + zone);
    const key = course.replace('-', '') + '-' + zone + '-practice/five-zones-v1';
    const previous = before.groups[key];
    const expectedCount = Math.min(10, previous.states.length);
    await expect(page.locator('.stage-' + zone + ' .completion-number'))
      .toHaveText([String(expectedCount), String(expectedCount), '0']);
    const book = await readLearning(page);
    if (previous.states.length === expectedCount) {
      expect(book.groups[key]).toEqual(previous);
      continue;
    }
    const retained = new Set(unit.questions[zone].map(q => q.id));
    const states = previous.states.filter(state => retained.has(state.questionId));
    expect(states).toHaveLength(expectedCount);
    expect(book.groups[key].runId).toBe(previous.runId);
    expect(book.groups[key].index).toBe(expectedCount);
    expect(book.groups[key].states).toEqual(states);
    const original = secondDevice ? book.activity.priorRequiredCompletions[zone] : book.recoveredDrafts[key].draft;
    expect(original).toEqual(previous);
  }
}
module.exports = {expectPreservedRounds};
