'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const {readFileSync} = require('node:fs');
const {teachingDefinition} = require('../../scripts/course-registry');

// Fingerprints of the complete, ordered question definitions from release 816dbde8.
// Replacing only the four shortened groups with their predecessors must reproduce it exactly.
const units = [
  ['unit1-2', [5,5,10,5,10], '472b42e186e5fb178fedd48a5be49e50a446adf0f53604004b24bb6f02211499', {trans:[2,7]}],
  ['unit3-4', [5,3,10,4,10], '11c78b131f65e109bbd2c0c4b035f350a806b8ec413bb88bea61856ac1a1ca69', {exam:[5]}],
  ['unit5-6', [4,3,10,4,10], '99dfe86617566b7d37e3d6d30c99fb388f730234273ca9688ca3abe200623d67', {introduce:[6],exam:[5,8,9,11]}]
];
for (const [course, counts, fingerprint, removed] of units) test(course + ' preserves the release questions outside the approved removals', () => {
  const unit = teachingDefinition(readFileSync(course + '/content.js','utf8'),course);
  const previous = unit.priorRequiredQuestions;
  assert.deepEqual(Object.keys(previous).sort(), Object.keys(removed).sort());
  assert.deepEqual(Array.from(unit.reward.zones, zone => unit.questions[zone.id].length),counts);
  const published = {...unit.questions,...previous};
  assert.equal(createHash('sha256').update(JSON.stringify(published)).digest('hex'), fingerprint);
  for (const [zone, positions] of Object.entries(removed)) {
    assert.deepEqual(unit.questions[zone], previous[zone].filter((_, i) => !positions.includes(i+1)));
  }
});
