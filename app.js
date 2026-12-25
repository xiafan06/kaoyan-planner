(() => {
  const STORAGE_KEY = 'kaoyan_planner_state_v1';
  const WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  const MODE_HINTS = {
    standard: '理想状态（5-7h）：按计划推进数一、408、英语一，专注深学。',
    minimum: '保底模式（1-2h）：只突出「保底」核心任务，完成即可保住连续打卡！',
    buffer: '机动顺延日：有安排没法去图书馆？一键把未完成任务顺延到明天，不焦虑。'
  };

  let deferredPrompt = null;
  let state = loadState();
  let currentDate = formatDate(new Date());
  let currentSubjectFilter = 'all';
  let sidebarWidgetMode = 'pie';

  // 专注倒计时状态
  let timerTaskId = null;
  let timerSubject = 'math';
  let timerTaskTitle = '';
  let timerTaskLink = '';
  let timerTotalSec = 0;
  let timerRemainSec = 0;
  let timerEndAt = null;
  let timerAwaitingConfirm = false;
  let timerReminded15 = false;
  let timerInterval = null;
  const TIMER_RADIUS = 76;
  const TIMER_CIRC = 2 * Math.PI * TIMER_RADIUS;

  // 若今天不在初始示例日期里，优先用今天并支持一键模板填充
  if (!state.tasksByDate[currentDate] && state.tasksByDate['2026-12-25']) {
    // 仍以真实今天为准，若今天是2026-12-25会直接命中
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return mergeWithDefaults(parsed);
      }
    } catch (err) {
      console.warn('读取本地数据失败，使用默认计划', err);
    }
    return clone(window.DEFAULT_DATA);
  }

  function mergeWithDefaults(parsed) {
    const base = clone(window.DEFAULT_DATA);
    return {
      examDate: parsed.examDate || base.examDate,
      theme: parsed.theme || base.theme,
      modeByDate: parsed.modeByDate || {},
      roadmap: Array.isArray(parsed.roadmap) ? parsed.roadmap : base.roadmap,
      dailyTemplate: Array.isArray(parsed.dailyTemplate) ? parsed.dailyTemplate : base.dailyTemplate,
      subjectLinks: parsed.subjectLinks && typeof parsed.subjectLinks === 'object' ? parsed.subjectLinks : {},
      tasksByDate: parsed.tasksByDate && typeof parsed.tasksByDate === 'object' ? parsed.tasksByDate : base.tasksByDate
    };
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function formatDate(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function parseDate(str) {
    const [y, m, d] = str.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function shiftDate(str, deltaDays) {
    const d = parseDate(str);
    d.setDate(d.getDate() + deltaDays);
    return formatDate(d);
  }

  function uid() {
    return 't-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
  }

  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function getMode(dateStr) {
    return state.modeByDate[dateStr] || 'standard';
  }

  function getTasks(dateStr) {
    if (!state.tasksByDate[dateStr]) {
      state.tasksByDate[dateStr] = [];
    }
    return state.tasksByDate[dateStr];
  }

  function computeCountdown() {
    const today = parseDate(formatDate(new Date()));
    const exam = parseDate(state.examDate);
    const diff = Math.max(0, Math.ceil((exam - today) / (1000 * 60 * 60 * 24)));
    document.getElementById('countdownText').textContent = `距2028考研初试还有 ${diff} 天`;
  }

  function isDayCompletedForStreak(dateStr) {
    const list = state.tasksByDate[dateStr] || [];
    if (!list.length) return false;
    const mode = getMode(dateStr);
    if (mode === 'minimum') {
      const mins = list.filter((t) => t.minMode);
      return mins.length > 0 && mins.some((t) => t.done);
    }
    return list.some((t) => t.done);
  }

  function computeStreak() {
    let count = 0;
    let cursor = formatDate(new Date());
    if (!isDayCompletedForStreak(cursor)) {
      cursor = shiftDate(cursor, -1);
    }
    while (isDayCompletedForStreak(cursor)) {
      count += 1;
      cursor = shiftDate(cursor, -1);
    }
    return count;
  }

  function applyTheme() {
    const isDark = state.theme === 'dark';
    document.body.classList.toggle('dark', isDark);
    document.getElementById('metaThemeColor').setAttribute('content', isDark ? '#0b1120' : '#2563eb');
  }

  function renderToday() {
    const todayStr = formatDate(new Date());
    const dateObj = parseDate(currentDate);
    const titleEl = document.getElementById('currentDateTitle');
    if (currentDate === todayStr) titleEl.textContent = '今天';
    else if (currentDate === shiftDate(todayStr, -1)) titleEl.textContent = '昨天';
    else if (currentDate === shiftDate(todayStr, 1)) titleEl.textContent = '明天';
    else titleEl.textContent = `${dateObj.getMonth() + 1}月${dateObj.getDate()}日`;

    document.getElementById('currentDateSub').textContent =
      `${dateObj.getFullYear()}年${dateObj.getMonth() + 1}月${dateObj.getDate()}日 ${WEEKDAYS[dateObj.getDay()]}`;

    const mode = getMode(currentDate);
    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === mode);
    });
    document.getElementById('modeHint').textContent = MODE_HINTS[mode];
    document.getElementById('bufferBanner').classList.toggle('hidden', mode !== 'buffer');

    const tasks = getTasks(currentDate);
    const scoped = mode === 'minimum' ? tasks.filter((t) => t.minMode) : tasks;
    const totalCount = scoped.length;
    const doneCount = scoped.filter((t) => t.done).length;
    const totalMin = scoped.reduce((sum, t) => sum + (Number(t.minutes) || 0), 0);
    const doneMin = scoped.filter((t) => t.done).reduce((sum, t) => sum + (Number(t.minutes) || 0), 0);
    const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

    document.getElementById('progressLabel').textContent =
      mode === 'minimum' ? `保底完成 ${doneCount} / ${totalCount} 项` : `已完成 ${doneCount} / ${totalCount} 项`;
    document.getElementById('progressHours').textContent = `${doneMin} / ${totalMin} 分钟`;
    document.getElementById('progressFill').style.width = `${pct}%`;

    const visible = tasks.filter((t) => currentSubjectFilter === 'all' || t.subject === currentSubjectFilter);
    const listEl = document.getElementById('taskList');

    if (!visible.length) {
      listEl.innerHTML = `<div class="empty-state">这一天还没有任务。<br/>点击下方「从模板填充今日」或右下角「+」添加。</div>`;
    } else {
      const sorted = [...visible].sort((a, b) => {
        if (mode === 'minimum' && a.minMode !== b.minMode) return a.minMode ? -1 : 1;
        if (a.done !== b.done) return a.done ? 1 : -1;
        return 0;
      });
      listEl.innerHTML = sorted.map((t) => {
        const meta = window.SUBJECT_META[t.subject] || window.SUBJECT_META.review;
        const dimmed = mode === 'minimum' && !t.minMode;
        const targetLink = (t.link || '').trim() || (state.subjectLinks && state.subjectLinks[t.subject]) || '';
        return `
          <article class="task-card ${t.done ? 'done' : ''} ${dimmed ? 'dimmed' : ''}" data-id="${t.id}">
            <button class="task-check" data-action="toggle" aria-label="切换完成状态">${t.done ? '✓' : ''}</button>
            <div class="task-body">
              <div class="task-title">${escapeHtml(t.title)}</div>
              ${t.note ? `<div class="task-note">${escapeHtml(t.note)}</div>` : ''}
              <div class="task-meta">
                <span class="badge ${meta.badgeClass}">${meta.label}</span>
                ${t.minMode ? '<span class="badge badge-min">保底</span>' : ''}
                <span class="task-time">${Number(t.minutes) || 0} 分钟</span>
              </div>
            </div>
            <div class="task-actions">
              ${!t.done ? `<button class="mini-btn go" data-action="go" data-link="${escapeHtml(targetLink)}" data-subject="${t.subject}">去完成</button>` : ''}
              ${!t.done ? `<button class="mini-btn" data-action="postpone">顺延</button>` : ''}
              <button class="mini-btn danger" data-action="delete">删</button>
            </div>
          </article>
        `;
      }).join('');
    }

    const streak = computeStreak();
    document.getElementById('streakCount').textContent = streak;
    renderTodayPie(scoped);
    renderMonthCalendar();
  }

  function formatDurationShort(min) {
    if (!min || min <= 0) return '0h';
    if (min < 60) return `${min}m`;
    const h = min / 60;
    return Number.isInteger(h) ? `${h}h` : `${h.toFixed(1)}h`;
  }

  function renderMonthCalendar() {
    const grid = document.getElementById('monthCalGrid');
    const title = document.getElementById('monthCalTitle');
    if (!grid || !title) return;

    const d = parseDate(currentDate);
    const year = d.getFullYear();
    const month = d.getMonth();
    const todayStr = formatDate(new Date());
    title.textContent = `${year}年${month + 1}月`;

    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    let html = '';

    for (let i = 0; i < firstWeekday; i++) {
      html += '<div class="cal-day-cell empty"></div>';
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const ds = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const list = state.tasksByDate[ds] || [];
      const totalMin = list.reduce((sum, t) => sum + (Number(t.minutes) || 0), 0);
      const doneMin = list.filter((t) => t.done).reduce((sum, t) => sum + (Number(t.minutes) || 0), 0);
      const pct = totalMin ? Math.min(100, Math.round((doneMin / totalMin) * 100)) : 0;
      const isSelected = ds === currentDate;
      const isToday = ds === todayStr;

      html += `
        <button class="cal-day-cell ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''} ${doneMin > 0 ? 'has-study' : ''}" data-date="${ds}" title="${ds} 已学 ${doneMin} 分钟">
          <span class="cal-ring" style="--pct:${pct}">
            <span class="cal-ring-inner">${day}</span>
          </span>
          <span class="cal-hours">${doneMin > 0 ? formatDurationShort(doneMin) : (totalMin > 0 ? '待' : '')}</span>
        </button>
      `;
    }
    grid.innerHTML = html;
  }

  function renderTodayPie(tasks) {
    const svg = document.getElementById('todayPieSvg');
    const legend = document.getElementById('todayPieLegend');
    if (!svg || !legend) return;

    const total = tasks.length;
    const doneTasks = tasks.filter((t) => t.done);
    const pendingCount = total - doneTasks.length;
    const pct = total ? Math.round((doneTasks.length / total) * 100) : 0;

    const r = 44;
    const c = 2 * Math.PI * r;
    let segments = '';
    const legendRows = [];

    if (total > 0 && doneTasks.length > 0) {
      let offset = 0;
      const doneBySubj = {};
      doneTasks.forEach((t) => {
        doneBySubj[t.subject] = (doneBySubj[t.subject] || 0) + 1;
      });

      Object.entries(window.SUBJECT_META).forEach(([key, meta]) => {
        const count = doneBySubj[key] || 0;
        if (!count) return;
        const dash = (count / total) * c;
        segments += `<circle cx="60" cy="60" r="${r}" fill="none" stroke="${meta.color}" stroke-width="18" stroke-dasharray="${dash.toFixed(2)} ${(c - dash).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 60 60)"></circle>`;
        offset += dash;
        legendRows.push(`
          <div class="pie-legend-row">
            <span class="pie-legend-left"><span class="pie-dot" style="background:${meta.color}"></span>已完成 · ${meta.label}</span>
            <strong>${count}</strong>
          </div>
        `);
      });
    }

    legendRows.push(`
      <div class="pie-legend-row">
        <span class="pie-legend-left"><span class="pie-dot" style="background:var(--surface-muted); border:1px solid var(--border)"></span>待完成</span>
        <strong>${pendingCount}</strong>
      </div>
    `);

    svg.innerHTML = `
      <circle class="pie-track" cx="60" cy="60" r="${r}" fill="none" stroke-width="18"></circle>
      ${segments}
      <text class="pie-center-pct" x="60" y="55">${pct}%</text>
      <text class="pie-center-sub" x="60" y="72">${doneTasks.length}/${total} 项</text>
    `;
    legend.innerHTML = legendRows.join('');
  }

  function renderRoadmap() {
    const el = document.getElementById('roadmapList');
    el.innerHTML = state.roadmap.map((phase) => `
      <article class="phase-card ${phase.current ? 'current' : ''}">
        <div class="phase-head">
          <h3 class="phase-title">${escapeHtml(phase.title)}</h3>
          <span class="phase-period">${escapeHtml(phase.period)}</span>
        </div>
        <ul class="phase-list">
          ${phase.milestones.map((m) => `
            <li>
              <label class="phase-item ${m.done ? 'done' : ''}">
                <input type="checkbox" data-phase="${phase.id}" data-milestone="${m.id}" ${m.done ? 'checked' : ''} />
                <span>${escapeHtml(m.text)}</span>
              </label>
            </li>
          `).join('')}
        </ul>
      </article>
    `).join('');
  }

  function renderStats() {
    const streak = computeStreak();
    let totalDoneTasks = 0;
    let totalDoneMinutes = 0;
    let activeDays = 0;
    const bySubj = { math: 0, cs408: 0, english: 0, politics: 0, review: 0 };

    Object.entries(state.tasksByDate).forEach(([dateStr, list]) => {
      let dayHasDone = false;
      (list || []).forEach((t) => {
        if (t.done) {
          dayHasDone = true;
          totalDoneTasks += 1;
          const m = Number(t.minutes) || 0;
          totalDoneMinutes += m;
          bySubj[t.subject] = (bySubj[t.subject] || 0) + m;
        }
      });
      if (dayHasDone) activeDays += 1;
    });

    document.getElementById('statStreak').textContent = streak;
    document.getElementById('statTotalHours').textContent = (totalDoneMinutes / 60).toFixed(1);
    document.getElementById('statDoneTasks').textContent = totalDoneTasks;
    document.getElementById('statActiveDays').textContent = activeDays;

    // 最近 7 天柱状图
    const weekChart = document.getElementById('weekChart');
    const todayStr = formatDate(new Date());
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const ds = shiftDate(todayStr, -i);
      const list = state.tasksByDate[ds] || [];
      const done = list.filter((t) => t.done).length;
      const pct = list.length ? Math.round((done / list.length) * 100) : 0;
      const dObj = parseDate(ds);
      days.push({ label: i === 0 ? '今天' : WEEKDAYS[dObj.getDay()].slice(1), pct });
    }
    weekChart.innerHTML = days.map((d) => `
      <div class="bar-col">
        <div class="bar-track"><div class="bar-fill" style="height:${d.pct}%"></div></div>
        <div class="bar-label">${d.label}</div>
      </div>
    `).join('');

    // 各科占比
    const subjContainer = document.getElementById('subjectStats');
    const maxMin = Math.max(1, ...Object.values(bySubj));
    subjContainer.innerHTML = Object.entries(window.SUBJECT_META).map(([key, meta]) => {
      const min = bySubj[key] || 0;
      const pct = Math.round((min / maxMin) * 100);
      return `
        <div class="subj-row">
          <div class="subj-meta">
            <span>${meta.label}</span>
            <span>${(min / 60).toFixed(1)} 小时</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%; background:${meta.color}"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function switchTab(tabName) {
    document.querySelectorAll('.nav-item').forEach((b) => b.classList.toggle('active', b.dataset.tab === tabName));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `panel-${tabName}`));
    document.getElementById('addTaskFab').classList.toggle('hidden', tabName !== 'today');
    if (tabName === 'stats') renderStats();
    if (tabName === 'roadmap') renderRoadmap();
    if (tabName === 'today') renderToday();
    if (tabName === 'settings') renderSubjectLinkInputs();
  }

  function renderSubjectLinkInputs() {
    const links = state.subjectLinks || {};
    document.querySelectorAll('[data-subj-link]').forEach((input) => {
      input.value = links[input.dataset.subjLink] || '';
    });
  }

  function openModal() {
    document.getElementById('taskModalBackdrop').classList.remove('hidden');
    document.getElementById('taskTitleInput').focus();
  }

  function closeModal() {
    document.getElementById('taskModalBackdrop').classList.add('hidden');
    document.getElementById('taskForm').reset();
    document.getElementById('taskMinutesInput').value = 45;
  }

  function importJsonPayload(raw) {
    try {
      const data = JSON.parse(raw);
      if (data.tasksByDate && typeof data.tasksByDate === 'object') {
        Object.entries(data.tasksByDate).forEach(([ds, list]) => {
          if (Array.isArray(list)) {
            state.tasksByDate[ds] = list.map((t) => ({
              id: t.id || uid(),
              title: String(t.title || '未命名任务'),
              subject: window.SUBJECT_META[t.subject] ? t.subject : 'review',
              minutes: Number(t.minutes) || 30,
              minMode: Boolean(t.minMode),
              done: Boolean(t.done),
              note: String(t.note || '')
            }));
          }
        });
      }
      if (Array.isArray(data.roadmap)) state.roadmap = data.roadmap;
      if (Array.isArray(data.dailyTemplate)) state.dailyTemplate = data.dailyTemplate;
      if (data.examDate) state.examDate = data.examDate;
      saveState();
      computeCountdown();
      renderToday();
      renderRoadmap();
      renderStats();
      toast('计划导入成功！');
    } catch (e) {
      toast('JSON 格式有误，请检查后重试');
    }
  }

  // 专注倒计时控制
  function formatClock(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function playAlertTone() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      [523.25, 659.25].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.22);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.22 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.22);
        osc.stop(ctx.currentTime + i * 0.22 + 0.36);
      });
    } catch (_) {}
  }

  function sendDeviceAlert(title, body) {
    playAlertTone();
    if (navigator.vibrate) navigator.vibrate([300, 150, 300]);
    toast(body);
    try {
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(title, { body, icon: './icon.svg' });
      }
    } catch (_) {}
  }

  function openExternalLink(rawUrl) {
    if (!rawUrl) return;
    if (/^https?:\/\//i.test(rawUrl)) {
      window.open(rawUrl, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = rawUrl;
    }
  }

  function updateTimerDisplay() {
    document.getElementById('timerClock').textContent = formatClock(timerRemainSec);
    const circle = document.getElementById('timerProgressCircle');
    circle.setAttribute('stroke-dasharray', String(TIMER_CIRC));
    const ratio = timerTotalSec > 0 ? timerRemainSec / timerTotalSec : 0;
    circle.setAttribute('stroke-dashoffset', String(TIMER_CIRC * (1 - ratio)));
    const toggleBtn = document.getElementById('timerToggleBtn');
    const resetBtn = document.getElementById('timerResetBtn');
    const finishBtn = document.getElementById('timerFinishBtn');

    if (timerAwaitingConfirm) {
      toggleBtn.textContent = '确认开始';
      resetBtn.textContent = '取消';
      finishBtn.classList.add('hidden');
    } else {
      toggleBtn.textContent = timerInterval ? '暂停' : (timerRemainSec === 0 ? '已完成' : '继续专注');
      resetBtn.textContent = '重置';
      finishBtn.classList.remove('hidden');
    }
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerEndAt = null;
  }

  function openTimerModal(task, rawLink) {
    stopTimer();
    timerTaskId = task.id;
    timerSubject = task.subject;
    timerTaskTitle = task.title;
    timerTaskLink = (rawLink || '').trim();
    const mins = Math.max(1, Number(task.minutes) || 25);
    timerTotalSec = mins * 60;
    timerRemainSec = timerTotalSec;
    timerAwaitingConfirm = true;
    timerReminded15 = false;

    const meta = window.SUBJECT_META[task.subject] || window.SUBJECT_META.review;
    const badge = document.getElementById('timerSubjectBadge');
    badge.className = `badge ${meta.badgeClass}`;
    badge.textContent = meta.label;
    document.getElementById('timerTaskTitle').textContent = task.title;
    document.getElementById('timerStatus').textContent = timerTaskLink
      ? `确认开始 ${mins} 分钟倒计时并打开绑定链接？`
      : `确认开始 ${mins} 分钟专注倒计时？（剩15分钟提醒）`;
    document.getElementById('timerModalBackdrop').classList.remove('hidden');
    updateTimerDisplay();
  }

  function tickTimer() {
    if (!timerEndAt) return;
    timerRemainSec = Math.max(0, Math.round((timerEndAt - Date.now()) / 1000));
    updateTimerDisplay();

    // 剩余 15 分钟提醒（总时长超过 15 分钟时触发一次）
    if (!timerReminded15 && timerTotalSec > 15 * 60 && timerRemainSec <= 15 * 60 && timerRemainSec > 0) {
      timerReminded15 = true;
      document.getElementById('timerStatus').textContent = '还剩 15 分钟，抓紧收尾！';
      sendDeviceAlert('还剩 15 分钟！', `「${timerTaskTitle}」只剩 15 分钟啦`);
    }

    if (timerRemainSec === 0) {
      stopTimer();
      document.getElementById('timerStatus').textContent = '时间到！太棒了 🎉';
      sendDeviceAlert('专注时间到！', `「${timerTaskTitle}」已完成倒计时，记得打卡`);
    }
  }

  function startTimer() {
    if (timerInterval || timerRemainSec <= 0) return;
    timerAwaitingConfirm = false;
    timerEndAt = Date.now() + timerRemainSec * 1000;
    document.getElementById('timerStatus').textContent =
      timerTotalSec > 15 * 60 ? '专注进行中（剩15分钟提醒）' : '专注进行中…';
    timerInterval = setInterval(tickTimer, 1000);
    updateTimerDisplay();
  }

  function closeTimerModal() {
    stopTimer();
    timerAwaitingConfirm = false;
    document.getElementById('timerModalBackdrop').classList.add('hidden');
  }

  document.getElementById('closeTimerBtn').addEventListener('click', closeTimerModal);
  document.getElementById('timerModalBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'timerModalBackdrop') closeTimerModal();
  });

  document.getElementById('timerToggleBtn').addEventListener('click', () => {
    if (timerAwaitingConfirm) {
      if ('Notification' in window && Notification.permission === 'default') {
        try { Notification.requestPermission().catch(() => {}); } catch (_) {}
      }
      startTimer();
      if (timerTaskLink) openExternalLink(timerTaskLink);
      return;
    }
    if (timerInterval) {
      timerRemainSec = timerEndAt ? Math.max(0, Math.round((timerEndAt - Date.now()) / 1000)) : timerRemainSec;
      stopTimer();
      document.getElementById('timerStatus').textContent = '已暂停';
      updateTimerDisplay();
    } else if (timerRemainSec > 0) {
      startTimer();
    }
  });

  document.getElementById('timerResetBtn').addEventListener('click', () => {
    if (timerAwaitingConfirm) {
      closeTimerModal();
      return;
    }
    stopTimer();
    timerRemainSec = timerTotalSec;
    timerReminded15 = false;
    document.getElementById('timerStatus').textContent = '已重置，点击继续专注';
    updateTimerDisplay();
  });

  document.getElementById('timerFinishBtn').addEventListener('click', () => {
    const list = getTasks(currentDate);
    const task = list.find((t) => t.id === timerTaskId);
    if (task && !task.done) {
      task.done = true;
      saveState();
      renderToday();
      toast('已完成并打卡！');
    }
    closeTimerModal();
  });

  document.getElementById('timerBindLinkBtn').addEventListener('click', () => {
    closeTimerModal();
    switchTab('settings');
    const targetInput = document.querySelector(`[data-subj-link="${timerSubject}"]`);
    if (targetInput) targetInput.focus();
  });

  // 事件绑定
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('prevDayBtn').addEventListener('click', () => {
    currentDate = shiftDate(currentDate, -1);
    renderToday();
  });

  document.getElementById('nextDayBtn').addEventListener('click', () => {
    currentDate = shiftDate(currentDate, 1);
    renderToday();
  });

  document.getElementById('jumpTodayBtn').addEventListener('click', () => {
    currentDate = formatDate(new Date());
    renderToday();
  });

  document.getElementById('generateFromTemplateBtn').addEventListener('click', () => {
    const existing = getTasks(currentDate);
    const items = state.dailyTemplate.map((tpl) => ({
      id: uid(),
      title: tpl.title,
      subject: tpl.subject,
      minutes: tpl.minutes,
      minMode: tpl.minMode,
      done: false,
      note: tpl.note || ''
    }));
    state.tasksByDate[currentDate] = existing.concat(items);
    saveState();
    renderToday();
    toast('已按模板填充今日任务');
  });

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.modeByDate[currentDate] = btn.dataset.mode;
      saveState();
      renderToday();
    });
  });

  document.getElementById('postponeAllBtn').addEventListener('click', () => {
    const list = getTasks(currentDate);
    const unfinished = list.filter((t) => !t.done);
    if (!unfinished.length) {
      toast('今天没有未完成的任务');
      return;
    }
    const nextDate = shiftDate(currentDate, 1);
    state.tasksByDate[currentDate] = list.filter((t) => t.done);
    state.tasksByDate[nextDate] = getTasks(nextDate).concat(unfinished);
    saveState();
    renderToday();
    toast(`已顺延 ${unfinished.length} 项未完成任务到明天`);
  });

  document.getElementById('subjectFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    currentSubjectFilter = btn.dataset.subject;
    document.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c === btn));
    renderToday();
  });

  document.querySelectorAll('.widget-toggle-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      sidebarWidgetMode = btn.dataset.widget;
      document.querySelectorAll('.widget-toggle-btn').forEach((b) => b.classList.toggle('active', b === btn));
      const isPie = sidebarWidgetMode === 'pie';
      document.getElementById('sidebarWidgetTitle').textContent = isPie ? '任务完成分布' : '本月学习日历';
      document.getElementById('widgetPieView').classList.toggle('hidden', !isPie);
      document.getElementById('widgetCalendarView').classList.toggle('hidden', isPie);
      if (!isPie) renderMonthCalendar();
    });
  });

  document.getElementById('monthCalGrid').addEventListener('click', (e) => {
    const cell = e.target.closest('.cal-day-cell[data-date]');
    if (!cell) return;
    currentDate = cell.dataset.date;
    renderToday();
  });

  document.getElementById('taskList').addEventListener('click', (e) => {
    const card = e.target.closest('.task-card');
    if (!card) return;
    const id = card.dataset.id;
    const actionBtn = e.target.closest('[data-action]');
    if (!actionBtn) return;
    const action = actionBtn.dataset.action;
    const list = getTasks(currentDate);
    const idx = list.findIndex((t) => t.id === id);
    if (idx === -1) return;

    if (action === 'toggle') {
      list[idx].done = !list[idx].done;
      saveState();
      renderToday();
    } else if (action === 'go') {
      const task = list[idx];
      const rawUrl = (actionBtn.dataset.link || '').trim();
      const isVocabTask = task.subject === 'english' && /单词|核心词|背词|词汇/.test(task.title);
      if (isVocabTask) {
        if (rawUrl) {
          openExternalLink(rawUrl);
        } else {
          toast('英语背词无需计时，背完直接勾选打卡即可！');
        }
        return;
      }
      openTimerModal(task, rawUrl);
      return;
    } else if (action === 'postpone') {
      const [item] = list.splice(idx, 1);
      const nextDate = shiftDate(currentDate, 1);
      state.tasksByDate[nextDate] = getTasks(nextDate).concat([item]);
      saveState();
      renderToday();
      toast('已顺延到明天');
    } else if (action === 'delete') {
      list.splice(idx, 1);
      saveState();
      renderToday();
      toast('已删除任务');
    }
  });

  document.getElementById('roadmapList').addEventListener('change', (e) => {
    const cb = e.target.closest('input[type="checkbox"]');
    if (!cb) return;
    const phase = state.roadmap.find((p) => p.id === cb.dataset.phase);
    const ms = phase && phase.milestones.find((m) => m.id === cb.dataset.milestone);
    if (ms) {
      ms.done = cb.checked;
      saveState();
      renderRoadmap();
    }
  });

  document.getElementById('addTaskFab').addEventListener('click', openModal);
  document.getElementById('closeModalBtn').addEventListener('click', closeModal);
  document.getElementById('taskModalBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'taskModalBackdrop') closeModal();
  });

  document.getElementById('taskForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('taskTitleInput').value.trim();
    if (!title) return;
    const item = {
      id: uid(),
      title,
      subject: document.getElementById('taskSubjectInput').value,
      minutes: Number(document.getElementById('taskMinutesInput').value) || 30,
      note: document.getElementById('taskNoteInput').value.trim(),
      link: document.getElementById('taskLinkInput').value.trim(),
      minMode: document.getElementById('taskMinModeInput').checked,
      done: false
    };
    getTasks(currentDate).push(item);
    saveState();
    closeModal();
    renderToday();
    toast('已添加新任务');
  });

  document.getElementById('saveSubjectLinksBtn').addEventListener('click', () => {
    state.subjectLinks = state.subjectLinks || {};
    document.querySelectorAll('[data-subj-link]').forEach((input) => {
      state.subjectLinks[input.dataset.subjLink] = input.value.trim();
    });
    saveState();
    renderToday();
    toast('已保存各科跳转绑定');
  });

  document.getElementById('importPasteBtn').addEventListener('click', () => {
    const raw = document.getElementById('jsonImportInput').value.trim();
    if (!raw) {
      toast('请先粘贴 JSON 内容');
      return;
    }
    importJsonPayload(raw);
    document.getElementById('jsonImportInput').value = '';
  });

  document.getElementById('importFileBtn').addEventListener('click', () => {
    document.getElementById('importFileInput').click();
  });

  document.getElementById('importFileInput').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => importJsonPayload(String(reader.result || ''));
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  });

  document.getElementById('exportBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kaoyan-plan-${formatDate(new Date())}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast('已导出备份文件');
  });

  document.getElementById('toggleThemeBtn').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  });

  document.getElementById('resetBtn').addEventListener('click', () => {
    if (!confirm('确定要重置为默认的 2028 考研计划吗？本地未导出的记录会被清空。')) return;
    state = clone(window.DEFAULT_DATA);
    saveState();
    applyTheme();
    computeCountdown();
    renderToday();
    renderRoadmap();
    renderStats();
    toast('已重置为默认计划');
  });

  // PWA 安装提示与 Service Worker 注册
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    document.getElementById('installPwaBtn').classList.remove('hidden');
  });

  document.getElementById('installPwaBtn').addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    document.getElementById('installPwaBtn').classList.add('hidden');
  });

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // 初始化
  applyTheme();
  computeCountdown();
  renderToday();
  renderRoadmap();
})();
