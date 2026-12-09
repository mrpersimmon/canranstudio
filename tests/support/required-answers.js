'use strict';
const path = require('node:path');
const {definition} = require('../../server/progress');

// Map the independent, published answer sheet by stable question ID.
function requiredAnswerSheet(unitId, publishedAnswers) {
  const unit = definition(path.resolve(__dirname, '../..'), unitId, '/');
  const answers = {...publishedAnswers};
  const originalIndices = {};
  for (const [zone, previous] of Object.entries(unit.priorRequiredQuestions || {})) {
    if (!Object.hasOwn(answers, zone)) continue;
    const sheet = publishedAnswers[zone];
    if (!Array.isArray(sheet) || sheet.length !== previous.length)
      throw new Error(unitId + '/' + zone + ': published answer count does not match the previous round');
    const positions = new Map(previous.map((q, index) => [q.id, index]));
    originalIndices[zone] = Array.from(unit.questions[zone], q => positions.get(q.id));
    answers[zone] = originalIndices[zone].map(index => sheet[index]);
  }
  // Material and interaction checks are indexed against the published manuscript.
  const publishedIndex = (zone, index) => originalIndices[zone]?.[index] ?? index;
  return {answers, publishedIndex};
}
function requiredAnswers(unitId, publishedAnswers) {
  return requiredAnswerSheet(unitId, publishedAnswers).answers;
}
module.exports = {requiredAnswers, requiredAnswerSheet};
