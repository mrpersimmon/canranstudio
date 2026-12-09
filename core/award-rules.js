(function (root, factory) {
  'use strict';
  const rules = factory();
  if (typeof module === 'object' && module.exports) module.exports = rules;
  else (root.CanranCore ||= {}).awardRules = rules;
})(globalThis, function () {
  'use strict';
  const record = value => value && typeof value === 'object' && !Array.isArray(value);
  const signature = value => JSON.stringify(value, (key, item) => key === 'hint' ? undefined
    : typeof item === 'string' ? item.replace(/^\/lesson\/(?=assets\/)/, '/') : item);
  const COMPLETION_POLICY = 'completed-round-v1';
  const completionPolicy = edition => edition + ':' + COMPLETION_POLICY;
  const supportsPolicy = (edition, policy) => typeof edition === 'string' && Boolean(edition) &&
    (policy === edition || policy === completionPolicy(edition));
  function retainedQuestionIndices(current, previous) {
    return current.map(q => previous.findIndex(old => old === q || (
      old.id === q.id && signature(old) === signature(q)
    )));
  }

  // Only the two published question sets are eligible. Match both the size
  // and content so a cached long round cannot borrow the shorter finish line.
  function completedQuestions(unit, zone, round) {
    const current = unit.questions[zone], previous = unit.priorRequiredQuestions?.[zone];
    if (!Array.isArray(current) || !record(round) || !Array.isArray(round.states) ||
        typeof round.runId !== 'string' || !round.runId || round.runId.length > 100 || round.runId.startsWith('merged:')) return null;
    const questions = [current, previous].find(qs => Array.isArray(qs) && qs.length > 0 &&
      qs.length === round.index && qs.length === round.states.length);
    if (!questions) return null;
    if (round.signature !== undefined && round.signature !== questions.map(q => q.id).join('|')) return null;
    try {
      if (signature(JSON.parse(round.contentSignature)) !== signature([unit.version ?? null, questions])) return null;
    } catch { return null; }
    const corrected = round.priorCorrectedCount === undefined ? 0 : round.priorCorrectedCount;
    const removed = questions === current && previous ? previous.length - current.length : 0;
    if (!Number.isSafeInteger(corrected) || corrected < 0 || corrected > removed) return null;
    return validAnswers(questions, round) ? questions : null;
  }
  function validAnswers(questions, claim) {
    return questions.every((q, i) => {
      const state = claim.states[i];
      if (!record(state) || state.runId !== claim.runId || state.questionId !== q.id ||
          !Number.isSafeInteger(state.attempts) || state.attempts < 1 ||
          state.firstCorrect !== (state.attempts === 1) ||
          state.checked !== true ||
          state.correct !== true || state.selection !== q.answer) return false;
      if (q.type === 'order' || q.type === 'wordbank') {
        const count = q.type === 'order' ? q.tokens.length : q.slots;
        return Array.isArray(state.tokens) && state.tokens.length === count &&
          new Set(state.tokens).size === count &&
          state.tokens.every(index => Number.isInteger(index) && index >= 0 && index < q.tokens.length) &&
          state.tokens.map(index => q.tokens[index]).join(' ') === q.answer;
      }
      if (q.type === 'cloze') return Array.isArray(state.fills) && state.fills.length === q.blanks.length &&
        state.fills.every((value, i) => q.blanks[i].options.includes(value)) && JSON.stringify(state.fills) === q.answer;
      if (q.type === 'match') return Array.isArray(state.pairs) && state.pairs.length === q.pairs.length &&
        new Set(state.pairs).size === q.pairs.length && state.pairs.every(id => q.pairs.some(pair => pair.id === id)) &&
        JSON.stringify(state.pairs) === q.answer;
      if (q.type === 'handoff') return record(state.handoff) && Array.isArray(q.objects) && Array.isArray(q.recipients) &&
        q.objects.some(item => item.id === state.handoff.object) &&
        q.recipients.some(person => person.id === state.handoff.recipient) &&
        JSON.stringify([state.handoff.object, state.handoff.recipient]) === q.answer;
      // Unsupported input types must not throw or earn unverified rewards.
      return ['choice', 'locate', 'scene-find'].includes(q.type || 'choice') && Array.isArray(q.options) && q.options.includes(state.selection);
    });
  }
  // The edition identifies the same five stars and card before and after
  // shortening the exercises. Each submitted round retains its scoring rule.
  function validClaim(unit, zone, claim) {
    if (!unit.reward?.zones.some(item => item.id === zone) || !record(claim) ||
        claim.edition !== unit.reward.edition || !supportsPolicy(claim.edition, claim.roundPolicy) ||
        !completedQuestions(unit, zone, claim)) return false;
    return claim.roundPolicy !== claim.edition || perfectAnswers(claim);
  }
  function perfectAnswers(claim) {
    return !claim.priorCorrectedCount && claim.states.every(state => state.firstCorrect);
  }
  function isPerfectClaim(unit, zone, claim) {
    return validClaim(unit, zone, claim) && perfectAnswers(claim);
  }
  return { COMPLETION_POLICY, completionPolicy, supportsPolicy, retainedQuestionIndices, completedQuestions, validClaim, isPerfectClaim };
});
