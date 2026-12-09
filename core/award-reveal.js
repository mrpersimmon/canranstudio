(function (root) {
  'use strict';
  const core = root.CanranCore;
  const UPGRADE = '旧轮记录已保留。新一轮全部答对得一颗星，订正也算。';
  const PENDING = '已在本机获得 · 待同步';
  const earnedImage = '/assets/awards/star-earned.webp';
  const landingDuration = 540;
  // A foreground round owns its reveal and result handoff. This is transient
  // presentation state only; learning evidence and award dates stay in the ledger.
  const completions = new WeakMap();
  const node = (tag, className, text = '') => {
    const el = document.createElement(tag); el.className = className; el.textContent = text; return el;
  };
  const decorative = className => { const el = node('span', className); el.setAttribute('aria-hidden', 'true'); return el; };

  function create({ unit }) {
    const dialog = node('dialog', 'award-reveal'); dialog.tabIndex = -1;
    dialog.setAttribute('aria-label', '纪念卡结算');
    const stage = node('div', 'award-reveal-stage'), panel = node('div', 'award-reveal-panel');
    const view = core.storyCertificate.card({ unit, label: unit.reward.title + '纪念卡' });
    const wrap = node('div', 'award-reveal-card'); wrap.append(view.frame);
    const slots = view.starImages.map((image, i) => {
      const slot = decorative('award-star'); slot.style.setProperty('--star-order', i);
      image.replaceWith(slot); slot.append(image, decorative('star-glint')); return slot;
    });
    view.element.append(decorative('gold-light-ring'));
    const source = decorative('star-source'); source.hidden = true; wrap.append(source);
    const reminder = node('p', 'award-upgrade-reminder'); reminder.id = 'awardUpgradeReminder';
    reminder.textContent = UPGRADE;
    const confirmation = node('p', 'award-confirmation'); confirmation.setAttribute('role', 'status');
    panel.append(wrap, confirmation); stage.append(panel); dialog.append(stage); document.body.append(dialog);
    let generation = 0, loading = false, queue = [], current = null, focusTarget, latestState;
    const seen = new Set(), rounds = new Map();
    const resultDetails = new WeakMap();
    // Keep the actual animation image ready, not just another image with the
    // same URL. A fresh unready <img> would reopen the course's page guard.
    const flightImage = new Image(); flightImage.src = earnedImage; flightImage.alt = '';
    // These assets are also part of the course's required cache package. Raw
    // internal previews still wait for decoding instead of showing a half card.
    const ready = Promise.all([
      root.CanranAccessReady || Promise.resolve(null),
      view.ready,
      document.fonts.load('20px "Award Round"'),
      flightImage.decode(),
      ...[view.element.querySelector('.story-award-illustration').src,
        '/assets/awards/star-empty.webp', '/assets/awards/paper.webp'].map(src => {
        const image = new Image(); image.src = src; return image.decode();
      })
    ]).then(async ([access, preparedStars]) => {
      if (!preparedStars) return false;
      await root.CanranAwardCardLayout.prepareFonts(unit.id, access?.student?.name || '');
      view.identity(access && !access.preview ? String(access.student.name || '').trim() : '', access?.preview ? '班级预览' : '登录后显示姓名');
      return true;
    }).catch(() => false); // A visual failure never changes or blocks learning.

    function paint(snapshot) {
      view.update(snapshot);
      slots.forEach((slot, i) => { slot.dataset.earned = String(i < snapshot.stars); });
    }
    function stop() {
      generation++; loading = false; dialog.dataset.motion = 'stopped';
      dialog.getAnimations({ subtree: true }).forEach(animation => animation.cancel());
      dialog.querySelectorAll('.travelling-star,.sparkle,.star-trail,.star-bloom').forEach(el => el.remove());
    }
    function release(round) {
      if (!round?.waiting) return;
      round.waiting = false;
      document.dispatchEvent(new Event('lesson-settlement:change'));
    }
    function dismiss(restore = true) {
      stop();
      if (current) paint(current.state);
      release(current?.round);
      current = null;
      if (dialog.open) dialog.close();
      const actions=focusTarget?.closest('.practice-finish-actions');
      const onward=actions?.querySelector('.station-actions button, .station-actions a, [data-station-next]');
      const target=onward||focusTarget;
      if (restore && target?.isConnected && !target.closest('[inert]')) target.focus({ preventScroll: true });
      focusTarget = null;
      queueMicrotask(showNext);
    }
    function cancel() { rounds.forEach(release); queue = []; dismiss(false); }
    function phase(value) {
      dialog.dataset.phase = value;
      dialog.dataset.dismissible = String(value === 'ready');
      dialog.setAttribute('aria-busy', String(value !== 'ready'));
      dialog.setAttribute('aria-label',value==='ready'?'纪念卡结算；点击任意位置，或按回车、空格、Esc 关闭':'纪念卡结算，请稍候');
      confirmation.textContent = current?.kind === 'rejected' ? current.rejectionMessage
        : value === 'ready' ? (current?.state.pendingZones?.length ? '已保存在本机，星星待同步 · 点击继续' : '点击任意位置继续') : '';
    }
    async function land(item, token) {
      dialog.dataset.kind = item.kind;
      phase('animating');
      paint(item.before);
      try { if(item.kind!=='rejected')await animate(item, token);else paint(item.state); }
      catch { if (token === generation && current === item) paint(item.state); }
      if (token === generation && current === item) phase('ready');
    }
    async function showNext() {
      if (dialog.open || loading || !queue.length || document.hidden || document.documentElement.hasAttribute('data-access-locked') ||
        document.querySelector('dialog[open]')) return;
      loading = true; const token = generation;
      const prepared = await ready;
      if (token !== generation) return;
      loading = false;
      if (!prepared) { queue.forEach(item => release(item.round)); queue = []; return; }
      if (document.hidden || document.documentElement.hasAttribute('data-access-locked') || document.querySelector('dialog[open]')) return;
      current = queue.shift(); if (!current) return;
      focusTarget = current.target || document.activeElement;
      reminder.remove(); dialog.removeAttribute('aria-describedby');
      if (current.kind === 'upgrade') { panel.append(reminder); dialog.setAttribute('aria-describedby', reminder.id); }
      dialog.dataset.kind = current.kind;
      // Ignore premature dismissal instead of replaying that click after the
      // star lands. Programmatic navigation/identity cancellation still works.
      dialog.dataset.motion = 'full';
      phase('animating');
      paint(current.kind === 'upgrade' ? current.state : current.before);
      dialog.showModal(); view.resize(); dialog.focus({ preventScroll: true });
      const item = current;
      try { await panel.animate([{ opacity: 0, transform: 'translateY(10px) scale(.98)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'ease-out' }).finished; }
      catch { /* Cancellation releases the foreground round separately. */ }
      if (token !== generation || current !== item) return;
      item.entered = true;
      void land(item, token);
    }
    function enqueue(item) {
      if (seen.has(item.key)) return;
      seen.add(item.key); queue.push(item); queueMicrotask(showNext);
    }
    function earned({ before, state, zoneIds }) {
      // Only durable local completion emits this event. A later server
      // acknowledgement reconciles the same star without replaying its flight.
      const round = zoneIds.map(id => rounds.get(id)).findLast(value => value?.waiting);
      if (!round) return;
      const kind = state.stars === 5 ? 'full' : 'earned';
      // A response can also acknowledge earlier offline rounds. Show those
      // stars statically; only this foreground round gets a new flight.
      const visibleBefore = { ...state, stars: state.stars - 1, firstFullStarAt: before.firstFullStarAt };
      if (round.item) {
        Object.assign(round.item, { kind, before: visibleBefore, state });
        if (current === round.item && current.entered) void land(current, generation);
      } else {
        round.item = { kind, before: visibleBefore, state, round, key: 'earned:' + round.id + ':' + round.runId, target: round.target };
        enqueue(round.item);
      }
    }
    function paintResult(result, state) {
      const detail = resultDetails.get(result);
      if (!detail) return;
      const { id, runId, feedback, fallback } = detail;
      const zone = state.zones[id];
      let message;
      if (state.unsavedZones?.includes(id)) message = '本机尚未保存，请重试保存后再继续。';
      else if (state.rejectionMessages?.[id]) message = state.rejectionMessages[id];
      else if (zone) {
        const status = state.pendingZones.includes(id) ? PENDING
          : zone.runId === runId ? '已获星' : '已保留这颗星';
        message = feedback ? status + ' · ' + feedback : status + '。' + fallback;
      } else message = fallback;
      if (result.textContent !== message) result.textContent = message;
    }
    function complete({ id, states, round, awards, element }) {
      const finish = element.querySelector('.practice-finish');
      const foreground = round.userCompleted ? { id, runId: round.runId, waiting: true, target: element.querySelector('.practice-finish-actions button') } : null;
      release(rounds.get(id));
      if (foreground) { rounds.set(id, foreground); completions.set(finish, foreground); }
      else rounds.delete(id);
      const previous = awards.state();
      const qualifies = awards.record(id, states, round), state = awards.state();
      const previousErrors = round.priorCorrectedCount || 0;
      const perfect = qualifies && !previousErrors && states.every(answer => answer.firstCorrect === true);
      const corrected = states.filter(answer => answer.firstCorrect === false).length;
      const oldCorrected = round.roundPolicy === unit.reward.edition && corrected + previousErrors > 0;
      const upgrade = !core.awardRules.supportsPolicy(unit.reward.edition, round.roundPolicy);
      const fallback = oldCorrected ? '旧轮已订正完成。新一轮里，订正也能得星。'
        : upgrade ? UPGRADE : '已保留作答记录。新一轮完成全部题目即可得星。';
      const feedback = qualifies ? (perfect ? '一次全对' : [
        corrected ? '你订正了 ' + corrected + ' 题' : '',
        previousErrors ? '精简前有 ' + previousErrors + ' 题答错过' : ''
      ].filter(Boolean).join(' · ')) : '';
      const result = node('p', 'completion-award award-round-result');
      result.dataset.zone = id;
      result.dataset.perfect = String(perfect);
      resultDetails.set(result, { id, runId: round.runId, feedback, fallback });
      paintResult(result, state);
      if (upgrade && !state.zones[id] && foreground) enqueue({ kind: 'upgrade', before: state, state, round: foreground,
        key: 'upgrade:' + id + ':' + round.runId, target: element.querySelector('.practice-finish-actions button') });
      // A perfect replay still deserves a card presentation. It reuses the
      // earned snapshot, so neither a new flying star nor a new award is made.
      if (perfect && previous.zones[id] && foreground && root.CanranStudentAccess?.retainedCertificate?.kind !== 'legacy-paper') enqueue({
        kind: 'replay', before: state, state, round: foreground, key: 'replay:' + id + ':' + round.runId,
        target: element.querySelector('.practice-finish-actions button')
      });
      if (foreground && !queue.some(item => item.round === foreground)) release(foreground);
      // The Finish button has been replaced by the completion actions. Restore
      // focus there after a foreground award, never to a detached old button.
      for (const item of queue) if (item.kind !== 'upgrade' && !item.target) item.target = element.querySelector('.practice-finish-actions button');
      // Older course controllers consume the original text and boolean fields.
      return { result, message: result.textContent, perfect };
    }
    async function animate(item, token) {
      if (item.kind === 'upgrade') return;
      const targetStars = item.state.stars;
      for (let index = item.before.stars; index < targetStars && token === generation; index++) {
        source.hidden = false; const origin = source.getBoundingClientRect(); source.hidden = true;
        const target = view.starImages[index], dest = target.getBoundingClientRect();
        const fly = decorative('travelling-star');
        fly.append(flightImage, decorative('star-glint'));
        Object.assign(fly.style, { left: origin.x + 'px', top: origin.y + 'px', width: origin.width + 'px', height: origin.height + 'px' }); dialog.append(fly);
        const dx = dest.x + dest.width / 2 - origin.x - origin.width / 2;
        const dy = dest.y + dest.height / 2 - origin.y - origin.height / 2;
        for (let i = 0; i < 6; i++) {
          const trail = decorative('star-trail');
          Object.assign(trail.style, { left: origin.x + origin.width / 2 - 4 + 'px', top: origin.y + origin.height / 2 - 4 + 'px' }); dialog.append(trail);
          trail.animate([{ opacity: 0, transform: 'translate(0,-10px) scale(.2)' }, { opacity: .8, transform: 'translate(0,-10px)', offset: .25 },
            { opacity: .65, transform: `translate(${dx * .65 + i * 2}px,${dy * .2 - 25 + i * 2}px) scale(.8)`, offset: .6 },
            { opacity: 0, transform: `translate(${dx}px,${dy}px) scale(.1)` }],
          { duration: 1060, delay: i * 42, easing: 'cubic-bezier(.22,.7,.28,1)', fill: 'both' }).finished.then(() => trail.remove(), () => trail.remove());
        }
        await fly.animate([{ opacity: 0, transform: 'translate(0,-15px) scale(.5) rotate(-15deg)' },
          { opacity: 1, transform: 'translate(0,-10px) scale(1.15) rotate(5deg)', offset: .25 },
          { opacity: 1, transform: `translate(${dx * .65}px,${dy * .2 - 25}px) scale(.95) rotate(-7deg)`, offset: .6 },
          { opacity: 1, transform: `translate(${dx}px,${dy}px) scale(${dest.width / origin.width})` }],
        { duration: 1060, easing: 'cubic-bezier(.22,.7,.28,1)', fill: 'forwards' }).finished;
        if (token !== generation) return;
        fly.remove(); paint({ ...item.state, stars: index + 1 });
        const landing = slots[index].animate([{ transform: 'scale(.7)' }, { transform: 'scale(1.3)', offset: .48 }, { transform: 'scale(1)' }], { duration: landingDuration, easing: 'ease-out' });
        const bloom = decorative('star-bloom');
        Object.assign(bloom.style, { left: dest.x + dest.width / 2 - 45 + 'px', top: dest.y + dest.height / 2 - 45 + 'px' }); dialog.append(bloom);
        bloom.animate([{ opacity: 0, transform: 'scale(.25)' }, { opacity: .9, transform: 'scale(.7)', offset: .18 }, { opacity: 0, transform: 'scale(1.35)' }], { duration: 720, easing: 'ease-out' }).finished.then(() => bloom.remove(), () => bloom.remove());
        for (let i = 0; i < 12; i++) {
          const spark = decorative('sparkle'), angle = Math.PI * 2 * i / 12, reach = i % 2 ? 42 : 62;
          Object.assign(spark.style, { left: dest.x + dest.width / 2 - 5 + 'px', top: dest.y + dest.height / 2 - 5 + 'px' }); dialog.append(spark);
          spark.animate([{ opacity: 1, transform: 'scale(.4)' }, { opacity: .8, transform: `translate(${Math.cos(angle) * reach * .5}px,${Math.sin(angle) * reach * .5}px)`, offset: .4 },
            { opacity: 0, transform: `translate(${Math.cos(angle) * reach}px,${Math.sin(angle) * reach}px) scale(.1) rotate(30deg)` }],
          { duration: 760 + i % 3 * 90, easing: 'ease-out' }).finished.then(() => spark.remove(), () => spark.remove());
        }
        // The star is already in its slot. WebKit can stall the decorative
        // bounce after that paint. Give it a second playback interval,
        // then return to the resting pose even if its finish signal is late.
        let landingTimer;
        try {
          await Promise.race([landing.finished, new Promise(resolve => {
            landingTimer = setTimeout(() => { resolve(); landing.cancel(); }, landingDuration * 2);
          })]);
        } finally { clearTimeout(landingTimer); }
      }
      if(token===generation)paint(item.state);
    }
    // Pointer/keyboard input that began during flight must not close the card
    // just because its corresponding click/key-up arrives after landing.
    let earlyPointer = false;
    dialog.addEventListener('pointerdown', () => { earlyPointer = dialog.dataset.dismissible !== 'true'; });
    dialog.addEventListener('click', event => { event.preventDefault(); event.stopPropagation(); if (!earlyPointer && dialog.dataset.dismissible === 'true') dismiss(); earlyPointer = false; });
    dialog.addEventListener('cancel', event => { event.preventDefault(); if (dialog.dataset.dismissible === 'true') dismiss(); });
    dialog.addEventListener('keydown', event => {
      if (['Enter', ' ', 'Escape'].includes(event.key)) { event.preventDefault(); event.stopPropagation(); if (!event.repeat && dialog.dataset.dismissible === 'true') dismiss(); }
    });
    function reconcileResults() {
      if(!latestState)return;
      for(const result of document.querySelectorAll('.award-round-result')) paintResult(result, latestState);
    }
    root.addEventListener('lesson-awards:local-state',event=>{
      if(event.detail?.unitId!==unit.id)return;
      latestState=event.detail.state;
      for(const item of [...queue,...(current?[current]:[])]){
        item.state=latestState;
        const reason=latestState.rejectionMessages?.[item.round?.id];
        if(reason){item.kind='rejected';item.rejectionMessage=reason;item.before=latestState;
          if(item===current){stop();paint(latestState);dialog.dataset.kind='rejected';phase('ready');}
        }else if(item===current&&dialog.dataset.phase==='ready'){paint(latestState);phase('ready');}
      }
      queueMicrotask(reconcileResults);
    });
    root.addEventListener('lesson-practice:navigation',reconcileResults);
    root.addEventListener('lesson-sync:status',reconcileResults);
    document.addEventListener('close', () => queueMicrotask(showNext), true);
    root.addEventListener('lesson49:leave-activity', cancel);
    root.addEventListener('hashchange', cancel);
    root.addEventListener('pagehide', cancel);
    document.addEventListener('visibilitychange', () => { if (document.hidden) cancel(); else void showNext(); });
    return { earned, complete, pendingMessage: () => PENDING, isPresenting: () => dialog.open || loading || queue.length > 0 };
  }
  core.awardReveal = { create, completion: finish => completions.get(finish) };
})(globalThis);
