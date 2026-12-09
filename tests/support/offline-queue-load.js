'use strict';

// Keep the original 25 × 65 submitted-answer load as courses change size.
function offlineQueueLoad(unit) {
  const questions = Object.values(unit.questions).reduce((sum, group) => sum + group.length, 0);
  if (!questions) throw new Error('An offline queue workload needs practice questions');
  const rounds = Math.ceil(1625 / questions);
  return {rounds, submissions: rounds * questions};
}

module.exports = {offlineQueueLoad};
