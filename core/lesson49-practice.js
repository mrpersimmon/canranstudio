(function (root) {
  'use strict';
  const context = root.CanranCore.learningContext || root.CanranCore.courseCatalog.requirePublishedCourse('lesson49');
  const KEY = context.progress.learningKey;
  const DRAFT_VERSION = 2;
  const wordImages = Object.fromEntries(context.learning.WORDS.map(word => [word.en, word.image]));
  let notebook = { version: 1, groups: {}, records: {}, activity: {} };
  let loadMessage = '';
  const activeDraftKeys = new Set();
  const controllers = new WeakMap();
  let lastSaveFailed = false;
  const isRecord = value => value && typeof value === 'object' && !Array.isArray(value);
  const unifiedSystem = Boolean(root.CanranStudentAccess?.systemUpgrade?.epoch);
  const legacyActivityKey = key => /^unit(?:\d+)?(?:Legacy|History|V153)/.test(key) || /^unit\d+(?:FiveZoneMigration|V154Seen)$/.test(key);
  const newRunId = () => root.crypto?.randomUUID?.() || Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
  function submissionStatistics(submissions) {
    let streak = 0, best = 0, correct = 0, incorrect = 0;
    for (const answer of submissions) {
      if (answer.correct) { correct++; streak++; best = Math.max(best, streak); }
      else { incorrect++; streak = 0; }
    }
    return { best, correct, incorrect };
  }
  function roundStatistics(states) {
    let streak = 0, best = 0, correct = 0, incorrect = 0;
    // This runner advances only after a correct answer and cannot resubmit it.
    // Each validated question therefore represents zero or more errors followed
    // by at most one correct submission. Read that evidence; never rewrite it.
    for (const state of states) {
      if (!state || state.attempts === 0) continue;
      if (!Number.isSafeInteger(state.attempts) || state.attempts < 1 ||
          typeof state.firstCorrect !== 'boolean' || typeof state.correct !== 'boolean' ||
          (state.firstCorrect && (state.attempts !== 1 || !state.correct)) ||
          (state.attempts === 1 && state.firstCorrect !== state.correct)) return null;
      const errors = state.attempts - Number(state.correct);
      incorrect += errors;
      if (errors) streak = 0;
      if (state.correct) { correct++; streak++; best = Math.max(best, streak); }
    }
    return { best, correct, incorrect };
  }
  function renderStatistics({ states, submissions, incomplete = false }) {
    let counts = incomplete ? null : submissions ? submissionStatistics(submissions) : roundStatistics(states);
    const byQuestions=context.copy?.completionStatistics==='questions'&&Array.isArray(states);
    // Display each completed question once. The original attempts and the
    // submission-based streak/ledger remain untouched, including repeated errors.
    if(byQuestions&&counts)counts={...counts,correct:states.filter(state=>state.firstCorrect).length,incorrect:states.filter(state=>!state.firstCorrect).length};
    const list = document.createElement('ul'); list.className = 'completion-stats';
    list.setAttribute('aria-label', '本轮成果'); list.dataset.statisticsVersion = counts ? (byQuestions?'questions-v1':'submissions-v1') : 'legacy-partial';
    const metrics = [
      ['连续答对', 'best', '本轮最高连续答对', '/assets/unit1-2/completion/streak-v1.png','次'],
      [byQuestions?'首答正确':'本次答对', 'correct', byQuestions?'本轮首答正确题数':'本轮实际提交答对，包含订正', '/assets/unit1-2/completion/correct-v1.png',byQuestions?'题':'次'],
      [byQuestions?'订正完成':'本次答错', 'incorrect', byQuestions?'本轮订正完成题数':'本轮实际提交答错，重复错答分别计数', byQuestions?'/assets/lesson49/icons/retry.svg':'/assets/unit1-2/completion/incorrect-v1.png',byQuestions?'题':'次']
    ];
    for (const [label, key, meaning, src, suffix] of metrics) {
      const card = document.createElement('li'), heading = document.createElement('span'), body = document.createElement('div');
      const icon = document.createElement('img'), number = document.createElement('strong'), unit = document.createElement('span');
      card.className = 'completion-stat stat-' + (key === 'best' ? 'streak' : key); heading.className = 'completion-stat-label'; heading.textContent = label;
      card.setAttribute('aria-label', counts ? meaning + ' ' + counts[key] + ' '+suffix : label + '：旧记录次数不完整');
      body.className = 'completion-stat-value'; icon.className = 'shop-icon'; icon.src = src; icon.alt = ''; icon.width = icon.height = 128;
      icon.setAttribute('aria-hidden', 'true'); number.className = 'completion-number'; number.textContent = counts ? String(counts[key]) : '—';
      unit.className = 'completion-unit'; unit.textContent = suffix;
      body.append(icon, number, unit); card.append(heading, body); list.append(card);
    }
    return list;
  }
  // Presentation only: keep the source question intact for exact draft migration.
  // Chinese instruction punctuation is distinct from punctuation in language material.
  function questionCopy(q, presentation) {
    const clean=text=>text.trim().replace(/。$/u,'');
    const copy = context.copy?.questions?.[q.id];
    if (copy?.title) return { title: clean(copy.title), material: copy.material ?? q.display?.material ?? '' };
    if(q.display)return {title:clean(q.display.title),material:q.display.material||''};
    const situations={
      'u34-v1-polite-yes':['确认这把伞是你的','别人问你：Is this your umbrella?\n这把伞是你的'],
      'u34-v2-reply-build-denial':['说明外套是谁的','外套是同学的\n同学问你：Is this your coat?\n用词块回答：不是我的，是你的'],
      'u34-v2-reply-unknown-owner':['选择合适的回答','这把雨伞不是你的，主人还不清楚\n同学问你：Is this your umbrella?'],
      'u56-v1-build-correction':['更正汽车介绍','Mini 的介绍写着 English\n用词块说明：不是美国品牌汽车，是英格兰品牌汽车'],
      'u4950-sam-cabbage':['替 Sam 回答','Sam 喜欢卷心菜\n别人问：Does Sam like cabbage?'],
      'u4950-want-grapes':['回答店主','你这次不想要葡萄\n店主问：Do you want any grapes?']
    };
    if(situations[q.id])return {title:situations[q.id][0],material:situations[q.id][1]};
    if(q.type==='match')return {title:clean(q.prompt).replace(/^给(.+)配对$/u,'给$1选择配对')};
    if(q.type==='wordbank'&&q.language==='zh-CN')return {title:'翻译这句话'};
    if(q.type==='wordbank'&&!q.scene){
      const prefix=q.prompt.match(/^用 (.+) 开头说：(.+)$/u);
      return {title:prefix?'用 '+prefix[1]+' 开头':'翻译这句话',material:prefix?prefix[2]:q.prompt};
    }
    const shorter={
      '看看图，选出英文。':'看图选词',
      '看看图，补全问句。':'补全问句',
      '看看图，补上位置词。':'选择位置词',
      '读一读，问的是哪件物品？':'问的是哪件物品？'
    };
    if(shorter[q.prompt])return {title:shorter[q.prompt]};
    // Existing multi-line questions already delimit the evidence. Move a final
    // Chinese instruction above it; retain every premise and all English text.
    const lines=q.prompt.split('\n'),last=lines.at(-1);
    if(!q.scene&&(q.presentation||presentation)!=='reply'&&lines.length>1&&/[\u3400-\u9fff]/u.test(last)&&!last.includes('___')&&
       /(?:[？?：:]$|(?:填|选|补|说|回答|介绍|写|合成|展开|说明).+。$)/u.test(last)){
      return {title:clean(last),material:lines.slice(0,-1).join('\n')};
    }
    return {title:clean(q.prompt)};
  }
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      if (saved.version === 1 && isRecord(saved.groups) && isRecord(saved.records) && isRecord(saved.activity)) notebook = saved;
      else loadMessage = '旧练习草稿无法恢复，可以重新练习；原有星星保留。';
    }
  } catch { loadMessage = '练习记录暂时无法读取，本次可以继续学习。'; }
  // Only the current epoch's notebook is open here. Original receipts remain
  // in their isolated old namespace and independent certificate archive.
  if (unifiedSystem) for (const key of Object.keys(notebook.activity)) if (legacyActivityKey(key)) delete notebook.activity[key];
  function outcome(state) {
    if (!state.correct) return '首次未答对 · 建议再练';
    if (state.revealed) return '看过示范后完成 · 建议换题再练';
    if (state.firstCorrect === false) return '修正后完成';
    return state.ruleUsed ? '查看规则后完成' : state.hintUsed ? '提示后完成' : '未用额外提示答对';
  }
  function renderRecord() {
    const box = document.getElementById('learningRecord');
    if (!box) return;
    box.replaceChildren();
    if (context.copy?.compact) { renderCompactRecord(box); return; }
    const records = Object.values(notebook.records).filter(record=>isRecord(record)&&typeof record.attempts==='number'&&typeof record.firstCorrect==='boolean');
    const intro = document.createElement('p');
    intro.textContent = records.length ? (context.reward ? '新一轮全组答对可点亮一颗星，订正也算。用过线索会单独记录。这份小记不评价自由口语或独立写作。' : '记录的是有选项、词块或句式支持的表现。星星奖励完成活动；这份小记不评价自由口语或独立写作。') : '还没有新的作答记录。原有星星保留，新的任务从本次作答开始记录。';
    box.append(intro);
    const list = document.createElement('ul');
    records.forEach(record => {
      const item = document.createElement('li');
      const rule = typeof record.ruleUsed === 'boolean' ? `，查看规则${record.ruleUsed ? '已用' : '未用'}` : '';
      // Optional display wording never rewrites an earned record or its identity.
      const target = context.copy?.recordTargets?.[record.questionId] || record.target;
      item.textContent = `${target} · ${record.prompt}：${outcome(record)}（首次${record.firstCorrect ? '答对' : '未答对'}，额外提示${record.hintUsed ? '已用' : '未用'}${rule}，提交 ${record.attempts} 次）`;
      list.append(item);
    });
    box.append(list);
  }
  function renderCompactRecord(box) {
    const valid = record => isRecord(record) && typeof record.attempts === 'number' && typeof record.firstCorrect === 'boolean';
    const row = (id, record, label, round = null) => {
      const item = document.createElement('li'), details = document.createElement('details'), summary = document.createElement('summary');
      const name = document.createElement('span'); name.textContent = label;
      const state = document.createElement('strong');
      state.textContent = !record.correct ? '待完成' : record.firstCorrect ? '首次答对' : '订正完成';
      if(context.copy?.recordScope){
        const prefix=round?.runId&&record.runId===round.runId?'本轮':'此前';
        state.textContent=prefix+(!record.correct?'待订正':record.firstCorrect?'首答正确':'订正完成');
      }
      summary.append(name, state);
      if (record.hintUsed || record.ruleUsed || record.revealed) {
        const hint = document.createElement('small'); hint.textContent = record.revealed ? '看过示范' : record.ruleUsed ? '看过规则' : '用过线索'; summary.append(hint);
      }
      details.append(summary);
      const question = Object.values(context.questions).flat().find(question => question.id === id);
      const title = document.createElement('p'); title.textContent = question ? questionCopy(question).title : record.prompt;
      const attempts = document.createElement('p'); attempts.textContent = `提交 ${record.attempts} 次`;
      details.append(title, attempts); item.append(details); return item;
    };
    const seen = new Set(); let count = 0;
    for (const { id: activity } of context.reward.zones) {
      const questions = context.questions[activity];
      const round = [...activeDraftKeys].map(key => notebook.groups[key]).find(group => group?.signature === questions.map(q => q.id).join('|'));
      const records = questions.map((q, index) => {
        const current = round?.states[index];
        // A validated resumed/merged draft can have a new run identity while
        // the historical notebook still owns the original record. Read this
        // round's submitted state first; never rewrite either stored object.
        const inRound = context.copy?.recordScope && valid(current) && current.attempts > 0 &&
          current.questionId === q.id && current.runId === round.runId;
        return { q, index, record: inRound ? current : notebook.records[q.id] };
      }).filter(({ record }) => valid(record));
      if (!records.length) continue;
      const section = document.createElement('section'), heading = document.createElement('h3'), list = document.createElement('ul');
      section.dataset.activity=activity;
      heading.textContent = context.reward.zones.find(zone => zone.id === activity)?.title || activity;
      records.forEach(({ q, index, record }) => {
        seen.add(q.id); count++;
        const shortName = context.copy.recordNames[activity]?.[index] || context.copy.recordTargets?.[q.id];
        list.append(row(q.id, record, `第 ${index + 1} 题${shortName ? ' · ' + shortName : ''}`,round));
      });
      section.append(heading, list);
      if (round?.states.some(state => state?.attempts > 0)) {
        const counts = round.statisticsIncomplete || round.runId?.startsWith('merged:') ? null : roundStatistics(round.states);
        const details = document.createElement('details'), summary = document.createElement('summary'), metric = document.createElement('p');
        details.className = 'record-round-details'; summary.textContent = '本轮详情';
        metric.textContent = counts ? `连续答对 ${counts.best} 次 · 本次答对 ${counts.correct} 次 · 本次答错 ${counts.incorrect} 次` : '旧记录次数不完整';
        details.append(summary, metric); section.append(details);
      }
      box.append(section);
    }
    const older = Object.entries(notebook.records).filter(([id, record]) => !seen.has(id) && valid(record));
    if (older.length) {
      const archive = document.createElement('details'), title = document.createElement('summary'), list = document.createElement('ul');
      title.textContent = '之前的练习'; older.forEach(([id, record], i) => list.append(row(id, record, `记录 ${i + 1}`)));
      archive.append(title, list); box.append(archive);
    }
    if (!count && !older.length) { const empty = document.createElement('p'); empty.textContent = '还没有作答记录。'; box.append(empty); }
    const parents = document.createElement('details'), label = document.createElement('summary'), note = document.createElement('p');
    parents.className = 'record-parent-note'; label.textContent = '家长说明';
    note.textContent = '记录反映选项、词块和句式支持下的作答，不评价自由口语或独立写作。';
    parents.append(label, note); box.append(parents);
  }
  function refreshSaveStatus() {
    if (!context.copy?.compact || lastSaveFailed || loadMessage) return;
    const status = document.getElementById('learningSaveStatus');
    if (!status) return;
    const sync = document.getElementById('studentSyncStatus');
    const unfinished = [...activeDraftKeys].some(key => {
      const group = notebook.groups[key];
      return group?.index < group?.signature?.split('|').length && group.states?.some(state => state?.attempts > 0);
    });
    status.textContent = sync?.dataset.syncState === 'preview' ? '班级预览 · 不记录成绩'
      : unfinished ? '本轮草稿已保存到本机。'
      : sync?.textContent || '已保存到本机。';
  }
  root.addEventListener('lesson-sync:status', refreshSaveStatus);
  function save() {
    const status = document.getElementById('learningSaveStatus');
    let saved = false;
    try { localStorage.setItem(KEY, JSON.stringify(notebook)); saved = true; } catch {}
    lastSaveFailed = !saved;
    if (status) status.textContent = saved ? (context.copy?.compact ? '已保存到本机。' : '学徒手记已保存在这台设备。') : '这次暂未保存，先别关闭页面。可以继续练习，再点“重试保存”。';
    const retry = document.getElementById('learningSaveRetry');
    if (retry) retry.hidden = saved;
    const warning = document.getElementById('learningSaveWarning');
    if (warning) warning.hidden = saved;
    renderRecord();
    if (saved) refreshSaveStatus();
    return saved;
  }
  function record(q, state) {
    notebook.records[q.id] = { ...state, target: q.target, prompt: q.prompt };save();
  }
  function activity(key, value) {
    if (unifiedSystem && legacyActivityKey(key)) return /(?:Migration|Seen)$/.test(key) ? true : undefined;
    if (arguments.length > 1) { notebook.activity[key] = value; save(); }
    return notebook.activity[key];
  }
  // Hint wording is presentation, not a new assessment. Preserve completion
  // only when every other field (including version, questions and answers) matches.
  function sameContentSignature(saved, current) {
    if (saved === current) return true;
    if (typeof saved !== 'string' || typeof current !== 'string') return false;
    try {
      const withoutHints = signature => JSON.stringify(JSON.parse(signature), (key, value) => key === 'hint' ? undefined : value);
      return withoutHints(saved) === withoutHints(current);
    } catch { return false; }
  }
  const reductions = new Map();
  function requiredReduction(id) {
    const prior = context.priorRequiredQuestions?.[id];
    if (!prior) return null;
    if (!reductions.has(id)) {
      const current = context.questions[id];
      const positions = root.CanranCore.awardRules.retainedQuestionIndices(current, prior);
      const ordered = positions.length < prior.length &&
        positions.every((pos,i) => pos >= 0 && (i === 0 || pos > positions[i-1]));
      reductions.set(id,ordered ? {prior, positions, ids:prior.map(q => q.id).join('|'),
        signature:JSON.stringify([context.version ?? null, prior])} : null);
    }
    return reductions.get(id);
  }
  function completedActivity(id, saved, current) {
    if (sameContentSignature(saved, current)) return true;
    if (typeof saved !== 'string') return false;
    const reduced = requiredReduction(id);
    return Boolean(reduced && sameContentSignature(saved,reduced.signature));
  }
  // Only a deliberate transition may reposition the page. Selecting, checking,
  // replaying and opening hints must leave the child's controls in place.
  function revealQuestion(element, heading) {
    requestAnimationFrame(() => {
      const target = heading || element.querySelector('h3, .practice-finish > p');
      if (!target?.isConnected) return;
      if (root.CanranCore.practiceScreen?.reveal(element, target)) return;
      target.tabIndex = -1;
      // A completion reward may open before this frame; keep its keyboard focus.
      if (!document.querySelector('[role="dialog"][aria-modal="true"]:not([hidden])')) target.focus({ preventScroll: true });
      const rect = (target.closest('.completion-card') || target).getBoundingClientRect();
      const top = (document.getElementById('topbar')?.getBoundingClientRect().bottom || 0) + 16;
      if (rect.top < top || rect.bottom > root.innerHeight - 16) {
        const progress = target.closest('.practice-content, .role-question')?.querySelector('.practice-progress');
        const progressTop = progress?.getBoundingClientRect().top;
        const start = progress && rect.bottom - progressTop <= root.innerHeight - top - 16 ? progressTop : rect.top;
        root.scrollBy({ top: start - top, behavior: 'instant' });
      }
    });
  }
  function updateProgress(label, solved, currentIndex) {
    const meter = label.querySelector('.practice-meter');
    const completed = solved.filter(Boolean).length;
    meter.setAttribute('aria-valuenow', String(completed));
    meter.setAttribute('aria-valuetext', `已答对 ${completed} / ${solved.length} 题${currentIndex >= 0 ? `，当前第 ${currentIndex + 1} 题` : ''}`);
    [...meter.children].forEach((step, index) => {
      step.classList.toggle('is-complete', solved[index]);
      step.classList.toggle('is-current', index === currentIndex);
      step.title = `第 ${index + 1} 题：${solved[index] ? '已答对' : '未答对'}${index === currentIndex ? '，正在作答' : ''}`;
    });
  }
  function progressLabel(text, solved, currentIndex) {
    const label=document.createElement('p');label.className='practice-progress';
    const copy=document.createElement('span');copy.className='progress-copy';copy.textContent=text;
    const meter=document.createElement('span');meter.className='practice-meter';
    meter.setAttribute('role','progressbar');meter.setAttribute('aria-label','本轮进度');
    meter.setAttribute('aria-valuemin','0');meter.setAttribute('aria-valuemax',String(solved.length));
    solved.forEach(()=>{const step=document.createElement('span');step.className='practice-step';step.setAttribute('aria-hidden','true');meter.append(step);});
    label.append(copy,meter);updateProgress(label,solved,currentIndex);return label;
  }
  function mount({ element, questions, onComplete = () => {}, onAnswer = () => {}, onProgress = () => {}, onResumeResult = () => {}, playAudio, chunkSize = 0, finalLabel = '完成这一站', sessionId = '', legacySessionIds = [], previousQuestionSets = [], previousGroups = [], optionImages = null, allowHints = true, sceneView = null, completionDetails = null, presentation = 'choice', inputViews = null, roundPolicy = null, allowReview = false }) {
    if (root.CanranStudentAccess?.systemUpgrade?.epoch) {
      legacySessionIds = []; previousQuestionSets = []; previousGroups = [];
    }
    const key = sessionId ? element.id+'/'+sessionId : element.id;
    activeDraftKeys.add(key);
    // Course entry points supply the card edition. Pin the earning rule on
    // the round so a resumed set of submitted answers keeps its original rule.
    const completionPolicy = context.reward && root.CanranCore.awardRules?.completionPolicy?.(context.reward.edition);
    if (completionPolicy && roundPolicy === context.reward.edition) roundPolicy = completionPolicy;
    const zone = context.reward?.zones.find(item => context.questions[item.id] === questions);
    const contentSignature = JSON.stringify([context.version ?? null, questions], (field, value) => field === 'hint' ? undefined : value);
    /* @bench:seed */
    let group = notebook.groups[key];
    const reduced = requiredReduction(zone?.id);
    if (reduced) {
      const {prior, positions} = reduced;
      // A newer server may have already projected another completed run to ten
      // questions. Prefer this device's active run only after checking its full
      // published question set in the learner's current storage namespace.
      const recovery = notebook.recoveredDrafts?.[key];
      const concurrent = recovery?.reason === 'before-required-reduction' &&
        group?.contentSignature === contentSignature && group.index === questions.length &&
        group.runId !== recovery.draft?.runId;
      const candidate = concurrent ? recovery.draft : group;
      if (isRecord(candidate) && candidate.draftVersion === DRAFT_VERSION &&
          typeof candidate.runId === 'string' && candidate.runId && !candidate.runId.startsWith('merged:') &&
          candidate.signature === reduced.ids && sameContentSignature(candidate.contentSignature, reduced.signature) &&
          Array.isArray(candidate.states) && Number.isInteger(candidate.index) &&
          candidate.index >= 0 && candidate.index <= prior.length) {
        let cursor = 0;
        while (cursor < candidate.index && passed(candidate.states[cursor], prior[cursor], candidate.runId)) cursor++;
        const states = positions.map(pos => pos <= cursor && usableState(candidate.states[pos], prior[pos], candidate.runId) ? candidate.states[pos] : null);
        const removed = prior.flatMap((q,i) => {
          const state = candidate.states[i];
          return i <= cursor && !positions.includes(i) && usableState(state, q, candidate.runId) && state.attempts > 0 ? [state] : [];
        });
        const index = positions.filter(pos => pos < cursor).length;
        if (!isRecord(notebook.recoveredDrafts)) notebook.recoveredDrafts = {};
        notebook.recoveredDrafts[key] = {reason:'reduced-required-questions', draft:JSON.parse(JSON.stringify(candidate))};
        group = {...candidate, states, signature:questions.map(q => q.id).join('|'), contentSignature,
          index:cursor === prior.length ? index : Math.min(index,questions.length - 1)};
        delete group.carriedStates;
        group.priorAttemptedCount = removed.length;
        group.priorCorrectedCount = removed.filter(state => state.firstCorrect === false).length;
        notebook.groups[key] = group;
      }
    }
    // Explicit activity consolidation only. An existing destination (including
    // a restarted round) always owns its draft. Never import notebook scores.
    if (!group && previousGroups.length) {
      const serialize = value => JSON.stringify(value, (field, item) => field === 'hint' ? undefined : item);
      const sources = previousGroups.map(({ key, questions: prior }) => ({ old: notebook.groups[key], prior }))
        .filter(({ old, prior }) => isRecord(old) && old.draftVersion === DRAFT_VERSION &&
          typeof old.runId === 'string' && old.runId && Array.isArray(old.states) &&
          Number.isInteger(old.index) && old.index >= 0 && old.index <= prior.length &&
          old.contentSignature === serialize([context.version ?? null, prior]) &&
          old.signature === prior.map(q => q.id).join('|'));
      const runId = newRunId(), carriedStates = {};
      questions.forEach((q, index) => {
        for (const { old, prior } of sources) {
          const i = prior.findIndex(item => serialize(item) === serialize(q)), state = old.states[i];
          if (i >= 0 && i <= old.index && isRecord(state) && state.questionId === q.id && state.runId === old.runId) {
            carriedStates[index] = { ...state, runId }; break;
          }
        }
      });
      group = { index: 0, states: [], carriedStates, runId, statisticsIncomplete: Object.values(carriedStates).some(state => state.attempts > 0), roundPolicy: sources.length ? null : roundPolicy, draftVersion: DRAFT_VERSION,
        signature: questions.map(q => q.id).join('|'), contentSignature };
      // Only a verified, contiguous correct prefix may set the starting point.
      // Later unchanged answers remain separate until their question is shown.
      while (group.index < questions.length && passed(carriedStates[group.index], questions[group.index])) {
        group.states.push(carriedStates[group.index]); delete carriedStates[group.index++];
      }
      if (group.index === questions.length && !sources.every(({ old, prior }) => old.index === prior.length)) group.index--;
      notebook.groups[key] = group;
    }
    const existing = group;
    // Opt-in migration from an explicitly supplied, exact predecessor. Keep
    // only unchanged questions from this active round, never notebook history.
    if (isRecord(group) && group.draftVersion === DRAFT_VERSION && group.contentSignature !== contentSignature) {
      const serialize = value => JSON.stringify(value, (field, item) => field === 'hint' ? undefined : item);
      const prior = previousQuestionSets.find(items =>
        group.contentSignature === serialize([context.version ?? null, items]) &&
        group.signature === items.map(q => q.id).join('|'));
      if (prior && Array.isArray(group.states) && typeof group.runId === 'string' && group.runId &&
          Number.isInteger(group.index) && group.index >= 0 && group.index <= prior.length) {
        const states = questions.map(q => {
          const i = prior.findIndex(old => serialize(old) === serialize(q));
          const state = group.states[i];
          return i >= 0 && isRecord(state) && state.questionId === q.id && state.runId === group.runId ? state : null;
        });
        const unfinished = states.findIndex(state => !state?.checked || !state.correct);
        // A checked final answer still needs the learner's Finish action.
        const index = unfinished < 0 ? (group.index === prior.length ? questions.length : questions.length - 1) : unfinished;
        group = { ...group, index, states, statisticsIncomplete: states.some(state => state?.attempts > 0), signature: questions.map(q => q.id).join('|'), contentSignature };
        notebook.groups[key] = group;
      }
    }
    const sources=sessionId && legacySessionIds.length ? [...legacySessionIds.map(id=>notebook.groups[element.id+'/'+id]),notebook.groups[element.id]]
      .filter(old=>typeof old?.signature==='string'&&Array.isArray(old.states))
      .map(old=>({...old,ids:old.signature.split('|')})) : [];
    function retainRecoveryDraft(reason){
      notebook.recoveredDrafts=isRecord(notebook.recoveredDrafts)?notebook.recoveredDrafts:{};
      notebook.recoveredDrafts[key]={reason,draft:JSON.parse(JSON.stringify(group))};
    }
    if(isRecord(group)&&group.draftVersion!==undefined&&group.draftVersion!==DRAFT_VERSION){
      retainRecoveryDraft('unsupported-draft-version');
      group=null;
    }
    if(isRecord(group)&&group.contentSignature!==undefined&&group.contentSignature!==contentSignature){
      retainRecoveryDraft('changed-question-content');
      group=null;
    }
    if (!group || group.signature !== questions.map(q => q.id).join('|') || !Number.isInteger(group.index) || group.index < 0 || group.index > questions.length || !Array.isArray(group.states)) {
      group = { index: 0, states: [], signature: questions.map(q => q.id).join('|'), roundPolicy: sources.length ? null : roundPolicy };
      if(sessionId && !notebook.groups[key]){
        group.states=questions.map(q=>{
          const old=sources.find(source=>source.ids.includes(q.id));
          // A restarted legacy round owns its blank slots; historical answers must not complete it again.
          return old ? old.states[old.ids.indexOf(q.id)]||null : null;
        });
        const active=sources.find(old=>Number.isInteger(old.index)&&old.ids[old.index]);
        const current=questions.findIndex(q=>q.id===active?.ids[active.index]);
        const unfinished=group.states.findIndex(state=>!state?.checked||!state.correct);
        group.index=current>=0&&unfinished>=0?Math.min(current,unfinished):current>=0?current:unfinished>=0?unfinished:questions.length;
      }
      notebook.groups[key] = group;
    }
    if(group.draftVersion!==DRAFT_VERSION){
      if(existing===group&&legacySessionIds.length){
        const active=sources.find(old=>Number.isInteger(old.index)&&old.index>=0&&old.ids[old.index]);
        const activeEnd=active?questions.reduce((last,q,i)=>active.ids.includes(q.id)?i:last,-1):-1;
        // Old all-word drafts did not record answer ownership. A still-open
        // earlier legacy round proves that later imported rounds are ambiguous.
        const later=activeEnd>=0&&activeEnd<questions.length-1?activeEnd+1:-1;
        const fromHistory=group.states.findIndex(state=>isRecord(state)&&('target' in state||'prompt' in state));
        const cut=[later,fromHistory].filter(index=>index>=0&&group.states.slice(index).some(Boolean)).sort((a,b)=>a-b)[0];
        if(cut!==undefined){
          retainRecoveryDraft('legacy-answers-outside-current-run');
          group.index=Math.min(group.index,cut);
          group.states=group.states.slice(0,cut);
          group.paused=false;
        }
      }
      group.draftVersion=DRAFT_VERSION;
      group.runId=newRunId();
      group.states=group.states.map((state,i)=>isRecord(state)?{...state,runId:group.runId,questionId:questions[i]?.id}:null);
    }
    if(typeof group.runId!=='string'||!group.runId){
      group.runId=newRunId();group.index=0;group.states=[];group.paused=false;group.roundPolicy=roundPolicy;
    }
    function emptyState(q){
      return {selection:null,attempts:0,hintUsed:false,checked:false,runId:group.runId,questionId:q.id};
    }
    function usableState(state,q,runId=group.runId){
      if(!isRecord(state)||state.runId!==runId||state.questionId!==q.id||
        !Number.isInteger(state.attempts)||state.attempts<0||typeof state.checked!=='boolean')return false;
      if(inputViews?.supports(q)){
        if(!inputViews.valid(q,state))return false;
      }else if(q.type==='order'){
        const tokens=state.tokens||[];
        if(!Array.isArray(tokens)||new Set(tokens).size!==tokens.length||
          !tokens.every(i=>Number.isInteger(i)&&i>=0&&i<q.tokens.length)||
          state.selection!==(tokens.map(i=>q.tokens[i]).join(' ')||null))return false;
      }else if(state.selection!==null&&!q.options.includes(state.selection))return false;
      return !state.checked||(state.selection!==null&&state.attempts>0&&typeof state.firstCorrect==='boolean'&&
        typeof state.correct==='boolean'&&state.correct===(state.selection===q.answer));
    }
    function passed(state,q,runId=group.runId){return usableState(state,q,runId)&&state.checked&&state.correct;}
    function normalizeDraft(){
      // Resume old manual and between-round pauses at the validated question.
      // Selection and checked state still pass the same ownership checks.
      group.paused=false;
      for(let i=0;i<Math.min(group.states.length,group.index+1,questions.length);i++){
        if(!usableState(group.states[i],questions[i]))group.states[i]=emptyState(questions[i]);
      }
      const gap=questions.findIndex((q,i)=>i<group.index&&!passed(group.states[i],q));
      if(gap>=0){group.index=gap;group.paused=false;}
      // Future answers never belong to a sequential run. A historical score
      // cannot fill a gap or unlock the completion screen.
      group.states.length=Math.min(group.states.length,group.index+1,questions.length);
    }
    normalizeDraft();
    // Merely opening an older page or choosing without submitting is not an
    // older scored round. Its first real attempt may use today's star policy.
    if (roundPolicy && !group.priorAttemptedCount && [...group.states, ...Object.values(group.carriedStates || {})]
      .every(state => !state || state.attempts === 0)) group.roundPolicy = roundPolicy;
    // Older drafts still pass the ownership/answer validation above; from this
    // revision onward a changed prompt cannot silently re-award completion.
    group.contentSignature=contentSignature;
    save();
    // The browsing cursor is deliberately outside the persisted draft. Moving
    // group.index backwards would truncate real answers in normalizeDraft().
    let reviewIndex = null, cachedResult = null;
    const notifyNavigation = () => root.dispatchEvent(new Event('lesson-practice:navigation'));
    function review(index) {
      if (!allowReview || !Number.isInteger(index) || index < 0 || index >= group.index || !passed(group.states[index], questions[index])) return false;
      const finish = element.querySelector('.practice-finish');
      if (finish?.inert || finish?.dataset.resultMotion === 'pending') return false;
      if (finish) cachedResult = { nodes: [...element.childNodes], className: element.className, kind: element.dataset.kind, sceneBeat: element.dataset.sceneBeat };
      reviewIndex = index; render(); revealQuestion(element, sceneView?.heading()); return true;
    }
    function returnCurrent() {
      if (reviewIndex === null) return;
      reviewIndex = null; render();
      const heading = group.index === questions.length ? element.querySelector('.completion-title') || element.querySelector('.practice-finish') : sceneView?.heading();
      revealQuestion(element, heading);
    }
    function button(label, action, className = 'btn btn-green') {
      const item = document.createElement('button');
      item.type = 'button'; item.className = className; item.textContent = label;
      item.addEventListener('click', action);
      return item;
    }
    function restart() {
      reviewIndex = null; cachedResult = null;
      group.index = 0; group.states = []; delete group.carriedStates;
      delete group.statisticsIncomplete;
      delete group.priorCorrectedCount;
      delete group.priorAttemptedCount;
      group.runId = newRunId(); group.roundPolicy = roundPolicy;
      save(); render(); revealQuestion(element, sceneView?.heading());
    }
    function render(userCompleted = false) {
      const readOnly = reviewIndex !== null, displayIndex = readOnly ? reviewIndex : group.index;
      element.toggleAttribute('data-practice-review', readOnly);
      element.replaceChildren();
      element.classList.add('practice-runner');
      element.classList.toggle('role-runner', Boolean(sceneView));
      if(!readOnly && group.index<questions.length)onProgress();
      if (!readOnly && group.index === questions.length) {
        if (cachedResult) {
          element.className = cachedResult.className;
          for (const name of ['kind','sceneBeat']) { if (cachedResult[name] === undefined) delete element.dataset[name]; else element.dataset[name] = cachedResult[name]; }
          element.append(...cachedResult.nodes); onResumeResult(); notifyNavigation(); return;
        }
        if(!questions.every((q,i)=>passed(group.states[i],q))){normalizeDraft();save();render();return;}
        const summary = document.createElement('p');
        summary.textContent = sceneView ? '破案完成！' : optionImages ? '寻宝完成！' : chunkSize ? '挑战完成！' : '这一组完成了！';
        sceneView?.finish();
        const finish=document.createElement('div');finish.className='practice-finish';
        const again=button('再练一轮', restart,'btn btn-mini btn-yellow');
        const stamp=root.CanranCore.lesson49Icons.create(sceneView?'people':'check');stamp.classList.add('finish-icon');
        finish.append(stamp,summary,renderStatistics({ states: group.states, incomplete: group.statisticsIncomplete || group.runId.startsWith('merged:') }));
        if(completionDetails)finish.append(completionDetails);
        const finishActions=document.createElement('div');finishActions.className='practice-finish-actions';
        finishActions.setAttribute('role','group');finishActions.setAttribute('aria-label','完成后的操作');
        finishActions.append(again);finish.append(finishActions);
        element.append(finish);
        onComplete(group.states, { runId: group.runId, roundPolicy: group.roundPolicy, index: group.index, contentSignature, userCompleted,
          ...(group.priorCorrectedCount ? {priorCorrectedCount: group.priorCorrectedCount} : {}) }); notifyNavigation(); return;
      }
      const q = questions[displayIndex];
      const activeScene = sceneView && (!sceneView.supports || sceneView.supports(q)) ? sceneView : null;
      element.classList.toggle('role-runner', Boolean(activeScene));
      if(sceneView?.supports){element.classList.remove('handbag-runner');delete element.dataset.sceneBeat;}
      const input = inputViews?.supports(q) ? inputViews : null;
      let inputController;
      element.dataset.kind = q.type === 'order' ? 'order' : q.delivery ? 'delivery' : q.audioText ? 'listening' : q.presentation || presentation;
      const images = q.optionImages || optionImages || (q.audioText ? wordImages : null);
      const copyOptions = context.copy?.questions?.[q.id] || {};
      const hintsEnabled = allowHints && copyOptions.hint !== false && !q.audioText && typeof q.hint === 'string' && q.hint.trim().length > 0;
      const content = document.createElement('div'); content.className = 'practice-content';
      const actions = document.createElement('div'); actions.className = 'practice-actions';
      if (!readOnly) {
        const carried = group.carriedStates?.[group.index];
        if (!group.states[group.index] && usableState(carried, q)) group.states[group.index] = carried;
        if (group.carriedStates) delete group.carriedStates[group.index];
      }
      const previous = group.states[displayIndex];
      // Input adapters may normalize their local fields on mount. A deep copy
      // keeps even those presentation writes away from the submitted answers.
      const state = readOnly ? JSON.parse(JSON.stringify(previous)) : usableState(previous,q) ? previous : emptyState(q);
      if (!readOnly) group.states[group.index] = state;
      const solvedQuestions = () => questions.map((question, index) => passed(group.states[index], question));
      const progress = progressLabel(readOnly ? `回看 ${displayIndex + 1} / ${questions.length}` : `第 ${group.index + 1} / ${questions.length} 题`, solvedQuestions(), displayIndex);
      const copy = questionCopy(q, presentation);
      const prompt = document.createElement('h3'); prompt.textContent = copy.title; prompt.tabIndex = -1;
      if(element.dataset.kind === 'reply') {
        prompt.replaceChildren();
        q.prompt.split('\n').forEach((line,index) => {
          const row=document.createElement('span');row.className='relay-line';
          row.append(root.CanranCore.lesson49Icons.create(index===0?'lily':'tom'),document.createTextNode(line));
          if(index)prompt.append(document.createTextNode('\n'));
          prompt.append(row);
        });
      }
      const options = document.createElement('div'); options.className = 'practice-options'+(q.delivery?' delivery-options':'');
      if(q.type==='order'){options.classList.add('sentence-options');options.classList.toggle('sentence-long',q.tokens.length>3);}
      if (activeScene) { options.setAttribute('role','group'); options.setAttribute('aria-label','选择回应'); }
      const deliverySlots=new Map();
      const deliverySource=document.createElement('div');deliverySource.className='delivery-source';
      const parcel=document.createElement(q.image?'img':'span');parcel.className='delivery-parcel';
      const deliverySuccess=document.createElement('p');deliverySuccess.className='delivery-success';
      deliverySuccess.hidden=true;
      if(q.image)parcel.src=q.image;else{parcel.append(root.CanranCore.lesson49Icons.create('steak'));parcel.setAttribute('role','img');}
      if(q.delivery){const counter=document.createElement('span');counter.append(root.CanranCore.lesson49Icons.create('butcher'),'柜台');deliverySource.append(counter,parcel);}
      const feedback = document.createElement('div'); feedback.className = 'fb'; feedback.setAttribute('role', 'status'); feedback.setAttribute('aria-live','polite'); feedback.setAttribute('aria-atomic','true');
      const reminder = document.createElement('span');
      reminder.className = 'practice-star-reminder';
      reminder.setAttribute('aria-live','polite');
      const hintCopy = document.createElement('p'); hintCopy.className = 'practice-hint'; hintCopy.hidden = !state.hintUsed; hintCopy.textContent = q.hint || '';
      hintCopy.id=element.id+'-hint';
      const hint = button('给点线索', () => { if(readOnly||state.checked)return; state.hintUsed = true; hintCopy.hidden = false; hint.setAttribute('aria-expanded','true'); save(); }, 'btn btn-mini btn-yellow');
      hint.setAttribute('aria-controls',hintCopy.id);hint.setAttribute('aria-expanded',String(!hintCopy.hidden));
      hint.classList.add('practice-hint-button');hint.setAttribute('aria-label','给点线索');hint.title='给点线索';
      hint.replaceChildren(root.CanranCore.lesson49Icons.create('hint'));
      let audioReady = !q.audioText || state.checked;
      let audioGeneration = 0;
      function canCheck(){
        return !readOnly&&!state.checked&&audioReady&&state.selection!==null&&(q.type!=='order'||state.tokens?.length===q.tokens.length);
      }
      const audioNote = document.createElement('p'); audioNote.className = 'practice-audio-status';
      audioNote.setAttribute('aria-live','polite');
      const replay = button('', () => {
        const token = ++audioGeneration;
        audioReady = false; check.disabled = true; audioNote.textContent = '';
        replay.setAttribute('aria-label','再听一遍');replay.setAttribute('aria-busy','true');
        playAudio(q.audioText, result => {
          if(token !== audioGeneration)return;
          audioReady = result.reason === 'ended';
          replay.setAttribute('aria-busy','false');
          audioNote.textContent = audioReady ? '' : '播放未完成，请重听。';
          check.disabled = !canCheck();
        });
      }, 'btn btn-yellow practice-audio-button');
      replay.setAttribute('aria-label','听一遍');
      replay.append(root.CanranCore.lesson49Icons.create('audio'));
      const modelCopy=document.createElement('p');modelCopy.textContent=q.model||'';modelCopy.hidden=!state.revealed;
      const model=button('看原句',()=>{if(readOnly)return;state.revealed=true;state.hintUsed=true;modelCopy.hidden=false;save();},'btn btn-mini btn-yellow');model.hidden=!q.model;model.disabled=readOnly;
      const check = button('检查答案', submit);
      const retry = button('再试一次', () => { if(readOnly)return; if(!input){state.selection = null; state.tokens = [];} state.checked = false; save(); render(); });
      const questionIndex = group.index;
      const next = button(group.index===questions.length-1?finalLabel:'下一题', () => {
        if(readOnly||group.index!==questionIndex||!passed(state,q))return;
        group.states.length=group.index+1;
        group.index++;
        save(); render(true);
        if(group.index===questions.length)root.CanranCore.lesson49Feedback.play('complete');
        revealQuestion(element,sceneView?.heading());
      });
      const answerLine = document.createElement('div'); answerLine.className = 'word-answer'; answerLine.setAttribute('role','group'); answerLine.setAttribute('aria-label','已选词块');
      const bank = document.createElement('div'); bank.className = 'wordbank'; bank.setAttribute('role','group'); bank.setAttribute('aria-label','待选词块');
      function wordToken(tokenIndex, placed=false){
        const text=q.tokens[tokenIndex];
        const token=button('',()=>{
          if(readOnly||state.checked)return;
          if(placed)state.tokens=state.tokens.filter(index=>index!==tokenIndex);
          else if(!state.tokens.includes(tokenIndex))state.tokens.push(tokenIndex);
          updateTokens();save();
          (placed?bank:answerLine).querySelector(`[data-token="${tokenIndex}"]`)?.focus({preventScroll:true});
        },'opt-btn word-token');
        token.dataset.token=tokenIndex;token.setAttribute('aria-label',placed?'撤回 '+text:text);
        const label=document.createElement('span');label.lang='en';label.textContent=text;
        const mark=document.createElement('span');mark.className='word-token-mark';mark.setAttribute('aria-hidden','true');mark.textContent=placed?'×':'+';
        token.append(label,mark);return token;
      }
      function updateTokens() {
        answerLine.replaceChildren();
        state.tokens.forEach(tokenIndex => answerLine.append(wordToken(tokenIndex,true)));
        state.selection = state.tokens.map(i=>q.tokens[i]).join(' ') || null;
        bank.querySelectorAll('button').forEach(b=>{
          const placed=state.tokens.includes(Number(b.dataset.token));
          b.disabled=state.checked||placed;b.classList.toggle('is-placed',placed);b.setAttribute('aria-pressed',String(placed));
        });
        answerLine.querySelectorAll('button').forEach(b=>{b.disabled=state.checked;});
        check.disabled = !canCheck();
      }
      const values = input ? [] : q.type === 'order' ? q.tokens.map((_,i)=>i) : q.options.slice();
      const orderKey=q.type==='order'?'tokenOrder':'optionOrder',savedOrder=state[orderKey];
      const stableOrder=Array.isArray(savedOrder)&&savedOrder.length===values.length&&new Set(savedOrder).size===values.length&&savedOrder.every(value=>values.includes(value));
      if(stableOrder)values.splice(0,values.length,...savedOrder);
      else{
        if(!readOnly)for(let i=values.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[values[i],values[j]]=[values[j],values[i]];}
        if(!input){state[orderKey]=values.slice();if(!readOnly)save();}
      }
      if(input){
        const displayedQuestion = copyOptions.reference === undefined ? q : {...q, reference:copyOptions.reference};
        inputController=input.mount({element:options,question:displayedQuestion,state,changed:()=>{check.disabled=!canCheck();if(!readOnly)save();}});
      } else if(q.type === 'order') {
        state.tokens = state.tokens || [];
        values.forEach(tokenIndex=>bank.append(wordToken(tokenIndex)));
        options.append(answerLine,bank);updateTokens();
      } else values.forEach(value => {
        const option = button(value, () => {
          if(readOnly||state.checked)return;
          state.selection = value;
          options.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === option)));
          check.disabled = !canCheck(); save();
        }, 'opt-btn');
        const imageSource = images?.[value];
        if(imageSource){
          const picture=document.createElement('img');picture.src=imageSource;picture.alt=q.optionImageAlts?.[value] || '';
          if(picture.alt){option.setAttribute('aria-label',value);option.setAttribute('aria-description',picture.alt);}
          const label=document.createElement('span');label.textContent=value;
          option.replaceChildren(picture,label);option.classList.add('picture-option');
        }
        if(element.dataset.kind==='preferences'){
          option.setAttribute('aria-label',value);option.classList.add('preference-option');option.replaceChildren();
          value.split(' · ').forEach((text,index)=>{
            const line=document.createElement('span');line.className='preference-line';
            line.append(root.CanranCore.lesson49Icons.create(index===0?'bird':'husband'),document.createTextNode(text));option.append(line);
          });
        }
        if(q.delivery){
          option.setAttribute('aria-label',value);
          const actor=document.createElement('span');actor.className='delivery-person';actor.append(root.CanranCore.lesson49Icons.create(value==='Lily'?'lily':'tom'));actor.setAttribute('aria-hidden','true');
          const name=document.createElement('span');name.textContent=value;
          const slot=document.createElement('span');slot.className='delivery-slot';deliverySlots.set(value,slot);
          option.replaceChildren(actor,name,slot);
        }
        option.setAttribute('aria-pressed', String(state.selection === value)); option.disabled = state.checked; options.append(option);
      });
      const morphScene=document.createElement('div');morphScene.className='morph-scene';morphScene.hidden=true;
      morphScene.setAttribute('role','group');morphScene.setAttribute('aria-label','句型变换');
      const morph=button('播放变身魔法',()=>{
        morphScene.hidden=false;morphScene.replaceChildren();
        const before=document.createElement('span');before.className='morph-sentence';before.textContent=q.morph.from;
        const arrow=document.createElement('span');arrow.className='morph-arrow';arrow.textContent=' → ';arrow.setAttribute('aria-hidden','true');
        const after=document.createElement('span');after.className='morph-sentence';
        q.morph.to.split(/(\bto\b)/).forEach(part=>{if(part==='to'){const connector=document.createElement('mark');connector.textContent=part;after.append(connector);}else after.append(document.createTextNode(part));});
        morphScene.append(before,arrow,after);morphScene.classList.remove('show');void morphScene.offsetWidth;morphScene.classList.add('show');
      },'btn btn-yellow');
      function showFeedback() {
        inputController?.update();
        updateProgress(progress, solvedQuestions(), passed(state,q) ? -1 : displayIndex);
        activeScene?.answer(state.checked && state.correct ? state.selection : null);
        if(q.delivery){
          const delivered=state.checked&&state.correct;
          (delivered?deliverySlots.get(q.delivery):deliverySource).append(parcel);
          const label=delivered?'已送给 '+q.delivery+' 的肉品':'等待交接的肉品';
          if(q.image)parcel.alt=label;else parcel.setAttribute('aria-label',label);
          parcel.classList.toggle('arrived',Boolean(delivered));
          deliverySuccess.hidden=!delivered || !q.successText;
          deliverySuccess.textContent=delivered ? q.successText || '' : '';
        }
        check.disabled = !canCheck();
        check.hidden = readOnly || state.checked; retry.hidden = readOnly || !state.checked || state.correct; next.hidden = readOnly || !state.checked || !state.correct;
        model.hidden=!q.model;model.classList.toggle('is-idle',state.checked);
        hint.disabled=state.checked;hintCopy.hidden=state.checked||!state.hintUsed;
        hint.setAttribute('aria-expanded',String(!hintCopy.hidden));
        morph.hidden = !q.morph || !state.checked || !state.correct;
        const completionRound = completionPolicy && group.roundPolicy === completionPolicy;
        const firstMiss = !readOnly && state.checked && !state.correct && state.attempts === 1 &&
          !group.states.slice(0,displayIndex).some(prior => prior?.firstCorrect === false);
        const showStarReminder = completionRound && firstMiss && zone &&
          !root.CanranCore.learningProgress?.().some(item => item.id === zone.id && item.earned);
        const corrected = completionRound && !readOnly && state.checked && state.correct && state.firstCorrect === false;
        reminder.textContent = showStarReminder ? '订正也能得星。' : corrected ? '已订正。' : '';
        let intro = context.copy?.roundIntro || '';
        if (zone && !completionRound) {
          intro = group.roundPolicy === context.reward.edition
            ? '这轮按原规则，全组一次答对得一颗星。' : '这是旧练习。新一轮全组答对即可得星。';
        }
        feedback.textContent = readOnly ? (state.firstCorrect ? context.copy?.reviewCorrect || '首答正确 · 只读回看' : context.copy?.reviewCorrected || '订正后答对 · 只读回看')
          : state.checked ? (state.correct ? '答对了！' : context.copy?.incorrectFeedback || (context.copy?.compact ? '再看看。' : '再看看，试一次。'))
          : displayIndex===0&&state.attempts===0 ? intro : '';
        // Feedback never supplies the answer, including after repeated errors
        // or a restored draft. Only the child can solve the current question.
        feedback.className = 'fb ' + (state.checked ? (state.correct ? 'good' : 'bad') : '');
      }
      function submit() {
        if (!canCheck()) return;
        state.correct = state.selection === q.answer;
        if (!state.attempts) state.firstCorrect = state.correct;
        state.attempts++; state.checked = true;
        notebook.records[q.id] = { ...state, target: q.target, prompt: q.prompt };
        options.querySelectorAll('button').forEach(b => { b.disabled = true; });
        showFeedback(); save();
        root.CanranCore.lesson49Feedback.play(state.correct ? 'correct' : 'incorrect');
        onAnswer(q, state);
      }
      content.append(progress,prompt);
      if(copy.material){
        const context=document.createElement('div');context.className='practice-context';context.setAttribute('role','region');context.setAttribute('aria-label','题目材料');
        copy.material.split('\n').forEach(line=>{const paragraph=document.createElement('p');paragraph.textContent=line;if(!/[\u3400-\u9fff]/u.test(line))paragraph.lang='en';context.append(paragraph);});
        content.append(context);
      }
      if(q.reading){
        const material=document.createElement('div');material.className='task-reading';material.setAttribute('role','region');material.setAttribute('aria-label',q.readingLabel||'阅读材料');
        if(Array.isArray(q.reading)) {
          const appendLines = (host, indexes) => indexes.forEach(i => {
            const [who, text] = q.reading[i], row = document.createElement('p'); row.className='task-reading-turn turn-'+(i%2);
            const speaker=document.createElement('small'); speaker.textContent=who;
            const words=document.createElement('span');words.lang='en';words.textContent=text;row.append(speaker,words);host.append(row);
          });
          if(copyOptions.readingExcerpt) {
            const excerpt=document.createElement('div'), full=document.createElement('details'), label=document.createElement('summary');
            full.className='reading-full';label.textContent='完整故事';full.append(label);
            appendLines(excerpt,copyOptions.readingExcerpt);appendLines(full,q.reading.map((_,i)=>i));
            full.addEventListener('toggle',()=>{excerpt.hidden=full.open;});material.append(excerpt,full);
          } else appendLines(material,q.reading.map((_,i)=>i));
        }
        else{const passage=document.createElement('p');passage.lang=q.readingLanguage||'en';passage.textContent=q.reading;material.append(passage);}
        content.append(material);
      }
      if(q.lesson){const example=document.createElement('details');example.className='practice-example';const title=document.createElement('summary');title.textContent='看例子';const copy=document.createElement('p');copy.textContent=q.lesson;example.append(title,copy);content.append(example);}
      const helpers=document.createElement('div');helpers.className='practice-helpers';
      if(q.model)helpers.append(model);
      if(q.audioText){
        const audioControls=document.createElement('div');audioControls.className='practice-audio-controls';
        audioControls.append(replay);
        if(helpers.childElementCount)audioControls.append(helpers);
        audioControls.append(audioNote);content.append(audioControls);
      }else{
        if(helpers.childElementCount)content.append(helpers);
        if(q.audioText)content.append(audioNote);
      }
      if(q.model)content.append(modelCopy);
      if(q.delivery)content.append(deliverySource);
      else if(q.image){const picture=document.createElement('img');picture.className='practice-scene';picture.src=q.image;picture.alt=q.imageAlt;content.append(picture);}
      content.append(options);
      if(q.delivery)content.append(deliverySuccess);
      if(q.morph){morph.classList.add('practice-morph');content.append(morph,morphScene);}
      const note=document.createElement('div');note.className='practice-answer-note';
      note.setAttribute('role','region');note.setAttribute('aria-label','答题反馈');note.tabIndex=0;
      note.append(feedback,reminder);
      if(hintsEnabled)note.append(hintCopy);
      const row=document.createElement('div');row.className='practice-submit-row';row.setAttribute('role','group');row.setAttribute('aria-label','作答操作');
      if(allowReview){
        const previousButton=button('上一题',()=>review(displayIndex-1),'btn btn-yellow practice-previous');
        previousButton.disabled=displayIndex===0;previousButton.setAttribute('data-practice-review-navigation','');row.append(previousButton);
        if(readOnly){
          const forward=button(displayIndex===questions.length-1?'查看本轮结果':'下一题',()=>displayIndex+1<group.index?review(displayIndex+1):returnCurrent());
          forward.setAttribute('data-practice-review-navigation','');row.append(forward);
        }
      }
      if(hintsEnabled)row.append(hint);else row.classList.add('without-hint');
      row.append(check,retry,next);actions.append(note,row);
      element.append(content,actions);
      if (activeScene) {
        progress.classList.add('role-progress'); prompt.remove();
        sceneView.present({...q,prompt:copy.title}, progress);
      }
      showFeedback();
      notifyNavigation();
    }
    render();
    const controller = {
      restart, review, returnCurrent,
      progress: () => ({
        completed: group.index === questions.length && questions.every((q,i) => passed(group.states[i],q)),
        started: group.index > 0 || group.states.some(state => state && (state.attempts > 0 || state.selection !== null)),
        reviewEnabled: allowReview, reviewing: reviewIndex !== null, index: group.index, total: questions.length
      })
    };
    /* @bench:practice */
    controllers.set(element,controller); return controller;
  }
  function initializeNotebook() {
    const status = document.getElementById('learningSaveStatus');
    if (status) status.textContent = loadMessage;
    document.getElementById('learningSaveRetry')?.addEventListener('click', save);
    renderRecord();
    refreshSaveStatus();
  }
  root.CanranCore = root.CanranCore || {};
  root.CanranCore.lesson49Practice = { mount, activity, record, initializeNotebook, revealQuestion, progressLabel, sameContentSignature, completedActivity, renderStatistics, controllerFor: element => controllers.get(element) };
})(globalThis);
