'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const {teachingDefinition} = require('../../scripts/course-registry');
const published = require('../support/required-rounds-baseline.json');
const root = path.join(__dirname, '../..');

test('每一课的五个得星环节均符合题量上限，保留下来的题目与发布版逐字段一致', () => {
  let originalTotal = 0, currentTotal = 0, shortened = 0, untouched = 0;
  for (let lesson = 1; lesson <= 143; lesson += 2) {
    const course = 'unit' + lesson + '-' + (lesson + 1);
    const unit = teachingDefinition(readFileSync(path.join(root, course, 'content.js'), 'utf8'), course);
    const previous = unit.priorRequiredQuestions || {};
    const publishedQuestions = {...unit.questions, ...previous};
    assert.equal(createHash('sha256').update(JSON.stringify(publishedQuestions)).digest('hex'),
      published.courses[course], course + ' 原题库与发布版不一致');
    assert.equal(unit.reward.zones.length, 5, course);
    const requiredByStage = Array.from(unit.stages, stage =>
      Array.from(stage.activities, ([id]) => id).filter(id => Object.hasOwn(unit.questions, id)));
    assert.deepEqual(requiredByStage, Array.from(unit.reward.zones, zone => [zone.id]), course + ' 真实学习路径');
    assert.deepEqual(Object.keys(unit.questions).sort(), requiredByStage.flat().sort(), course + ' 题组归属');
    for (const {id} of unit.reward.zones) {
      const old = publishedQuestions[id], current = unit.questions[id];
      assert.equal(current.length, Math.min(old.length, 10), course + '/' + id);
      const ids = new Set(current.map(q => q.id));
      assert.equal(ids.size, current.length);
      assert.deepEqual(current, old.filter(q => ids.has(q.id)));
      assert.equal(Object.hasOwn(previous,id), old.length > 10);
      if (old.length > 10) shortened++; else untouched++;
      originalTotal += old.length;
      currentTotal += current.length;
    }
  }
  assert.deepEqual({originalTotal,currentTotal,shortened,untouched},
    {originalTotal:4329,currentTotal:2985,shortened:142,untouched:218});
});

test('验收台的题型样本指向当前单元和题序', () => {
  const matrix = require('../support/question-experience-cases.json');
  const {definition} = require('../../server/progress');
  assert.equal(matrix.totalQuestions, 2985);
  for (const {unit,activity,index,id} of matrix.cases)
    assert.equal(definition(root,unit,'/').questions[activity]?.[index]?.id,id);
  assert.equal(new Set(matrix.cases.map(sample=>sample.family)).size, matrix.families);
});
