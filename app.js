(function () {
  'use strict';

  const LS_CUSTOM = 'mks_custom_banks_v1';
  const LS_WRONG = 'quiz_wrong_v1';
  const LS_HISTORY = 'quiz_history_v1';
  const LS_FAV = 'quiz_fav_v1';
  const LS_QLOG = 'quiz_qlog_v1';
  const LS_API = 'quiz_api_v1';
  const LS_AI_EXPLAIN = 'quiz_ai_explain_v1';
  const LS_LAST_EXAM = 'quiz_last_exam_v1';
  const LS_SESSION = 'quiz_session_v1';
  const LS_THEME = 'quiz_theme';
  const LS_SHUFFLE = 'quiz_shuffle_v1';
  const LS_INSTANT = 'quiz_instant_v1';
  const LS_AUTONEXT = 'quiz_autonext_v1';
  const LS_FX = 'quiz_fx_v1';
  const ALL_CHAPTER = '全部题型';
  const MARX = '马克思主义基本原理';
  const MKT = '市场营销';
  const ENG = '大学英语（上）';
  const ENG_CHAPTERS = window.ENG_CHAPTERS || ['单词匹配', '常用短语', '汉译英', '英译汉', '完型填空', '选词填空'];
  const SUBJECT_ALIAS = { '马原': MARX };
  const API_PRESETS = {
    doubao: { base: 'https://ark.cn-beijing.volces.com/api/v3', model: 'doubao-seed-2-0-mini-260428', name: '豆包' },
    deepseek: { base: 'https://api.deepseek.com/v1', model: 'deepseek-chat', name: 'DeepSeek' },
    qwen: { base: 'https://dashscope.aliyuncs.com/compatible-mode/v1', model: 'qwen-plus', name: '通义千问' },
    chatgpt: { base: 'https://api.openai.com/v1', model: 'gpt-4o-mini', name: 'ChatGPT' },
    moonshot: { base: 'https://api.moonshot.cn/v1', model: 'moonshot-v1-8k', name: 'Kimi（月之暗面）' },
    glm: { base: 'https://open.bigmodel.cn/api/paas/v4', model: 'glm-4-flash', name: '智谱 GLM' },
    siliconflow: { base: 'https://api.siliconflow.cn/v1', model: 'Qwen/Qwen2.5-7B-Instruct', name: '硅基流动' },
    openrouter: { base: 'https://openrouter.ai/api/v1', model: 'openai/gpt-4o-mini', name: 'OpenRouter' },
    groq: { base: 'https://api.groq.com/openai/v1', model: 'llama-3.3-70b-versatile', name: 'Groq' },
    custom: { base: '', model: '', name: '自定义接口' }
  };
  const API_PROBE_ORDER = ['deepseek', 'qwen', 'doubao', 'moonshot', 'glm', 'siliconflow', 'chatgpt', 'openrouter', 'groq'];
  const APP_VERSION = '1.0.6';
  const UPDATE_URLS = {
    web: 'https://2807241691.github.io/ShuaTiLianXi/',
    win: 'https://github.com/2807241691/ShuaTiLianXi/releases/download/v1.0.6/ShuaTiLianXi-Windows-1.0.6.exe',
    apk: 'https://github.com/2807241691/ShuaTiLianXi/releases/download/v1.0.6/ShuaTiLianXi-Android-1.0.6.apk',
    repo: 'https://github.com/2807241691/ShuaTiLianXi',
    latest: 'https://api.github.com/repos/2807241691/ShuaTiLianXi/releases/latest'
  };
  const LS_AGREEMENT_SEEN = 'quiz_agreement_seen_v1';
  // 与仓库根目录 USER_AGREEMENT.md 内容一致，内嵌以保证离线可用
  const AGREEMENT_TEXT = `适用版本：v1.0.6 及后续版本 ｜ 更新日期：2026-12-29
使用本应用即表示你已阅读并同意本协议；若不同意，请停止使用。

一、服务说明
1. 本应用为个人学习刷题与考试练习辅助工具，提供内置题库、自由练习、模拟考试、错题本、背题、收藏、掌握度报告、CSV 导入导出与可选 AI 解析等功能。
2. 本应用与任何学校、考试机构或命题方无关联，不代表官方立场。
3. 项目源码、版本更新与问题反馈入口：https://github.com/2807241691/ShuaTiLianXi

二、数据与隐私
1. 导入的题库、错题、收藏、练习记录、断点会话、主题、音效、视觉档位与 API Key 等数据，仅保存在使用者本机的 localStorage 中；本应用不搭建账号体系，不向任何服务器上传上述数据。
2. 本应用不提供云端同步或备份。因清理浏览器/应用数据、更换设备、重装系统、卸载应用或系统策略清理导致的数据丢失，请自行承担；重要资料请定期通过「设置 → 添加 / 导入题库 → 导出全部题库」备份。
3. API Key 由使用者自行填写并保存在本机，本应用代码中不含任何硬编码密钥。

三、使用规范
1. 使用者应遵守所在地区的法律法规，仅将本应用用于合法学习目的。
2. 自行导入的题库、图片与文字内容，其合法性、准确性与版权由导入者负责。
3. AI 解析功能需使用者自备第三方接口密钥；调用产生的费用、配额与内容合规由使用者及对应服务商决定。

四、免责声明
1. 工具性质：本应用仅为练习辅助，不保证任何考试成绩，也不构成报考、备考或答题建议。
2. 内容准确性：内置及导入的题目、答案、解析（包括 AI 生成的解析）仅供参考，不保证完全准确或与最新考纲一致；请结合教材自行核对，发现错误可通过项目仓库反馈。
3. 数据保管：本机数据不提供云端备份，丢失风险由使用者自行承担。
4. 第三方服务：AI 解析依赖使用者自行配置的第三方接口，其可用性、费用、响应速度与生成内容由对应服务商提供，本应用不代为承担相关责任。
5. 使用环境：因网络中断、设备或系统环境变化、系统栏/安全区差异、第三方服务变更导致的不可用、中断或显示差异，本应用不承担责任。
6. 责任范围：在适用法律允许的范围内，本应用按「现状」提供，不承担间接、附带或连带损失；本声明不排除法律规定不得免除的责任（如故意或重大过失造成损失等）。

五、协议更新与反馈
1. 本应用版本更新时可能同步更新本协议，更新后的协议会在仓库中公布；继续使用即视为接受更新内容。
2. 使用问题、缺陷反馈与建议请提交至 GitHub 仓库 Issues：https://github.com/2807241691/ShuaTiLianXi/issues`;

  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ico = (name, cls) => '<svg class="ico ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  const favLabel = on => ico(on ? 'star-fill' : 'star', 'sm') + (on ? ' 已收藏' : ' 收藏');
  const canonSubject = s => SUBJECT_ALIAS[String(s || '').trim()] || String(s || '').trim();
  const chapterOf = q => q.chapter || (q.bank === '判断' ? '判断题' : '单选题');

  function loadJson(key, fallback) {
    try { const v = JSON.parse(localStorage.getItem(key) || 'null'); return v == null ? fallback : v; }
    catch (e) { return fallback; }
  }
  function saveJson(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  let CUSTOM = loadJson(LS_CUSTOM, []).map(normalizeQ).filter(Boolean);
  let WRONG = loadJson(LS_WRONG, {});
  let HISTORY = loadJson(LS_HISTORY, []);
  let FAV = loadJson(LS_FAV, {});
  let QLOG = loadJson(LS_QLOG, {});
  let AI_EXPLAIN = loadJson(LS_AI_EXPLAIN, {});
  let API = loadJson(LS_API, { provider: 'doubao', base: '', model: '', key: '' });
  if (!Array.isArray(HISTORY)) HISTORY = [];
  if (!QLOG || typeof QLOG !== 'object' || Array.isArray(QLOG)) QLOG = {};
  if (!AI_EXPLAIN || typeof AI_EXPLAIN !== 'object' || Array.isArray(AI_EXPLAIN)) AI_EXPLAIN = {};
  if (!API || typeof API !== 'object') API = { provider: 'doubao', base: '', model: '', key: '' };

  // 历史版本把该科目简写为「马原」，升级时无损迁移本地错题/收藏/练习记录
  (function migrateLegacySubject() {
    const mapId = id => (typeof id === 'string' && id.indexOf('马原-') === 0)
      ? MARX + '-' + id.slice(3) : id;
    const migrateMap = obj => {
      const out = {}; let dirty = false;
      Object.keys(obj || {}).forEach(k => {
        const nk = mapId(k); if (nk !== k) dirty = true;
        out[nk] = obj[k];
      });
      return dirty ? { obj: out, dirty: true } : { obj, dirty: false };
    };
    let r = migrateMap(WRONG); if (r.dirty) { WRONG = r.obj; saveJson(LS_WRONG, WRONG); }
    r = migrateMap(FAV); if (r.dirty) { FAV = r.obj; saveJson(LS_FAV, FAV); }
    r = migrateMap(QLOG); if (r.dirty) { QLOG = r.obj; saveJson(LS_QLOG, QLOG); }
    r = migrateMap(AI_EXPLAIN); if (r.dirty) { AI_EXPLAIN = r.obj; saveJson(LS_AI_EXPLAIN, AI_EXPLAIN); }
    CUSTOM.forEach(q => {
      const cs = canonSubject(q.subject);
      if (cs !== q.subject) { q.subject = cs; q.id = mapId(q.id); }
    });
    if (HISTORY.some(h => h && canonSubject(h.subject) !== h.subject)) {
      HISTORY.forEach(h => { if (h) h.subject = canonSubject(h.subject); });
      saveJson(LS_HISTORY, HISTORY);
    }
  })();

  function normalizeQ(q) {
    if (!q || typeof q !== 'object') return null;
    const subject = canonSubject(q.subject);
    const stem = String(q.stem || '').trim();
    if (!subject || !stem) return null;
    const bank = q.bank === '判断' ? '判断' : '单选';
    let opts = {};
    if (bank === '判断') {
      opts = q.opts && typeof q.opts === 'object' ? q.opts : { A: '对', B: '错' };
    } else if (q.opts && typeof q.opts === 'object') {
      Object.keys(q.opts).sort().forEach(k => {
        const v = String(q.opts[k] == null ? '' : q.opts[k]).trim();
        if (v) opts[k.toUpperCase()] = v;
      });
    }
    const ans = String(q.ans || '').trim().toUpperCase();
    if (!opts[ans]) return null;
    return {
      id: q.id || `${subject}-${bank}-${q.no || 1}`,
      subject, bank, chapter: String(q.chapter || '').trim(),
      no: Number(q.no) || 1, stem, opts, ans,
      explain: q.explain ? String(q.explain) : ''
    };
  }

  // 统一题库 = 内置 1475 + 英语 195 + 自定义导入
  function allQuestions() { return window.BUILTIN.concat(window.ENG_BANK || [], CUSTOM); }
  function questionById(id) { return allQuestions().find(q => q.id === id); }
  function subjectNames(list) { return Array.from(new Set(list.map(q => q.subject))); }
  function bankNames() { return [MARX, MKT, ENG].concat(subjectNames(CUSTOM).filter(n => n !== MARX && n !== MKT && n !== ENG)); }
  // 练习始终锁定单个题库，不跨题库混答
  function currentBank() {
    const names = bankNames();
    return names.indexOf(state.setup.subject) >= 0 ? state.setup.subject : names[0];
  }
  function chaptersOf(subject) {
    const qs = allQuestions().filter(q => q.subject === subject);
    const set = new Set(qs.map(chapterOf));
    if (subject === ENG) {
      // 预选题型保持既有顺序，导入的新题型自动追加，避免新题有总量却找不到入口
      const ordered = ENG_CHAPTERS.filter(c => set.has(c));
      return ordered.concat(Array.from(set).filter(c => ordered.indexOf(c) < 0));
    }
    if (subject === MARX || subject === MKT) {
      // 马原 / 市场营销按题型范围固定顺序展示，导入的新题型自动追加
      const ordered = ['单选题', '判断题'].filter(c => set.has(c));
      return ordered.concat(Array.from(set).filter(c => ordered.indexOf(c) < 0));
    }
    return Array.from(set);
  }
  function activeWrong(q) { return !!WRONG[q.id] && !WRONG[q.id].mastered; }
  // 连对 2 次达标后直接从错题本删除；兼容旧数据里残留的 mastered 记录
  function wrongQuestions() { return Object.keys(WRONG).map(questionById).filter(q => q && activeWrong(q)); }
  function activeWrongCount() { return wrongQuestions().length; }

  // 错题需连续答对 2 次才移出错题本，避免蒙对一次就此放过
  const MASTER_STREAK = 2;
  function recordAnswer(q, picked, correct, withFx) {
    const w = WRONG[q.id] || { wrong: 0, right: 0, streak: 0 };
    const ok = correct === undefined ? picked === q.ans : !!correct;
    let streak = 0, becameMastered = false;
    if (ok) {
      if (WRONG[q.id]) {
        w.right++;
        w.streak = (w.streak || 0) + 1;
        w.lastPicked = picked || ''; w.lastAt = Date.now();
        streak = w.streak;
        if (w.streak >= MASTER_STREAK) {
          delete WRONG[q.id];
          becameMastered = true;
        }
      }
    } else {
      w.wrong++;
      w.streak = 0;
      w.mastered = false;
      w.lastPicked = picked || ''; w.lastAt = Date.now();
      WRONG[q.id] = w;
    }
    saveJson(LS_WRONG, WRONG);
    const log = QLOG[q.id] || { right: 0, wrong: 0, lastCorrect: false };
    if (ok) log.right++; else log.wrong++;
    log.lastCorrect = ok; log.lastAt = Date.now();
    QLOG[q.id] = log;
    saveJson(LS_QLOG, QLOG);
    if (withFx !== false) {
      feedbackFX(ok);
      if (becameMastered) toast('连续答对 ' + MASTER_STREAK + ' 次，已移出错题本');
    }
    return { ok, streak, becameMastered };
  }
  function addHistory(entry) {
    HISTORY.unshift(Object.assign({ at: Date.now() }, entry));
    if (HISTORY.length > 60) HISTORY = HISTORY.slice(0, 60);
    saveJson(LS_HISTORY, HISTORY);
  }
  function toast(msg) {
    const t = $('toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove('show'), 2000);
  }
  function setWrongBadge(n) { $('wrongBadge').innerHTML = ico('book-mark', 'sm') + ' 错题 ' + n; }

  /* ============ 音效与触觉反馈（纯离线合成，无需外部音频） ============ */
  let audioCtx = null;
  function playTone(ok) {
    // 安卓端走原生 AudioTrack 桥，避免 WebView 音频策略导致静音
    if (window.QuizFx && typeof window.QuizFx.play === 'function') {
      try { window.QuizFx.play(!!ok); return; } catch (e) {}
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const schedule = () => {
      const t0 = audioCtx.currentTime;
      const notes = ok ? [[523.25, 0, 0.09], [783.99, 0.075, 0.16]]
        : [[329.63, 0, 0.11], [246.94, 0.095, 0.19]];
      notes.forEach(([freq, start, dur]) => {
        const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
        osc.type = ok ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, t0 + start);
        gain.gain.setValueAtTime(0.0001, t0 + start);
        gain.gain.exponentialRampToValueAtTime(0.13, t0 + start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + start + dur);
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.start(t0 + start); osc.stop(t0 + start + dur + 0.02);
      });
    };
    try {
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().then(schedule).catch(() => {});
      } else schedule();
    } catch (e) {}
  }
  function feedbackFX(ok) {
    if (!state.fx.enabled) return;
    playTone(ok);
    try { if (navigator.vibrate) navigator.vibrate(ok ? [14] : [38, 45, 38]); } catch (e) {}
  }
  function syncFxButton() {
    const b = $('fxBtn');
    b.setAttribute('aria-pressed', state.fx.enabled ? 'true' : 'false');
    b.title = state.fx.enabled ? '关闭音效与微震动' : '开启音效与微震动';
    b.setAttribute('aria-label', b.title);
    b.querySelector('use').setAttribute('href', state.fx.enabled ? '#i-volume' : '#i-volume-off');
    b.classList.toggle('off', !state.fx.enabled);
  }
  function clearAutoNext() {
    if (state.quiz && state.quiz.autoTimer) { clearTimeout(state.quiz.autoTimer); state.quiz.autoTimer = null; }
  }

  /* ============ 亮暗主题 ============ */
  function setTheme(theme, remember) {
    document.documentElement.dataset.theme = theme;
    const btn = $('themeBtn');
    const label = theme === 'dark' ? '切换到亮色主题' : '切换到暗色主题';
    btn.setAttribute('aria-label', label); btn.setAttribute('title', label);
    if (remember) { try { localStorage.setItem(LS_THEME, theme); } catch (e) {} }
  }
  function toggleTheme() {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true);
    const btn = $('themeBtn');
    btn.classList.remove('pulse'); void btn.offsetWidth; btn.classList.add('pulse');
  }
  function initTheme() {
    let saved = null; try { saved = localStorage.getItem(LS_THEME); } catch (e) {}
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    setTheme(saved || (media.matches ? 'dark' : 'light'), false);
    media.addEventListener('change', e => {
      let s = null; try { s = localStorage.getItem(LS_THEME); } catch (err) {}
      if (!s) setTheme(e.matches ? 'dark' : 'light', false);
    });
    $('themeBtn').onclick = toggleTheme;
  }

  /* ============ 视觉档位：按设备性能自适应，手动选择优先 ============ */
  const LS_VISUAL = 'quiz_visual_v1';
  const FX_LEVELS = [
    { value: 'auto', label: '自动' },
    { value: 'lite', label: '流畅' },
    { value: 'balanced', label: '均衡' },
    { value: 'full', label: '完整' }
  ];
  function pickVisual(v) {
    saveJson(LS_VISUAL, v);
    setVisual(v);
    toast('视觉档位：' + (FX_LEVELS.find(x => x.value === v) || {}).label);
  }
  function setVisual(level) {
    document.documentElement.dataset.fx = level;
    const box = $('fxLevelSeg');
    if (box) seg(box, FX_LEVELS, level, pickVisual);
  }
  function initVisual() {
    const saved = loadJson(LS_VISUAL, 'auto');
    setVisual(FX_LEVELS.some(x => x.value === saved) ? saved : 'auto');
    if (saved !== 'auto' || !(matchMedia('(pointer:coarse)').matches || innerWidth <= 640)) return;
    // 手机先以流畅起步，实测 30 帧后再决定是否升均衡，避免首屏掉帧
    let n = 0, first = 0;
    const cores = navigator.hardwareConcurrency || 0, mem = navigator.deviceMemory || 0;
    const step = now => {
      if (!first) first = now;
      if (++n < 30) { requestAnimationFrame(step); return; }
      const fps = (n - 1) * 1000 / Math.max(now - first, 1);
      if (fps >= 55 && (cores >= 6 || mem >= 4)) document.documentElement.dataset.fx = 'balanced';
    };
    requestAnimationFrame(step);
  }

  /* ============ 自适应与缩放控制器 ============ */
  const fit = (() => {
    let dprQuery = null, raf = 0;
    function watchDpr(dpr) {
      if (dprQuery) dprQuery.removeEventListener('change', onDpr);
      dprQuery = window.matchMedia(`(resolution: ${dpr}dppx)`);
      dprQuery.addEventListener('change', onDpr);
    }
    function onDpr() { schedule(); }
    function apply() {
      const w = document.documentElement.clientWidth || window.innerWidth;
      const dpr = window.devicePixelRatio || 1;
      document.documentElement.dataset.density =
        w < 600 ? 'compact' : w < 1024 ? 'comfortable' : 'spacious';
      const sheetW = Math.min(w - 36, 640);
      const cols = Math.max(4, Math.min(10, Math.floor(sheetW / 42)));
      document.documentElement.style.setProperty('--sheet-cols', String(cols));
      const scale = Math.max(0.94, Math.min(1.12, 1 + (dpr - 1) * 0.04));
      document.documentElement.style.setProperty('--fit', scale.toFixed(3));
      if ((navigator.hardwareConcurrency || 4) <= 2 && !document.documentElement.style.getPropertyValue('--glass-blur')) {
        document.documentElement.style.setProperty('--glass-blur', '0px');
      }
      watchDpr(dpr);
    }
    function schedule() { cancelAnimationFrame(raf); raf = requestAnimationFrame(apply); }
    window.addEventListener('resize', () => { schedule(); syncBrandTitle(); });
    window.addEventListener('orientationchange', schedule);
    if (window.visualViewport) window.visualViewport.addEventListener('resize', schedule);
    if (window.ResizeObserver) new ResizeObserver(schedule).observe(document.documentElement);
    apply();
    return { apply, schedule };
  })();

  /* ============ 视图切换 ============ */
  const VIEWS = ['home', 'chapter', 'setup', 'quiz', 'result', 'wrong', 'redoPick', 'redo', 'recite', 'fav', 'settings', 'manage', 'api', 'update'];
  const TITLES = {
    home: '刷题练习', chapter: '题库题型', setup: '练习配置',
    quiz: '答题中', result: '练习结果', wrong: '错题本', redoPick: '分题库重做', redo: '错题重做',
    recite: '背题模式', fav: '收藏夹', settings: '设置', manage: '题库导入与管理', api: '添加 API · AI 解析接口', update: '更新与下载'
  };
  const TITLES_NARROW = { manage: '导入题库', api: 'API 解析', update: '更新与下载' };
  /* 按端打开外链：Android WebView 用 location.href 交给系统浏览器下载/打开；
     Electron 用 window.open 触发主进程 shell.openExternal；网页版新标签打开 */
  function openExternal(url) {
    const ua = navigator.userAgent || '';
    if (/QuizApp\/1\.0/i.test(ua)) { location.href = url; return; }
    let w = null;
    try { w = window.open(url, '_blank', 'noopener'); } catch (e) {}
    if (!w) location.href = url;
  }
  function currentClient() {
    const ua = navigator.userAgent || '';
    if (/QuizApp\/1\.0/i.test(ua)) return 'apk';
    if (/Electron/i.test(ua)) return 'win';
    return 'web';
  }
  function renderUpdate() {
    $('updVersion').textContent = 'v' + APP_VERSION;
    const cur = currentClient();
    $('updWebTag').hidden = cur !== 'web';
    $('updWinTag').hidden = cur !== 'win';
    $('updApkTag').hidden = cur !== 'apk';
    $('updCheckStatus').textContent = '';
  }
  function versionNewer(remote, local) {
    const parts = s => String(s || '').replace(/^v/i, '').split(/[.-]/).map(x => parseInt(x, 10) || 0);
    const a = parts(remote), b = parts(local);
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) > (b[i] || 0);
    }
    return false;
  }
  function releaseAssetUrl(d, kind) {
    const assets = Array.isArray(d && d.assets) ? d.assets : [];
    const re = kind === 'win' ? /windows.*\.exe$/i : /android.*\.apk$/i;
    const hit = assets.find(a => re.test(a.name || '') && a.browser_download_url);
    return (hit && hit.browser_download_url) || UPDATE_URLS[kind];
  }
  let pendingUpdate = null;
  function showUpdateModal(latest, d) {
    const cur = currentClient();
    const label = cur === 'win' ? 'Windows 电脑版' : 'Android 手机版';
    pendingUpdate = { version: latest, url: releaseAssetUrl(d, cur), kind: cur };
    $('updateModalTitle').textContent = '发现新版本 v' + latest;
    $('updateModalDesc').textContent = '当前版本 v' + APP_VERSION + ' → 新版本 v' + latest +
      '。点「立即下载更新」将打开浏览器下载最新 ' + label + ' 安装包，下载完成后覆盖安装即可，题库、错题、统计与 API 配置均会保留。';
    const notes = String((d && d.body) || '').trim().replace(/\r/g, '').slice(0, 400);
    $('updateModalNotes').textContent = notes ? '更新说明：\n' + notes : '';
    $('updateMask').hidden = false;
  }
  function closeUpdateModal() { $('updateMask').hidden = true; }
  let agreementPendingChecks = false;
  function showAgreement(firstTime) {
    $('welcomeIntro').hidden = !firstTime;
    $('agreementOkBtn').textContent = firstTime ? '我已阅读并同意' : '关闭';
    $('agreementMask').hidden = false;
  }
  function closeAgreement() { $('agreementMask').hidden = true; }
  function acceptAgreement() {
    try { localStorage.setItem(LS_AGREEMENT_SEEN, '1'); } catch (e) {}
    closeAgreement();
    // 首启协议关闭后再给出断点续答 / 更新提示，避免一次弹出两层
    if (agreementPendingChecks) {
      agreementPendingChecks = false;
      checkResume();
      autoCheckUpdateOnLaunch();
    }
  }
  // 版本检查：10 分钟内复用缓存，避免每次启动都卡在 GitHub API；超时自动放弃，不影响使用
  const LS_RELEASE_CACHE = 'quiz_release_cache_v1';
  function cachedRelease() {
    try {
      const c = JSON.parse(localStorage.getItem(LS_RELEASE_CACHE) || 'null');
      if (c && c.data && Date.now() - c.at < 10 * 60 * 1000) return c.data;
    } catch (e) {}
    return null;
  }
  function fetchLatestRelease(timeoutMs) {
    if (typeof fetch !== 'function') return Promise.reject(new Error('no fetch'));
    const opt = { cache: 'no-store' };
    let timer = null;
    if (typeof AbortController === 'function') {
      const ac = new AbortController();
      opt.signal = ac.signal;
      timer = setTimeout(() => ac.abort(), timeoutMs || 8000);
    }
    return fetch(UPDATE_URLS.latest, opt).then(r => {
      if (timer) clearTimeout(timer);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(d => {
      try { localStorage.setItem(LS_RELEASE_CACHE, JSON.stringify({ at: Date.now(), data: d })); } catch (e) {}
      return d;
    }).catch(e => { if (timer) clearTimeout(timer); throw e; });
  }
  // 启动自动检查：仅 exe / apk，发现新版本直接弹窗；网络失败静默忽略，不打扰使用
  function autoCheckUpdateOnLaunch() {
    if (currentClient() === 'web') return;
    const cached = cachedRelease();
    const p = cached ? Promise.resolve(cached) : fetchLatestRelease(6000);
    p.then(d => {
      const latest = String(d.tag_name || '').replace(/^v/i, '');
      if (latest && versionNewer(latest, APP_VERSION)) {
        $('updCheckStatus').textContent = '发现新版本 v' + latest + '，已弹出更新提示';
        showUpdateModal(latest, d);
      }
    }).catch(() => {});
  }
  function checkUpdate() {
    const box = $('updCheckStatus');
    const cur = currentClient();
    // 网页版直接部署仓库根目录，打开即最新版，无需也不应弹出安装包更新
    if (cur === 'web') { box.textContent = '网页版已是最新版本'; return; }
    box.textContent = '检查中…';
    const cached = cachedRelease();
    if (cached) {
      const latest0 = String(cached.tag_name || '').replace(/^v/i, '');
      if (latest0 && versionNewer(latest0, APP_VERSION)) {
        box.textContent = '发现新版本 v' + latest0 + '，已弹出更新提示';
        showUpdateModal(latest0, cached);
      } else box.textContent = '已是最新版本';
      // 后台静默刷新，既不卡界面也不会漏掉刚发布的新版
      fetchLatestRelease(8000).then(d => {
        const latest = String(d.tag_name || '').replace(/^v/i, '');
        if (latest && versionNewer(latest, APP_VERSION)) {
          box.textContent = '发现新版本 v' + latest + '，已弹出更新提示';
          showUpdateModal(latest, d);
        }
      }).catch(() => {});
      return;
    }
    fetchLatestRelease(8000)
      .then(d => {
        const latest = String(d.tag_name || '').replace(/^v/i, '');
        if (!latest) { box.textContent = '未获取到版本信息'; return; }
        if (!versionNewer(latest, APP_VERSION)) { box.textContent = '已是最新版本'; return; }
        box.textContent = '发现新版本 v' + latest + '，已弹出更新提示';
        showUpdateModal(latest, d);
      })
      .catch(() => { box.textContent = '检查超时或网络较慢，可直接点下方对应端按钮下载'; });
  }
  function syncBrandTitle() {
    const name = state.view || 'home';
    const short = window.innerWidth <= 380 && TITLES_NARROW[name];
    $('brandText').textContent = short || TITLES[name] || '刷题练习';
  }
  function show(name) {
    clearAutoNext();
    if (state.redo && state.redo.autoTimer) { clearTimeout(state.redo.autoTimer); state.redo.autoTimer = null; }
    if (state.view === 'quiz' && name !== 'quiz') stopTimer();
    closeDrawer();
    state.view = name;
    VIEWS.forEach(v => { $(v + 'View').hidden = v !== name; });
    $('navBack').hidden = name === 'home';
    $('settingsBtn').hidden = name === 'quiz';
    $('brandTitle').classList.toggle('sub-mode', ['settings', 'manage', 'api', 'update'].includes(name));
    syncBrandTitle();
    document.title = (TITLES[name] || '刷题练习') + ' · 刷题练习';
    window.scrollTo(0, 0);
    fit.schedule();
  }

  const state = {
    view: 'home',
    statScope: 'all',
    showReport: false,
    chapterBank: MARX,
    setup: {
      subject: bankNames()[0], chapter: ALL_CHAPTER, mode: 'practice', minutes: 60, count: 'all',
      shuffle: loadJson(LS_SHUFFLE, false) === true,
      instant: loadJson(LS_INSTANT, true) === true,
      autoNext: loadJson(LS_AUTONEXT, true) === true
    },
    fx: { enabled: loadJson(LS_FX, true) === true },
    quiz: { list: [], i: 0, picked: {}, recorded: {}, reveal: {}, instant: true,
      timer: null, deadline: 0, mode: 'practice', subject: bankNames()[0], chapter: ALL_CHAPTER, autoTimer: null },
    result: null,
    wrongTab: 'all', expanded: {},
    favTab: 'all',
    redo: { list: [], i: 0, answers: {}, banner: '错题重做', tab: 'all', autoTimer: null },
    recite: { list: [], i: 0, subject: 'all', chapter: 'all', wrongOnly: false },
    drawer: { mode: null, onJump: null }
  };
  const effectiveInstant = () => state.setup.mode === 'practice' && state.setup.instant;

  function stopTimer() {
    if (state.quiz.timer) { clearInterval(state.quiz.timer); state.quiz.timer = null; }
    $('quizTimer').hidden = true;
  }
  function tickTimer() {
    const left = Math.max(0, Math.ceil((state.quiz.deadline - Date.now()) / 1000));
    const m = String(Math.floor(left / 60)).padStart(2, '0');
    const s = String(left % 60).padStart(2, '0');
    $('quizTimer').innerHTML = ico('timer', 'sm') + ' ' + m + ':' + s;
    $('quizTimer').hidden = false;
    if (left <= 0) {
      stopTimer(); toast('考试时间到，已自动交卷');
      submitQuiz(true);
    }
  }
  function toggleFav(id) {
    if (FAV[id]) delete FAV[id]; else FAV[id] = true;
    saveJson(LS_FAV, FAV);
    toast(FAV[id] ? '已加入收藏' : '已取消收藏');
  }
  function syncFavButtons() {
    const q = state.view === 'quiz' ? state.quiz.list[state.quiz.i]
      : state.view === 'recite' ? state.recite.list[state.recite.i] : null;
    if (!q) return;
    const b = $(state.view === 'quiz' ? 'quizFavBtn' : 'reciteFavBtn');
    b.innerHTML = favLabel(!!FAV[q.id]);
    b.classList.toggle('primary', !!FAV[q.id]);
  }

  /* ============ 公共渲染 ============ */
  function renderOpts(box, q, cfg) {
    box.innerHTML = '';
    Object.keys(q.opts).sort().forEach(L => {
      const b = document.createElement('button');
      let cls = 'opt';
      if (cfg.picked === L) cls += ' picked';
      if (cfg.reveal) {
        if (L === q.ans) cls += ' ok';
        else if (cfg.picked === L) cls += ' bad';
        else cls += ' dim';
      }
      b.className = cls;
      b.disabled = !!cfg.locked;
      b.innerHTML = '<span class="k">' + esc(L) + '</span><span>' + esc(q.opts[L]) + '</span>';
      if (cfg.onPick) b.onclick = () => cfg.onPick(L);
      box.appendChild(b);
    });
  }
  function renderSheetCells(grid, stat, list, idx, cfg) {
    grid.innerHTML = '';
    const frag = document.createDocumentFragment();
    list.forEach((q, i) => {
      const b = document.createElement('button');
      let cls = 'cell';
      const picked = cfg.picked[q.id];
      const revealed = cfg.revealMap ? !!cfg.revealMap[q.id] : !!cfg.reveal;
      if (revealed) {
        if (picked === q.ans) cls += ' good';
        else if (picked) cls += ' wrong';
      } else if (picked) cls += ' done';
      if (i === idx) cls += ' cur';
      b.className = cls;
      b.textContent = i + 1;
      b.title = chapterOf(q) + ' · 第 ' + q.no + ' 题';
      b.onclick = () => cfg.onJump(i);
      frag.appendChild(b);
    });
    grid.appendChild(frag);
    stat.textContent = Object.keys(cfg.picked || {}).length + ' / ' + list.length;
  }
  function emptyState(box, main, sub) {
    box.innerHTML = '<div class="empty"><b>' + esc(main) + '</b><br>' + esc(sub || '') + '</div>';
  }

  /* ============ 底部答题卡抽屉 ============ */
  function openDrawer(mode, cfg) {
    state.drawer = { mode, onJump: cfg.onJump };
    $('drawerTitle').textContent = cfg.title || '答题卡';
    $('drawerLegend').hidden = !!cfg.hideCells;
    $('drawerNote').hidden = !cfg.hideCells;
    $('drawerSheet').hidden = !!cfg.hideCells;
    $('drawerStat').hidden = !!cfg.hideCells;
    if (!cfg.hideCells) renderSheetCells($('drawerSheet'), $('drawerStat'), cfg.list, cfg.idx, cfg);
    $('drawerMask').hidden = false;
    $('sheetDrawer').hidden = false;
    void $('sheetDrawer').offsetWidth;
    $('sheetDrawer').classList.add('open');
    $('quizAnsweredBtn').setAttribute('aria-expanded', 'true');
  }
  function closeDrawer() {
    $('sheetDrawer').classList.remove('open');
    $('sheetDrawer').hidden = true;
    $('drawerMask').hidden = true;
    $('quizAnsweredBtn').setAttribute('aria-expanded', 'false');
    state.drawer = { mode: null, onJump: null };
  }
  function refreshDrawer() {
    if (state.drawer.mode !== state.view) { closeDrawer(); return; }
    const cfg = drawerConfig();
    if (!cfg) { closeDrawer(); return; }
    openDrawer(state.view, cfg);
  }
  function drawerConfig() {
    if (state.view === 'quiz' && state.quiz.list.length) {
      const hideCells = state.quiz.mode === 'practice';
      return {
        title: '答题卡', list: state.quiz.list, idx: state.quiz.i,
        picked: state.quiz.picked, revealMap: state.quiz.instant ? state.quiz.reveal : null,
        hideCells, onJump: n => { clearAutoNext(); state.quiz.i = n; renderQuiz(); }
      };
    }
    if (state.view === 'redo' && state.redo.list.length) {
      return {
        title: '错题导航', list: state.redo.list, idx: state.redo.i,
        picked: state.redo.answers, reveal: true,
        onJump: n => {
          if (state.redo.autoTimer) { clearTimeout(state.redo.autoTimer); state.redo.autoTimer = null; }
          state.redo.i = n; renderRedo();
        }
      };
    }
    if (state.view === 'recite' && state.recite.list.length) {
      return {
        title: '题目导航', list: state.recite.list, idx: state.recite.i,
        picked: {}, onJump: n => { state.recite.i = n; renderRecite(); }
      };
    }
    return null;
  }

  /* ============ 统计与报告 ============ */
  // 统计直接取自逐题作答日志 QLOG 与错题本，答一题即同步，跨题库/薄弱练习/重做均精确归属
  function statsOf(scope) {
    const qs = scope === 'all' ? allQuestions() : allQuestions().filter(q => q.subject === scope);
    const ids = new Set(qs.map(q => q.id));
    let answered = 0, correct = 0;
    Object.keys(QLOG).forEach(id => {
      if (!ids.has(id)) return;
      const log = QLOG[id];
      answered += (log.right || 0) + (log.wrong || 0);
      correct += log.right || 0;
    });
    const wrong = wrongQuestions().filter(q => ids.has(q.id) && activeWrong(q)).length;
    return { total: qs.length, answered, correct, rate: answered ? Math.round(correct / answered * 100) : null, wrong };
  }
  function renderHome() {
    const scope = state.statScope;
    const st = statsOf(scope);
    const stat = (ic, n, l, cls) =>
      '<div class="panel stat">' + ico(ic) + '<div class="n ' + (cls || '') + '">' + n + '</div><div class="l">' + l + '</div></div>';
    $('statScope').innerHTML = ['all'].concat(bankNames()).map(n =>
      '<button class="' + (n === scope ? 'on' : '') + '" data-scope="' + esc(n) + '">' + (n === 'all' ? '总览' : esc(n)) + '</button>').join('');
    $('statScope').querySelectorAll('button').forEach(b => {
      b.onclick = () => { state.statScope = b.dataset.scope; renderHome(); };
    });
    $('homeStats').innerHTML =
      stat('library', st.total, '题库总量') +
      stat('list', st.answered, '累计作答') +
      stat('check-circle', st.correct, '累计答对', 'ok') +
      stat('chart', st.rate === null ? '—' : st.rate + '%', '正确率') +
      stat('book-mark', st.wrong, '当前错题', 'bad');
    const rows = bankNames().map(n => {
      const s = statsOf(n);
      return '<div class="stat-row"><b>' + esc(n) + '</b><span>题库 ' + s.total + '</span>' +
        '<span>作答 ' + s.answered + '</span><span>答对 ' + s.correct + '</span>' +
        '<span>正确率 ' + (s.rate === null ? '—' : s.rate + '%') + '</span>' +
        '<span class="muted">错题 ' + s.wrong + '</span></div>';
    }).join('');
    $('statDetail').innerHTML = '<div style="font-weight:700;font-size:.9rem">按题库汇总</div><div class="stat-rows">' + rows + '</div>';
    const allWrong = activeWrongCount();
    $('heroTitle').textContent = allWrong ? '错题 ' + allWrong + ' 道，今天清掉它们' : '把刷题变成肌肉记忆';
    $('heroSub').textContent = allWrong
      ? '当前错题 ' + allWrong + ' 道 · 点开始练习选题，或进错题本重做 · 亮暗双主题'
      : '多题库独立练习 · 错题自动收录 · 亮暗双主题适配';

    const grid = $('subjectGrid');
    grid.innerHTML = '';
    bankNames().forEach(name => {
      const b = document.createElement('button');
      b.className = 'subject-card';
      b.dataset.tone = name === MKT ? 'mkt' : name === ENG ? 'eng' : name === MARX ? 'marx' : 'custom';
      const icon = name === MARX ? 'book-mark' : name === MKT ? 'chart' : name === ENG ? 'globe' : 'library';
      const sq = allQuestions().filter(q => q.subject === name);
      const wrong = sq.filter(activeWrong).length;
      const s = statsOf(name);
      const chs = chaptersOf(name);
      b.innerHTML = '<span class="enter">' + ico('arrow-right', 'sm') + '</span>' +
        '<span class="ico-badge">' + ico(icon) + '</span>' +
        '<span class="subject-body"><span class="name">' + esc(name) + '</span>' +
        '<span class="desc">' + sq.length + ' 题 · ' + chs.length + ' 个题型模块</span>' +
        '<span class="bar"><i style="width:' + (s.rate || 0) + '%"></i></span>' +
        '<span class="foot"><span>错题 ' + wrong + '</span><span>' + (s.answered ? '正确率 ' + s.rate + '%' : '未练习') + '</span></span></span>';
      b.onclick = () => openChapter(name);
      grid.appendChild(b);
    });
    renderHomeReport();
    renderRecent();
    renderRecentExams();
    renderSearch();
  }

  function renderRecent() {
    const box = $('recentBox');
    if (!HISTORY.length) { box.innerHTML = ''; return; }
    const rows = HISTORY.slice(0, 3).map(h => {
      const rate = h.total ? Math.round((h.correct || 0) / h.total * 100) : 0;
      const d = new Date(h.at || Date.now());
      const t = (d.getMonth() + 1) + '月' + d.getDate() + '日 ' +
        String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
      return '<div class="cbank-item"><div><b>' + esc(h.subject) + '</b> <span class="muted">' +
        esc(h.mode || '练习') + ' · ' + esc(h.chapter && h.chapter !== ALL_CHAPTER ? h.chapter + ' · ' : '') + t + '</span></div>' +
        '<span class="chip">' + (h.total ? rate + '%' : '—') + ' · 对 ' + (h.correct || 0) + '/' + h.total + '</span></div>';
    }).join('');
    box.innerHTML = '<h2 class="section-title" style="margin-top:1.5rem">最近练习</h2>' +
      '<div class="panel">' + rows + '</div>';
  }
  function renderRecentExams() {
    const box = $('recentExamBox');
    const exams = HISTORY.filter(h => h && h.mode === '模拟考试')
      .slice()
      .sort((a, b) => {
        const ra = a.total ? Math.round((a.correct || 0) / a.total * 100) : 0;
        const rb = b.total ? Math.round((b.correct || 0) / b.total * 100) : 0;
        return rb - ra || (b.at || 0) - (a.at || 0);
      })
      .slice(0, 3);
    if (!exams.length) { box.innerHTML = ''; return; }
    const rows = exams.map(h => {
      const total = h.total || 0, correct = h.correct || 0, wrong = Math.max(0, total - correct);
      const rate = total ? Math.round(correct / total * 100) : 0;
      const d = new Date(h.at || Date.now());
      const t = (d.getMonth() + 1) + '月' + d.getDate() + '日 ' +
        String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
      const scope = esc(h.subject || '模拟考试') +
        (h.chapter && h.chapter !== ALL_CHAPTER ? ' · ' + esc(h.chapter) : '');
      return '<div class="exam-row"><div class="exam-row-main"><b>' + scope + '</b>' +
        '<span class="muted">' + t + ' · 共 ' + total + ' 题</span></div>' +
        '<div class="exam-score"><span class="exam-score-num">' + rate + '<small>分</small></span>' +
        '<span class="exam-score-sub">答对 <b class="ok">' + correct + '</b> · 答错 <b class="bad">' + wrong +
        '</b> · 正确率 <b>' + rate + '%</b></span></div></div>';
    }).join('');
    box.innerHTML = '<h2 class="section-title" style="margin-top:1.5rem">' + ico('timer', 'sm') +
      ' 最近模拟考试 <span class="muted" style="font-weight:400">· 按正确率取最高 3 次</span></h2>' +
      '<div class="panel exam-recent">' + rows + '</div>';
  }
  function renderSearch() {
    const kw = $('searchInput').value.trim().toLowerCase();
    $('searchClearBtn').hidden = !kw;
    const box = $('searchResult');
    if (!kw) { box.hidden = true; return; }
    const list = allQuestions().filter(q => q.stem.toLowerCase().includes(kw) ||
      Object.values(q.opts).some(v => String(v).toLowerCase().includes(kw))).slice(0, 30);
    box.hidden = false;
    if (!list.length) { emptyState(box, '没有找到相关题目', '换个关键词试试'); return; }
    let html = '<h2 class="section-title">搜索结果（' + list.length + (list.length === 30 ? '+' : '') + '）</h2>';
    list.forEach(q => {
      html += '<div class="result-card"><div class="qmeta"><span class="tag">' + esc(chapterOf(q)) + '</span>' +
        '<span class="muted">' + esc(q.subject) + ' · 第 ' + q.no + ' 题</span></div>' +
        '<div class="stem">' + esc(q.stem) + '</div>' +
        '<div class="line">正确答案：<span class="ok">' + esc(q.ans) + '. ' + esc(q.opts[q.ans]) + '</span></div>' +
        '<div class="exp"><b>解析：</b>' + esc(explainOf(q)) + '</div>' +
        '<div class="acts"><button class="btn small" data-act="recite">背这题</button>' +
        '<button class="btn small" data-act="fav">' + favLabel(!!FAV[q.id]) + '</button></div></div>';
    });
    box.innerHTML = html;
    box.querySelectorAll('[data-act="fav"]').forEach((b, i) => {
      b.onclick = () => { toggleFav(list[i].id); renderSearch(); };
    });
    box.querySelectorAll('[data-act="recite"]').forEach((b, i) => {
      b.onclick = () => {
        const q = list[i];
        state.recite.subject = q.subject; state.recite.chapter = chapterOf(q); state.recite.wrongOnly = false;
        refreshRecite();
        const idx = state.recite.list.findIndex(x => x.id === q.id);
        if (idx >= 0) { state.recite.i = idx; renderRecite(); }
        show('recite');
      };
    });
  }
  function explainOf(q) {
    return (q.explain && String(q.explain).trim()) || AI_EXPLAIN[q.id] || '';
  }

  /* ============ 题库题型页 ============ */
  function chapterProgress(subject, chapter) {
    const qs = allQuestions().filter(q => q.subject === subject && chapterOf(q) === chapter);
    const total = qs.length;
    let practiced = 0, mastered = 0, wrong = 0, right = 0, tries = 0;
    qs.forEach(q => {
      const log = QLOG[q.id];
      if (log) {
        practiced++; right += log.right || 0; tries += (log.right || 0) + (log.wrong || 0);
        if (log.lastCorrect && !activeWrong(q)) mastered++;
      }
      if (activeWrong(q)) wrong++;
    });
    return { total, practiced, mastered, wrong, right, tries,
      pct: total ? Math.round(mastered / total * 100) : 0,
      pctExact: total ? mastered / total * 100 : 0,
      rate: tries ? Math.round(right / tries * 100) : null };
  }
  function openChapter(subject) {
    state.chapterBank = subject;
    renderChapter();
    show('chapter');
  }
  function renderChapter() {
    const name = state.chapterBank;
    const qs = allQuestions().filter(q => q.subject === name);
    const st = statsOf(name);
    const chs = chaptersOf(name);
    $('chapterHero').innerHTML = '<div class="hero-copy"><span class="hero-eyebrow">' + ico('folder', 'sm') + ' 题库题型</span>' +
      '<h1>' + esc(name) + '</h1><p>' + qs.length + ' 题 · ' +
      chs.length + ' 个题型模块 · 累计作答 ' +
      st.answered + ' 次 · 当前错题 ' + st.wrong + ' 道</p></div>';
    $('chapterActions').innerHTML = '';
    const mk = (text, cls, fn) => {
      const b = document.createElement('button');
      b.className = 'btn ' + cls; b.innerHTML = text; b.onclick = fn;
      $('chapterActions').appendChild(b);
    };
    mk(ico('pen', 'sm') + ' 整卷练习', 'primary', () => openSetup(name));
    mk(ico('timer', 'sm') + ' 模拟考试', '', () => openSetup(name, 'exam'));
    mk(ico('book-open', 'sm') + ' 背题', '', () => { state.recite.subject = name; state.recite.chapter = 'all'; refreshRecite(); show('recite'); });
    mk(ico('book-mark', 'sm') + ' 本科库错题', '', () => { state.wrongTab = name; renderWrongBook(); show('wrong'); });
    mk(ico('chart', 'sm') + ' 掌握报告', '', () => openReportFor(name));

    const grid = $('chapterGrid');
    grid.innerHTML = '';
    chs.forEach(ch => {
      const p = chapterProgress(name, ch);
      const b = document.createElement('button');
      b.className = 'chapter-card';
      b.innerHTML = '<span class="ico-badge">' + ico(name === ENG ? 'globe' : 'folder') + '</span>' +
        '<span class="chapter-body"><b>' + esc(ch) + '</b>' +
        '<small>' + p.total + ' 题 · 已练 ' + p.practiced + ' · 掌握 ' + p.pct + '%</small>' +
        '<span class="chapter-progress"><i style="width:' + p.pct + '%"></i></span>' +
        '<span class="chapter-foot"><span>已掌握 ' + p.mastered + '/' + p.total + '</span>' +
        '<span class="' + (p.wrong ? 'bad' : '') + '">错题 ' + p.wrong + '</span></span></span>';
      b.onclick = () => openSetup(name, null, ch);
      grid.appendChild(b);
    });
    const recent = HISTORY.filter(h => h && h.subject === name).slice(0, 5);
    $('chapterRecent').innerHTML = recent.length
      ? '<h2 class="section-title">本科库最近练习</h2><div class="panel">' + recent.map(h =>
          '<div class="cbank-item"><div><b>' + esc(h.chapter && h.chapter !== ALL_CHAPTER ? h.chapter : '整卷') +
          '</b> <span class="muted">' + esc(h.mode || '练习') + '</span></div><span class="chip">' +
          (h.total ? Math.round((h.correct || 0) / h.total * 100) + '%' : '—') + ' · 对 ' + (h.correct || 0) + '/' + h.total + '</span></div>').join('') + '</div>'
      : '';
  }

  /* ============ 题型掌握报告：掌握度 → 雷达图 → 模块正确率明细 ============ */
  // 题型题量动辄几百道，掌握 1 题只有 0.2%：保留小数并给最小可见图形，避免"明明掌握了却像没反应"
  function fmtPct(v) {
    if (!v || v <= 0) return '0%';
    if (v < 0.1) return '<0.1%';
    if (v < 1) return String(Math.round(v * 10) / 10).replace(/\.0$/, '') + '%';
    return Math.round(v) + '%';
  }
  function masteryRing(pct) {
    const r = 46, c = 2 * Math.PI * r;
    const v = Math.max(0, Math.min(100, pct));
    const drawn = v > 0 ? Math.max(0.1, v / 100) : 0;
    const off = c * (1 - drawn);
    return '<div class="mastery-ring-visual"><svg class="mastery-ring-svg" viewBox="0 0 120 120" aria-hidden="true">' +
      '<circle class="ring-bg" cx="60" cy="60" r="' + r + '"/>' +
      '<circle class="ring-fg" cx="60" cy="60" r="' + r + '" stroke-dasharray="' + c.toFixed(1) +
      '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 60 60)"/></svg>' +
      '<div class="mastery-ring-num"><b>' + fmtPct(v) + '</b><span>总体掌握度</span></div></div>';
  }
  function radarSvg(axes) {
    const n = axes.length, cx = 180, cy = 142, R = 105;
    const ratioOf = a => { const v = Math.max(0, Math.min(100, a.value || 0)); return v > 0 ? Math.max(0.1, v / 100) : 0; };
    const pt = (i, ratio) => {
      const a = -Math.PI / 2 + i * 2 * Math.PI / n;
      return [cx + Math.cos(a) * R * ratio, cy + Math.sin(a) * R * ratio];
    };
    const coords = (i, ratio) => pt(i, ratio).map(v => v.toFixed(1)).join(',');
    const poly = ratio => Array.from({ length: n }, (_, i) => coords(i, ratio)).join(' ');
    const rings = [0.25, 0.5, 0.75, 1].map(r => '<polygon class="radar-ring" points="' + poly(r) + '"/>').join('');
    const spokes = axes.map((_, i) => {
      const [x, y] = pt(i, 1);
      return '<line class="radar-spoke" x1="' + cx + '" y1="' + cy + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '"/>';
    }).join('');
    const shape = axes.map((a, i) => coords(i, ratioOf(a))).join(' ');
    const dots = axes.map((a, i) => {
      const [x, y] = pt(i, ratioOf(a));
      return '<circle class="radar-dot" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3.4"><title>' +
        esc(a.label) + ' 掌握度 ' + fmtPct(a.value) + '</title></circle>';
    }).join('');
    const labels = axes.map((a, i) => {
      const ang = -Math.PI / 2 + i * 2 * Math.PI / n;
      const [x, y] = pt(i, 1.18);
      const cos = Math.cos(ang);
      const anchor = Math.abs(cos) < 0.25 ? 'middle' : cos > 0 ? 'start' : 'end';
      const short = a.label.length > 8 ? a.label.slice(0, 7) + '…' : a.label;
      return '<text class="radar-label" x="' + x.toFixed(1) + '" y="' + (y + 4).toFixed(1) +
        '" text-anchor="' + anchor + '"><title>' + esc(a.label) + ' 掌握度 ' + fmtPct(a.value) + '</title>' +
        esc(short) + '</text>';
    }).join('');
    const scale = [25, 50, 75, 100].map((v, idx) => {
      const [x, y] = pt(0, (idx + 1) / 4);
      return '<text class="radar-scale" x="' + (x + 6).toFixed(1) + '" y="' + (y + 3).toFixed(1) + '">' + v + '</text>';
    }).join('');
    return '<svg class="radar-svg" viewBox="0 0 380 285" role="img" aria-label="题型掌握度雷达图">' +
      rings + spokes + '<polygon class="radar-area" points="' + shape + '"/>' + dots + labels + scale + '</svg>';
  }
  function renderHomeReport() {
    $('openReportBtn').innerHTML = ico('chart', 'sm') + (state.showReport ? ' 收起掌握报告' : ' 展开掌握报告');
    const box = $('homeReport');
    box.hidden = !state.showReport;
    if (!state.showReport) return;
    const banks = state.statScope === 'all' ? bankNames() : [state.statScope];
    box.innerHTML = '<h2 class="section-title" style="margin-top:1.35rem">' + ico('chart', 'sm') +
      ' 各题库题型掌握报告</h2>' +
      '<div class="panel report-note muted">按题库依次展示：① 掌握度总览 ② 题型掌握雷达图 ③ 模块正确率明细。' +
      '点击明细中的任意模块，直接进入该模块的薄弱题练习（错题优先）。' +
      '口径：已掌握 = 最近一次答对且不在当前错题本；掌握度 = 已掌握 ÷ 总题数（不足 1% 显示小数，雷达图保留最小可见半径）；正确率 = 累计答对 ÷ 累计作答。</div>' +
      banks.map(name => {
        const rows = chaptersOf(name).map(ch => Object.assign({ chapter: ch }, chapterProgress(name, ch)));
        const total = rows.reduce((n, r) => n + r.total, 0);
        const mastered = rows.reduce((n, r) => n + r.mastered, 0);
        const practiced = rows.reduce((n, r) => n + r.practiced, 0);
        const right = rows.reduce((n, r) => n + r.right, 0);
        const tries = rows.reduce((n, r) => n + r.tries, 0);
        const wrong = rows.reduce((n, r) => n + r.wrong, 0);
        const overallExact = total ? mastered / total * 100 : 0;
        const overall = Math.round(overallExact);
        const acc = tries ? Math.round(right / tries * 100) : null;
        const axes = rows.map(r => ({ label: r.chapter, value: r.pctExact }))
          .concat([{ label: '总体掌握', value: overallExact }]);
        const radarLegend = rows.map(r => '<div class="radar-legend-item"><i></i><span>' + esc(r.chapter) +
          '</span><b>' + fmtPct(r.pctExact) + '</b></div>').join('') +
          '<div class="radar-legend-item overall"><i></i><span>总体掌握</span><b>' + fmtPct(overallExact) + '</b></div>' +
          (rows.every(r => r.mastered === 0)
            ? '<div class="radar-empty muted">尚无已掌握题目，练习答对后图形将逐步展开</div>'
            : (Math.max.apply(null, axes.map(a => a.value)) < 5
              ? '<div class="radar-empty muted">已开始掌握，图形会随掌握题数增长逐步展开（低掌握度按最小可见半径绘制）</div>' : ''));
        const detail = rows.slice().sort((a, b) =>
          (a.rate === null ? -1 : a.rate) - (b.rate === null ? -1 : b.rate) || a.pct - b.pct).map((r, idx) => {
          const bar = r.rate === null ? 0 : r.rate;
          const tone = r.rate === null ? 'weak' : r.rate >= 80 ? 'good' : r.rate >= 60 ? 'mid' : 'weak';
          const tag = r.rate === null ? '<span class="detail-tag idle">未练习</span>'
            : r.rate >= 80 ? '<span class="detail-tag good">已掌握</span>'
              : r.rate >= 60 ? '<span class="detail-tag mid">待提升</span>'
                : '<span class="detail-tag weak">薄弱</span>';
          return '<button class="detail-row" type="button" data-weak-sub="' + esc(name) + '" data-weak-ch="' + esc(r.chapter) + '">' +
            '<span class="detail-idx">' + String(idx + 1).padStart(2, '0') + '</span>' +
            '<span class="detail-body"><span class="detail-name">' + esc(r.chapter) + tag + '</span>' +
            '<span class="detail-bar"><i class="' + tone + '" style="width:' + bar + '%"></i></span>' +
            '<span class="detail-meta">已练 ' + r.practiced + '/' + r.total + ' 题 · 掌握 ' + fmtPct(r.pctExact) +
            ' · 错题 ' + r.wrong + ' 道</span></span>' +
            '<span class="detail-rate ' + tone + '"><b>' + (r.rate === null ? '—' : r.rate + '%') + '</b><small>正确率</small></span>' +
            '<span class="detail-go">' + ico('arrow-right', 'sm') + ' 薄弱练习</span></button>';
        }).join('');
        return '<section class="panel report-card"><div class="report-head">' +
          '<div><span class="report-kicker">题库掌握报告</span><h3>' + esc(name) + '</h3>' +
          '<p class="muted">' + rows.length + ' 个题型模块 · ' + total + ' 道题</p></div>' +
          '<span class="spacer"></span><button class="btn small" data-goto="' + esc(name) + '">进入题型</button></div>' +
          '<div class="report-block"><h4><span class="block-no">01</span> 掌握度总览</h4>' +
          '<div class="mastery-hero">' + masteryRing(overallExact) + '<div class="mastery-main">' +
          '<div class="mastery-metrics">' +
          '<div class="mastery-metric"><span>已掌握</span><b>' + mastered + ' / ' + total + ' 题</b></div>' +
          '<div class="mastery-metric"><span>已练习</span><b>' + practiced + ' / ' + total + ' 题</b></div>' +
          '<div class="mastery-metric"><span>模块正确率</span><b>' + (acc === null ? '—' : acc + '%') + '</b></div>' +
          '<div class="mastery-metric"><span>当前错题</span><b class="bad">' + wrong + ' 道</b></div>' +
          '</div><div class="mastery-split-wrap"><span class="mastery-split"><i style="width:' + overallExact + '%"></i></span>' +
          '<small>掌握进度 ' + fmtPct(overallExact) + ' · ' + (overall >= 80 ? '状态良好，保持手感' : '继续攻克薄弱模块') + '</small></div>' +
          '</div></div></div>' +
          '<div class="report-block"><h4><span class="block-no">02</span> 题型掌握雷达图' +
          '<span class="muted block-hint">含总体掌握参考轴，数值为各题型掌握度</span></h4>' +
          '<div class="radar-layout"><div class="radar-canvas">' + radarSvg(axes) + '</div>' +
          '<div class="radar-legend">' + radarLegend + '</div></div></div>' +
          '<div class="report-block"><h4><span class="block-no">03</span> 模块正确率明细' +
          '<span class="muted block-hint">按正确率从低到高排列，点击模块练薄弱题</span></h4>' +
          '<div class="detail-list">' + detail + '</div></div></section>';
      }).join('');
    box.querySelectorAll('[data-goto]').forEach(b => { b.onclick = () => openChapter(b.dataset.goto); });
    box.querySelectorAll('[data-weak-sub]').forEach(b => {
      b.onclick = () => startWeakPractice(b.dataset.weakSub, b.dataset.weakCh);
    });
  }
  // 薄弱模块练习：错题优先，其次曾答错，错题不足时补少量未练新题；全掌握则整题型巩固
  function startWeakPractice(subject, chapter) {
    const qs = allQuestions().filter(q => q.subject === subject && chapterOf(q) === chapter);
    if (!qs.length) { toast('该模块暂无题目'); return; }
    const seen = new Set(), list = [];
    const add = (arr, limit) => {
      for (const q of arr) {
        if (list.length >= limit) break;
        if (!seen.has(q.id)) { seen.add(q.id); list.push(q); }
      }
    };
    add(qs.filter(activeWrong), 50);
    add(qs.filter(q => QLOG[q.id] && (QLOG[q.id].wrong || 0) > 0), 50);
    add(qs.filter(q => !QLOG[q.id]), Math.min(10, Math.max(0, 50 - list.length)));
    const fallback = !list.length;
    if (fallback) add(qs, 50);
    state.setup.subject = subject; state.setup.chapter = chapter;
    state.setup.mode = 'practice'; state.setup.count = 'all';
    state.quiz = { list, i: 0, picked: {}, recorded: {}, reveal: {}, instant: effectiveInstant(),
      timer: null, autoTimer: null, deadline: 0, mode: 'practice', subject, chapter, shuffle: false,
      count: 'all', minutes: state.setup.minutes, autoNext: state.setup.autoNext, weak: true };
    show('quiz'); renderQuiz(); $('quizTimer').hidden = true; saveSession();
    toast(fallback ? '该题型暂无薄弱题，已安排整题型巩固'
      : '薄弱模块练习 · ' + chapter + ' · 已抽 ' + list.length + ' 题（错题优先）');
  }
  function openReportFor(subject) {
    state.statScope = subject || 'all';
    state.showReport = true;
    renderHome(); show('home');
    $('homeReport').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ============ 练习配置 ============ */
  function seg(box, items, current, onPick) {
    box.innerHTML = '';
    items.forEach(it => {
      const b = document.createElement('button');
      b.innerHTML = it.label;
      if (it.value === current) b.className = 'on';
      b.onclick = () => onPick(it.value);
      box.appendChild(b);
    });
  }
  function poolForSetup() {
    return allQuestions().filter(q =>
      q.subject === state.setup.subject &&
      (state.setup.chapter === ALL_CHAPTER || chapterOf(q) === state.setup.chapter));
  }
  function renderSetup() {
    const s = state.setup;
    if (bankNames().indexOf(s.subject) < 0) s.subject = bankNames()[0];
    if (s.chapter !== ALL_CHAPTER && chaptersOf(s.subject).indexOf(s.chapter) < 0) s.chapter = ALL_CHAPTER;
    $('setupTitle').textContent = (s.mode === 'exam' ? '模拟考试' : '自由练习') + ' · 练习配置';
    seg($('setupMode'), [
      { label: ico('pen', 'sm') + ' 自由练习', value: 'practice' },
      { label: ico('timer', 'sm') + ' 模拟考试', value: 'exam' }
    ], s.mode, v => { s.mode = v; renderSetup(); });
    $('setupMinuteRow').hidden = s.mode !== 'exam';
    seg($('setupMinutes'), [
      { label: '30 分钟', value: '30' }, { label: '60 分钟', value: '60' }, { label: '90 分钟', value: '90' }
    ], String(s.minutes), v => { s.minutes = Number(v); renderSetup(); });

    const names = bankNames();
    $('setupSubjects').innerHTML = names.map(n =>
      '<button class="' + (n === s.subject ? 'on' : '') + '" data-sub="' + esc(n) + '">' + esc(n) + '</button>').join('');
    $('setupSubjects').querySelectorAll('button').forEach(b => {
      b.onclick = () => {
        s.subject = b.dataset.sub; s.chapter = ALL_CHAPTER; renderSetup();
      };
    });
    const chs = chaptersOf(s.subject);
    $('setupChapterRow').hidden = !chs.length;
    $('setupChapters').innerHTML = [ALL_CHAPTER].concat(chs).map(c =>
      '<button class="' + (c === s.chapter ? 'on' : '') + '" data-ch="' + esc(c) + '">' + esc(c) + '</button>').join('');
    $('setupChapters').querySelectorAll('button').forEach(b => {
      b.onclick = () => { s.chapter = b.dataset.ch; renderSetup(); };
    });

    seg($('setupCount'), [
      { label: '全部', value: 'all' }, { label: '20 题', value: '20' },
      { label: '50 题', value: '50' }, { label: '100 题', value: '100' }
    ], s.count, v => { s.count = v; renderSetup(); });
    $('setupShuffle').setAttribute('aria-pressed', s.shuffle ? 'true' : 'false');
    $('setupInstant').setAttribute('aria-pressed', s.instant ? 'true' : 'false');
    $('setupAutoNext').setAttribute('aria-pressed', s.autoNext ? 'true' : 'false');
    $('setupInstantRow').hidden = s.mode === 'exam';
    $('setupAutoNextRow').hidden = s.mode === 'exam' || !s.instant;

    const pool = poolForSetup();
    const will = s.count === 'all' ? pool.length : Math.min(pool.length, Number(s.count));
    $('setupSummary').innerHTML =
      '<div class="summary-item"><span>题库</span><b>' + esc(s.subject) + '</b></div>' +
      '<div class="summary-item"><span>题型</span><b>' + esc(s.chapter) + '</b></div>' +
      '<div class="summary-item"><span>模式</span><b>' + (s.mode === 'exam' ? '模拟考试 · ' + s.minutes + ' 分钟' : '自由练习 · 不限时') + '</b></div>' +
      '<div class="summary-item"><span>顺序</span><b>' + (s.shuffle ? '打乱题目' : '原顺序') + '</b></div>' +
      '<div class="summary-item"><span>判题</span><b>' + (effectiveInstant() ? '即时判题 · 绿对红错' : '交卷后统一判分') + '</b></div>' +
      '<div class="summary-item"><span>答对</span><b>' + (effectiveInstant() && s.autoNext ? '自动下一题' : '手动下一题') + '</b></div>' +
      '<div class="summary-item hl"><span>实际抽题</span><b>' + will + ' 题</b></div>' +
      '<div class="summary-note">' + (s.mode === 'exam'
        ? '倒计时到或全部答完自动交卷；新卷尽量避开上一套题（重复不超过 5 题）。'
        : '答完最后一题自动结算；答错自动收录错题，配置 AI 后可生成解析。') + '</div>';
  }
  function openSetup(subject, mode, chapter) {
    if (subject) { state.setup.subject = subject; state.setup.chapter = ALL_CHAPTER; }
    if (mode) state.setup.mode = mode;
    if (chapter) state.setup.chapter = chapter;
    renderSetup();
    show('setup');
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  // 模拟考试避免与上一套重复过多：优先抽新题，最多补 5 道旧题
  function pickExamQuestions(pool, count, maxRepeat) {
    const lastIds = loadJson(LS_LAST_EXAM, []);
    const last = Array.isArray(lastIds) ? new Set(lastIds) : new Set();
    const fresh = shuffle(pool.filter(q => !last.has(q.id)));
    const old = shuffle(pool.filter(q => last.has(q.id)));
    const want = count === 'all' ? pool.length : Math.min(pool.length, Number(count));
    const picked = fresh.slice(0, want);
    const repeat = Math.min(maxRepeat, want - picked.length, old.length);
    if (repeat > 0) picked.push.apply(picked, old.slice(0, repeat));
    if (!picked.length) picked.push.apply(picked, shuffle(pool).slice(0, want));
    saveJson(LS_LAST_EXAM, picked.map(q => q.id));
    return picked;
  }
  function startQuiz() {
    const s = state.setup;
    let list = poolForSetup();
    if (s.mode === 'exam') list = pickExamQuestions(list, s.count, 5);
    else {
      if (s.shuffle) list = shuffle(list);
      if (s.count !== 'all') list = list.slice(0, Number(s.count));
    }
    if (!list.length) { toast('该条件下没有题目'); return; }
    state.quiz = { list, i: 0, picked: {}, recorded: {}, reveal: {}, instant: effectiveInstant(),
      timer: null, autoTimer: null, deadline: 0, mode: s.mode, subject: s.subject, chapter: s.chapter,
      shuffle: s.shuffle, count: s.count, minutes: s.minutes, autoNext: s.autoNext };
    show('quiz');
    renderQuiz();
    if (s.mode === 'exam') {
      state.quiz.deadline = Date.now() + s.minutes * 60000;
      state.quiz.timer = setInterval(tickTimer, 1000);
      tickTimer();
    } else $('quizTimer').hidden = true;
    saveSession();
  }

  function showFeedback(box, q, ok) {
    const text = (ok ? ico('check-circle', 'sm') + ' 回答正确' : ico('x-circle', 'sm') + ' 回答错误，正确答案：' + esc(q.ans) + '. ' + esc(q.opts[q.ans]));
    const exp = explainOf(q);
    const pname = (API_PRESETS[API.provider] || {}).name || 'AI';
    if (exp) {
      box.innerHTML = text + '<br><b>解析：</b>' + esc(exp);
    } else if (!ok && apiReady()) {
      // 只有答错且无解析时才请求 AI；结果只回填到本题占位节点，避免切题串解析
      box.innerHTML = text + '<div class="ai-exp" id="aiExpBox" data-qid="' + esc(q.id) + '">' +
        ico('sparkle', 'sm') + ' 正在生成 ' + esc(pname) + ' 解析…</div>';
      const slot = box.querySelector('#aiExpBox');
      askAIExplain(q).then(aiText => {
        if (slot.isConnected && slot.dataset.qid === q.id) {
          slot.innerHTML = '<b>' + esc(pname) + ' 解析：</b>' + esc(aiText);
        }
      }).catch(err => {
        if (slot.isConnected && slot.dataset.qid === q.id) {
          slot.innerHTML = '<b>AI 解析生成失败：</b>' + esc(apiErrorText(err)) +
            ' <button class="btn small" type="button" id="aiRetryBtn">重试</button>';
          const retry = slot.querySelector('#aiRetryBtn');
          if (retry) retry.onclick = () => showFeedback(box, q, ok);
        }
      });
    } else {
      const hint = ok ? '暂无解析'
        : (API.key ? '暂无解析（AI 配置不完整，请补全 Base URL 与模型名）'
          : '暂无解析（可在顶栏「设置」→「添加 API · AI 解析接口」中配置）');
      box.innerHTML = text + '<br><b>解析：</b>' + hint;
    }
  }

  function handleQuizPick(L) {
    const qz = state.quiz;
    const q = qz.list[qz.i];
    if (!q || !q.opts[L] || qz.reveal[q.id]) return;
    qz.picked[q.id] = L;
    const ok = L === q.ans;
    if (qz.instant) {
      recordAnswer(q, L, undefined, true);
      qz.recorded[q.id] = true;
      qz.reveal[q.id] = true;
    }
    renderQuiz(); saveSession();
    if (qz.mode === 'exam' && Object.keys(qz.picked).length === qz.list.length) {
      toast('全部题目已作答，即将自动交卷');
      setTimeout(() => { if (state.view === 'quiz' && state.quiz === qz) submitQuiz(true); }, 450);
    } else if (qz.instant && ok && qz.autoNext) {
      clearAutoNext();
      qz.autoTimer = setTimeout(() => {
        qz.autoTimer = null;
        if (state.view !== 'quiz' || state.quiz !== qz || qz.picked[q.id] !== L) return;
        if (qz.i < qz.list.length - 1) { qz.i++; renderQuiz(); }
        else submitQuiz(true);
      }, 520);
    }
  }
  function renderQuiz() {
    const { list, i, picked, reveal, instant, mode, weak } = state.quiz;
    const q = list[i];
    const shown = instant && !!reveal[q.id];
    const ok = shown && picked[q.id] === q.ans;
    const banner = $('quizModeBanner');
    banner.hidden = !weak;
    if (weak) banner.innerHTML = ico('sparkle', 'sm') + ' 薄弱模块练习 · ' + esc(state.quiz.subject) +
      ' · ' + esc(state.quiz.chapter) + '（错题优先，答错自动收录）';
    $('quizProgress').textContent = (i + 1) + ' / ' + list.length;
    $('quizAnswered').textContent = '已答 ' + Object.keys(picked).length + ' / ' + list.length;
    $('quizBar').style.width = ((i + 1) / list.length * 100) + '%';
    $('quizTag').textContent = chapterOf(q);
    $('quizTag').className = 'tag' + (shown ? (ok ? ' ok' : ' bad') : '');
    $('quizNo').textContent = q.subject + ' · 第 ' + q.no + ' 题';
    $('quizStem').textContent = q.stem;
    renderOpts($('quizOpts'), q, {
      picked: picked[q.id], reveal: shown, locked: shown,
      onPick: handleQuizPick
    });
    const fb = $('quizFeedback');
    if (shown) { fb.hidden = false; fb.className = 'feedback ' + (ok ? 'ok' : 'bad'); showFeedback(fb, q, ok); }
    else fb.hidden = true;
    $('quizPrevBtn').disabled = i === 0;
    $('quizNextBtn').textContent = mode === 'exam'
      ? (i === list.length - 1 ? '最后一题' : '下一题')
      : (i === list.length - 1 ? '完成练习' : '下一题');
    syncFavButtons();
    if (state.drawer.mode === 'quiz') refreshDrawer();
    saveSession();
  }
  function submitQuiz(auto) {
    if (state.quiz.timer) stopTimer();
    const { list, picked, recorded } = state.quiz;
    let correct = 0;
    const wrongList = [];
    list.forEach(q => {
      const p = picked[q.id];
      if (p === q.ans) correct++;
      else wrongList.push(q);
      if (p && !recorded[q.id]) { recordAnswer(q, p, undefined, false); recorded[q.id] = true; }
    });
    addHistory({ subject: state.quiz.subject,
      chapter: state.quiz.chapter,
      mode: state.quiz.weak ? '薄弱模块练习' : (state.quiz.mode === 'exam' ? '模拟考试' : '自由练习'),
      total: list.length, correct });
    state.result = { list, picked, correct, total: list.length, wrongList };
    clearSession();
    renderResult();
    show('result');
  }
  function renderResult() {
    const r = state.result;
    const rate = r.total ? Math.round(r.correct / r.total * 100) : 0;
    $('scoreCard').innerHTML = '<div class="big">' + rate + '%</div>' +
      '<div>共 ' + r.total + ' 题 · 答对 <b style="color:var(--ok)">' + r.correct +
      '</b> · 答错 <b style="color:var(--bad)">' + (r.total - r.correct) +
      '</b> · 当前累计错题 ' + activeWrongCount() + ' 道</div>';
    $('resultActions').innerHTML = '';
    const mk = (text, cls, fn) => {
      const b = document.createElement('button');
      b.className = 'btn ' + (cls || ''); b.innerHTML = text; b.onclick = fn;
      $('resultActions').appendChild(b);
    };
    if (r.wrongList.length) mk(ico('redo', 'sm') + ' 重做本次错题', 'primary', () => startRedo(r.wrongList, '本次错题重做', '本次错题'));
    mk(ico('pencil-square', 'sm') + ' 再练一套', '', () => openSetup(state.quiz.subject, state.quiz.mode, state.quiz.chapter));
    mk(ico('chart', 'sm') + ' 查看掌握报告', '', () => openReportFor(state.quiz.subject));
    mk(ico('home', 'sm') + ' 返回首页', '', () => { renderHome(); show('home'); });

    const box = $('resultList');
    box.innerHTML = '';
    r.list.forEach((q, i) => {
      const p = r.picked[q.id];
      const ok = p === q.ans;
      const d = document.createElement('div');
      d.className = 'result-card';
      d.innerHTML = '<div class="qmeta"><span class="tag">' + (ok ? ico('check-circle', 'sm') + ' 正确' : ico('x-circle', 'sm') + ' 错误') + '</span>' +
        '<span class="muted">第 ' + (i + 1) + ' 题 · ' + esc(q.subject) + ' · ' + esc(chapterOf(q)) + '</span></div>' +
        '<div class="stem">' + esc(q.stem) + '</div>' +
        Object.keys(q.opts).sort().map(L =>
          '<div class="line">' + esc(L) + '. ' + esc(q.opts[L]) +
          (L === q.ans ? ' <span class="ok">← 正确答案</span>' : '') +
          (L === p && !ok ? ' <span class="bad">← 你的答案</span>' : '') + '</div>').join('') +
        '<div class="exp"><b>解析：</b>' + esc(explainOf(q) || '暂无解析') + '</div>';
      box.appendChild(d);
    });
  }

  /* ============ 错题本 / 收藏夹 / 重做：按题库分类不混合 ============ */
  function bankTabs(active, items, onPick) {
    const counts = {};
    items.forEach(q => { counts[q.subject] = (counts[q.subject] || 0) + 1; });
    const tabs = ['all'].concat(bankNames().filter(n => counts[n]));
    return tabs.map(n => {
      const b = document.createElement('button');
      b.className = 'btn' + (n === active ? ' primary' : '');
      b.textContent = (n === 'all' ? '全部' : n) + ' ' + (n === 'all' ? items.length : counts[n]);
      b.onclick = () => onPick(n);
      return b;
    });
  }
  function filteredWrong() {
    let list = wrongQuestions().sort((a, b) => (WRONG[b.id].wrong || 0) - (WRONG[a.id].wrong || 0));
    if (state.wrongTab !== 'all') list = list.filter(q => q.subject === state.wrongTab);
    return list;
  }
  function renderWrongBook() {
    const all = wrongQuestions();
    const tabBox = $('wrongTabs'); tabBox.innerHTML = '';
    if (!bankTabs(state.wrongTab, all, n => { state.wrongTab = n; renderWrongBook(); })
      .some(b => b.classList.contains('primary'))) state.wrongTab = 'all';
    bankTabs(state.wrongTab, all, n => { state.wrongTab = n; renderWrongBook(); })
      .forEach(b => tabBox.appendChild(b));
    const list = filteredWrong();
    $('wrongChip').textContent = (state.wrongTab === 'all' ? '' : state.wrongTab + ' · ') + list.length + ' 道错题';
    const box = $('wrongList'); box.innerHTML = '';
    // 按题库分组渲染，避免不同题库混排
    const groups = {};
    list.forEach(q => { (groups[q.subject] || (groups[q.subject] = [])).push(q); });
    const names = Object.keys(groups);
    if (!names.length) { emptyState(box, '暂无错题', '练习答错后，错题会自动按题库收录到这里。'); return; }
    names.forEach(name => {
      const head = document.createElement('h3');
      head.className = 'section-title'; head.style.marginTop = '.8rem';
      head.textContent = name + '（' + groups[name].length + '）';
      box.appendChild(head);
      groups[name].forEach(q => {
        const w = WRONG[q.id];
        const open = !!state.expanded[q.id];
        const card = document.createElement('div'); card.className = 'wq-card';
        let html = '<div class="head"><span class="tag">' + esc(chapterOf(q)) + '</span>' +
          '<span class="wcnt">错 ' + w.wrong + ' 次</span>' +
          (w.right ? '<span>对 ' + w.right + ' 次</span>' : '') +
          '<span class="streak-chip">连对 ' + (w.streak || 0) + '/' + MASTER_STREAK + '</span>' +
          '<span>上次作答：' + esc(w.lastPicked || '—') + '</span></div>' +
          '<div class="stem">' + esc(q.stem) + '</div>';
        if (open) {
          html += Object.keys(q.opts).sort().map(L =>
            '<div class="line">' + esc(L) + '. ' + esc(q.opts[L]) +
            (L === q.ans ? ' <span style="color:var(--ok);font-weight:700">' + ico('check-circle', 'sm') + ' 正确答案</span>' : '') + '</div>').join('') +
            '<div class="exp"><b>解析：</b>' + esc(explainOf(q) || '暂无解析') + '</div>';
        }
        html += '<div class="acts"><button data-act="detail">' + (open ? '收起详情' : '查看详情') + '</button>' +
          '<button data-act="redo">' + ico('redo', 'sm') + ' 重做这题</button>' +
          '<button data-act="fav">' + favLabel(!!FAV[q.id]) + '</button>' +
          '<button data-act="remove">' + ico('trash', 'sm') + ' 移出错题本</button></div>';
        card.innerHTML = html;
        card.querySelector('[data-act="detail"]').onclick = () => { state.expanded[q.id] = !open; renderWrongBook(); };
        card.querySelector('[data-act="redo"]').onclick = () => startRedo([q], '单题重做', q.subject);
        card.querySelector('[data-act="fav"]').onclick = () => { toggleFav(q.id); renderWrongBook(); };
        card.querySelector('[data-act="remove"]').onclick = () => {
          delete WRONG[q.id]; saveJson(LS_WRONG, WRONG); renderWrongBook(); renderHome(); toast('已移出错题本');
        };
        box.appendChild(card);
      });
    });
  }

  function renderFavorite() {
    const all = Object.keys(FAV).map(questionById).filter(Boolean);
    const tabBox = $('favTabs'); tabBox.innerHTML = '';
    bankTabs(state.favTab, all, n => { state.favTab = n; renderFavorite(); }).forEach(b => tabBox.appendChild(b));
    const list = state.favTab === 'all' ? all : all.filter(q => q.subject === state.favTab);
    $('favChip').textContent = (state.favTab === 'all' ? '' : state.favTab + ' · ') + list.length + ' 道收藏';
    const box = $('favList'); box.innerHTML = '';
    if (!list.length) { emptyState(box, '收藏夹是空的', '答题、背题或搜索时点「收藏」，题目就会按题库收进这里。'); return; }
    const groups = {};
    list.forEach(q => { (groups[q.subject] || (groups[q.subject] = [])).push(q); });
    Object.keys(groups).forEach(name => {
      const head = document.createElement('h3'); head.className = 'section-title'; head.style.marginTop = '.8rem';
      head.textContent = name + '（' + groups[name].length + '）'; box.appendChild(head);
      groups[name].forEach(q => {
        const card = document.createElement('div'); card.className = 'wq-card';
        card.innerHTML = '<div class="head"><span class="tag">' + esc(chapterOf(q)) + '</span>' +
          (WRONG[q.id] ? '<span class="wcnt">错题 · 错 ' + WRONG[q.id].wrong + ' 次</span>' : '') + '</div>' +
          '<div class="stem">' + esc(q.stem) + '</div>' +
          Object.keys(q.opts).sort().map(L =>
            '<div class="line">' + esc(L) + '. ' + esc(q.opts[L]) +
            (L === q.ans ? ' <span style="color:var(--ok);font-weight:700">' + ico('check-circle', 'sm') + ' 正确答案</span>' : '') + '</div>').join('') +
          '<div class="exp"><b>解析：</b>' + esc(explainOf(q) || '暂无解析') + '</div>' +
          '<div class="acts"><button data-act="recite">' + ico('book-open', 'sm') + ' 背这题</button>' +
          '<button data-act="redo">' + ico('redo', 'sm') + ' 重做</button><button data-act="fav">' + favLabel(true) + '</button></div>';
        card.querySelector('[data-act="recite"]').onclick = () => {
          state.recite.subject = q.subject; state.recite.chapter = chapterOf(q); state.recite.wrongOnly = false;
          refreshRecite();
          const idx = state.recite.list.findIndex(x => x.id === q.id);
          if (idx >= 0) { state.recite.i = idx; renderRecite(); }
          show('recite');
        };
        card.querySelector('[data-act="redo"]').onclick = () => startRedo([q], '单题重做', q.subject);
        card.querySelector('[data-act="fav"]').onclick = () => { toggleFav(q.id); renderFavorite(); };
        box.appendChild(card);
      });
    });
  }

  // 分题库重做入口：每个题库单独开练，不把不同题库混在一起
  function renderRedoPick() {
    const all = wrongQuestions();
    const names = bankNames().filter(n => all.some(q => q.subject === n));
    $('redoPickChip').textContent = all.length + ' 道错题 · ' + names.length + ' 个题库';
    const grid = $('redoPickGrid'); grid.innerHTML = '';
    if (!names.length) {
      emptyState(grid, '暂无错题可重做', '练习答错后，错题会按题库收录；连对 2 次自动移出。');
      return;
    }
    names.forEach(name => {
      const qs = all.filter(q => q.subject === name);
      const maxWrong = Math.max.apply(null, qs.map(q => WRONG[q.id].wrong || 0));
      const b = document.createElement('button');
      b.className = 'subject-card';
      b.dataset.tone = name === MKT ? 'mkt' : name === ENG ? 'eng' : name === MARX ? 'marx' : 'custom';
      const icon = name === MARX ? 'book-mark' : name === MKT ? 'chart' : name === ENG ? 'globe' : 'library';
      b.innerHTML = '<span class="enter">' + ico('arrow-right', 'sm') + '</span>' +
        '<span class="ico-badge">' + ico(icon) + '</span>' +
        '<span class="subject-body"><span class="name">' + esc(name) + '</span>' +
        '<span class="desc">' + qs.length + ' 道错题待重做 · 单题最多错 ' + maxWrong + ' 次</span>' +
        '<span class="bar"><i style="width:' + Math.min(100, Math.round(qs.length / Math.max(1, all.length) * 100)) + '%"></i></span>' +
        '<span class="foot"><span>连续答对 2 次移出</span><span>进入重做 →</span></span></span>';
      b.onclick = () => startRedo(qs.slice().sort((a, c) => (WRONG[c.id].wrong || 0) - (WRONG[a.id].wrong || 0)),
        '重做错题 · ' + name, name);
      grid.appendChild(b);
    });
  }
  function renderRedoTabs() {
    const box = $('redoTabs'); box.innerHTML = '';
    const all = wrongQuestions();
    const names = bankNames().filter(n => all.some(q => q.subject === n));
    if (!names.length) return;
    names.forEach(n => {
      const qs = all.filter(q => q.subject === n);
      const b = document.createElement('button');
      b.className = 'btn' + (n === state.redo.tab ? ' primary' : '');
      b.textContent = n + ' ' + qs.length;
      b.onclick = () => startRedo(qs.slice().sort((a, c) => (WRONG[c.id].wrong || 0) - (WRONG[a.id].wrong || 0)),
        '重做错题 · ' + n, n);
      box.appendChild(b);
    });
  }
  function startRedo(list, banner, tab) {
    if (!list || !list.length) { toast('暂无错题可重做'); return; }
    state.redo = { list: list.slice(), i: 0, answers: {}, banner: banner || '错题重做',
      tab: tab || 'all', autoTimer: null, lastFx: null };
    $('redoView').querySelector('.mode-banner span').textContent = banner + ' · 连对 ' + MASTER_STREAK + ' 次自动移出错题本';
    renderRedoTabs();
    show('redo');
    renderRedo();
  }
  function handleRedoPick(L) {
    const rd = state.redo;
    const q = rd.list[rd.i];
    if (!q || !q.opts[L] || rd.answers[q.id]) return;
    rd.answers[q.id] = L;
    const res = recordAnswer(q, L, undefined, true);
    rd.lastFx = { id: q.id, streak: res.streak, becameMastered: res.becameMastered };
    renderRedo();
    if (L === q.ans && state.setup.autoNext) {
      if (rd.autoTimer) clearTimeout(rd.autoTimer);
      rd.autoTimer = setTimeout(() => {
        rd.autoTimer = null;
        if (state.view !== 'redo' || state.redo !== rd || rd.answers[q.id] !== L) return;
        if (rd.i < rd.list.length - 1) { rd.i++; renderRedo(); }
      }, 620);
    }
  }
  function renderRedo() {
    const { list, i, answers } = state.redo;
    if (!list.length) { emptyState($('redoOpts'), '暂无错题', '错题本为空时无需重做。'); return; }
    const q = list[i];
    const ans = answers[q.id];
    const revealed = !!ans;
    const ok = revealed && ans === q.ans;
    $('redoProgress').textContent = (i + 1) + ' / ' + list.length;
    const rightN = Object.keys(answers).filter(id => {
      const item = list.find(x => x.id === id);
      return item && answers[id] === item.ans;
    }).length;
    $('redoStat').textContent = '已重做 ' + Object.keys(answers).length + ' · 答对 ' + rightN;
    $('redoBar').style.width = ((i + 1) / list.length * 100) + '%';
    $('redoTag').textContent = chapterOf(q);
    $('redoNo').textContent = q.subject + ' · 第 ' + q.no + ' 题';
    $('redoStem').textContent = q.stem;
    renderOpts($('redoOpts'), q, {
      picked: ans, reveal: revealed, locked: revealed,
      onPick: handleRedoPick
    });
    const fb = $('redoFeedback');
    if (revealed) {
      fb.hidden = false; fb.className = 'feedback ' + (ok ? 'ok' : 'bad');
      showFeedback(fb, q, ok);
      const fx = state.redo.lastFx && state.redo.lastFx.id === q.id ? state.redo.lastFx : null;
      if (ok && fx) {
        const mb = document.createElement('span');
        mb.className = 'streak-chip'; mb.id = 'redoMasterBtn';
        mb.innerHTML = ico('sparkle', 'sm') + (fx.becameMastered
          ? ' 连对 ' + MASTER_STREAK + ' 次，已移出错题本'
          : ' 连对 ' + fx.streak + ' / ' + MASTER_STREAK + ' 次移出错题本');
        fb.appendChild(mb);
      }
    } else fb.hidden = true;
    $('redoPrevBtn').disabled = i === 0;
    $('redoNextBtn').textContent = i === list.length - 1 ? '完成重做' : '下一题';
    if (state.drawer.mode === 'redo') refreshDrawer();
  }
  function finishRedo() {
    const { list, answers } = state.redo;
    const right = list.filter(q => answers[q.id] === q.ans).length;
    addHistory({ subject: state.redo.tab === 'all' ? '错题重做' : state.redo.tab,
      mode: '重做', total: list.length, correct: right });
    toast('重做完成：答对 ' + right + ' / ' + list.length);
    renderWrongBook(); renderHome(); show('wrong');
  }

  /* ============ 背题模式：科目与题型动态生成 ============ */
  function buildReciteList() {
    const { subject, chapter, wrongOnly } = state.recite;
    return allQuestions().filter(q => {
      if (subject !== 'all' && q.subject !== subject) return false;
      if (chapter !== 'all' && chapterOf(q) !== chapter) return false;
      if (wrongOnly && !WRONG[q.id]) return false;
      return true;
    });
  }
  function renderReciteFilters() {
    const box = $('reciteFilters'); box.innerHTML = '';
    const make = (label, items, current, onPick) => {
      const wrap = document.createElement('span');
      wrap.style.display = 'inline-flex'; wrap.style.alignItems = 'center'; wrap.style.gap = '.35rem';
      wrap.innerHTML = '<span class="muted">' + label + '</span>';
      const sub = document.createElement('div'); sub.className = 'seg';
      seg(sub, items, current, onPick);
      wrap.appendChild(sub); box.appendChild(wrap);
    };
    make('题库', ['all'].concat(bankNames()).map(n => ({ label: n === 'all' ? '全部' : n, value: n })),
      state.recite.subject, v => {
        state.recite.subject = v; state.recite.chapter = 'all'; state.recite.i = 0; refreshRecite();
      });
    const chs = state.recite.subject === 'all' ? [] : chaptersOf(state.recite.subject);
    if (chs.length) {
      make('题型', ['all'].concat(chs).map(c => ({ label: c === 'all' ? '全部' : c, value: c })),
        state.recite.chapter, v => { state.recite.chapter = v; state.recite.i = 0; refreshRecite(); });
    }
    const only = document.createElement('button');
    only.className = 'btn' + (state.recite.wrongOnly ? ' primary' : '');
    only.innerHTML = (state.recite.wrongOnly ? ico('check-circle', 'sm') + ' ' : '') + '只看错题';
    only.onclick = () => { state.recite.wrongOnly = !state.recite.wrongOnly; state.recite.i = 0; refreshRecite(); };
    box.appendChild(only);
  }
  function refreshRecite() {
    state.recite.list = buildReciteList();
    if (state.recite.i >= state.recite.list.length) state.recite.i = 0;
    renderReciteFilters();
    renderRecite();
  }
  function renderRecite() {
    const { list, i } = state.recite;
    if (!list.length) {
      $('reciteProgress').textContent = '0 / 0';
      $('reciteStem').textContent = ''; $('reciteOpts').innerHTML = ''; $('reciteAnswer').innerHTML = '';
      emptyState($('reciteOpts'), '没有符合条件的题目', '换个筛选条件试试。');
      $('recitePrevBtn').disabled = true; $('reciteNextBtn').disabled = true;
      if (state.drawer.mode === 'recite') closeDrawer();
      return;
    }
    const q = list[i];
    $('reciteProgress').textContent = (i + 1) + ' / ' + list.length;
    $('reciteStat').textContent = WRONG[q.id] ? ('错题 · 错 ' + WRONG[q.id].wrong + ' 次') : '未错题';
    $('reciteBar').style.width = ((i + 1) / list.length * 100) + '%';
    $('reciteTag').textContent = chapterOf(q) + ' · 背题';
    $('reciteNo').textContent = q.subject + ' · 第 ' + q.no + ' 题';
    $('reciteStem').textContent = q.stem;
    renderOpts($('reciteOpts'), q, { picked: q.ans, reveal: false, locked: true });
    const exp = explainOf(q);
    const pname = (API_PRESETS[API.provider] || {}).name || 'AI';
    $('reciteAnswer').innerHTML = '<div><b>正确答案：</b><span class="ans">' +
      esc(q.ans) + '. ' + esc(q.opts[q.ans]) + '</span></div>' +
      '<div class="exp" id="reciteExpBox" data-qid="' + esc(q.id) + '"><b>解析：</b>' +
      esc(exp || '暂无解析') + '</div>';
    // 已接入 API 且本题无自带/缓存解析时，自动生成并回填（切题不串解析）
    if (!exp && apiReady()) {
      const slot = $('reciteExpBox');
      const fillReciteAI = () => {
        slot.innerHTML = '<b>解析：</b>' + ico('sparkle', 'sm') + ' 正在生成 ' + esc(pname) + ' 解析…';
        askAIExplain(q).then(aiText => {
          if (slot.isConnected && slot.dataset.qid === q.id) {
            slot.innerHTML = '<b>' + esc(pname) + ' 解析：</b>' + esc(aiText);
          }
        }).catch(err => {
          if (slot.isConnected && slot.dataset.qid === q.id) {
            slot.innerHTML = '<b>AI 解析生成失败：</b>' + esc(apiErrorText(err)) +
              ' <button class="btn small" type="button" id="reciteAiRetryBtn">重试</button>';
            const retry = slot.querySelector('#reciteAiRetryBtn');
            if (retry) retry.onclick = fillReciteAI;
          }
        });
      };
      fillReciteAI();
    }
    $('recitePrevBtn').disabled = i === 0;
    $('reciteNextBtn').disabled = i === list.length - 1;
    syncFavButtons();
    if (state.drawer.mode === 'recite') refreshDrawer();
  }

  /* ============ AI 接口：解析生成与图片识别 ============ */
  const AI_PENDING = {};
  function apiReady() {
    return !!(API.key && (API.base || '').trim() && (API.model || '').trim());
  }
  function apiErrorText(e) {
    const msg = String((e && typeof e.message === 'string' && e.message.trim()) || (typeof e === 'string' ? e : '') || '');
    const status = e && e.status;
    // 已格式化过的错误再次进入时直接原样返回，避免提示文案重复拼接
    if (status && msg.indexOf('（HTTP ' + status + '）') >= 0) return msg;
    const detail = msg && !/^(Failed to fetch|NetworkError|Load failed|AbortError|timeout)/i.test(msg)
      ? '：' + String(msg).replace(/\s+/g, ' ').slice(0, 180) : '';
    if (status === 401 || status === 403) return '密钥无效或无权访问（HTTP ' + status + '），请检查 API Key、所属项目权限与 IP 白名单' + detail;
    if (status === 404) {
      if (/ModelNotOpen|not activated|开通/i.test(msg)) return '该模型尚未开通（HTTP 404），请先到火山方舟控制台「开通管理」开通对应模型服务';
      return '接口或模型不存在（HTTP 404），Base URL 填 https://ark.cn-beijing.volces.com/api/v3，模型名请到方舟控制台复制 Model ID 或推理接入点 ep-xxx' + detail;
    }
    if (status === 429) return '请求过于频繁或额度不足（HTTP 429），稍后再试';
    if (status >= 500) return '服务商暂时不可用（HTTP ' + status + '）';
    if (/Failed to fetch|NetworkError|Load failed|AbortError|timeout/i.test(msg)) {
      return '网络不可达或请求超时：请确认本机能直连该接口域名（如 api.openai.com 在境内通常不可直连），或改用国内兼容接口';
    }
    return msg || '未知错误';
  }
  async function chatCompletion(messages, extra) {
    if (!API.key) throw new Error('尚未填写 API Key');
    const base = (API.base || '').trim().replace(/\/+$/, '');
    if (!base) throw new Error('尚未填写 API Base URL');
    if (!/^https?:\/\//i.test(base)) throw new Error('API Base URL 必须以 http:// 或 https:// 开头');
    if (!(API.model || '').trim()) throw new Error('尚未填写模型名称');
    const url = base.endsWith('/chat/completions') ? base : base + '/chat/completions';
    const body = Object.assign({ model: API.model.trim(), messages }, extra || {});
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 25000) : null;
    let res;
    try {
      res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + API.key },
        body: JSON.stringify(body),
        signal: ctrl ? ctrl.signal : undefined
      });
    } catch (e) {
      const err = new Error(apiErrorText(e));
      err.isNetwork = true;
      throw err;
    } finally {
      if (timer) clearTimeout(timer);
    }
    if (!res.ok) {
      let detail = '';
      try { const j = await res.json(); detail = (j.error && j.error.message) || j.message || ''; } catch (_) {}
      const err = new Error(apiErrorText({ status: res.status, message: detail }));
      err.status = res.status;
      throw err;
    }
    const json = await res.json();
    const content = json.choices && json.choices[0] && json.choices[0].message
      ? json.choices[0].message.content : '';
    if (Array.isArray(content)) {
      return content.map(c => (typeof c === 'string' ? c : c.text || '')).join('');
    }
    return typeof content === 'string' ? content : '';
  }
  function askAIExplain(q) {
    if (AI_EXPLAIN[q.id]) return Promise.resolve(AI_EXPLAIN[q.id]);
    if (AI_PENDING[q.id]) return AI_PENDING[q.id];
    const opts = Object.keys(q.opts).sort().map(k => k + '. ' + q.opts[k]).join('\n');
    AI_PENDING[q.id] = chatCompletion([
      { role: 'system', content: '你是严谨的考试辅导老师。用简洁中文给出这道题的解析，说明为什么选正确答案，120 字以内，不要编造题干之外的知识点。' },
      { role: 'user', content: '题目：' + q.stem + '\n' + opts + '\n正确答案：' + q.ans + '. ' + q.opts[q.ans] }
    ]).then(text => {
      if (text && text.trim()) {
        AI_EXPLAIN[q.id] = text.trim();
        saveJson(LS_AI_EXPLAIN, AI_EXPLAIN);
        return AI_EXPLAIN[q.id];
      }
      throw new Error('模型返回了空内容');
    }).finally(() => { delete AI_PENDING[q.id]; });
    return AI_PENDING[q.id];
  }
  let lastModelErr = '';
  function pickRecommendedModel(prov, ids) {
    const clean = (ids || []).filter(id => !/(embed|whisper|tts|dall-e|moderation|rerank|audio|image|transcribe|seedance|seedream|seed3d|hitem3d|hyper3d|character|translation|smart-router)/i.test(id));
    const pool = clean.length ? clean : (ids || []);
    const pref = {
      doubao: [/mini/i, /lite/i, /turbo/i],
      deepseek: [/^deepseek-chat$/],
      qwen: [/^qwen-plus$/],
      chatgpt: [/gpt-4o-mini/i],
      moonshot: [/^moonshot-v1-8k$/],
      glm: [/^glm-4-flash$/],
      siliconflow: [/Qwen2\.5-7B-Instruct/i, /DeepSeek-V3/i],
      openrouter: [/openai\/gpt-4o-mini/i],
      groq: [/llama-3\.3-70b-versatile/i]
    }[prov] || [];
    for (const re of pref) {
      const hit = pool.find(id => re.test(id));
      if (hit) return hit;
    }
    return pool[0] || '';
  }
  async function fetchModelList(silent) {
    const base = $('apiBase').value.trim().replace(/\/+$/, '').replace(/\/chat\/completions$/i, '');
    const key = $('apiKey').value.trim();
    const box = $('apiStatus');
    lastModelErr = '';
    if (!/^https?:\/\//i.test(base)) {
      lastModelErr = '请先填写正确的 API Base URL';
      if (!silent) { box.textContent = lastModelErr; toast(lastModelErr); }
      return null;
    }
    if (!key) {
      lastModelErr = '请先填写 API Key';
      if (!silent) { box.textContent = lastModelErr; toast(lastModelErr); }
      return null;
    }
    if (!silent) box.textContent = '读取模型列表…';
    const url = base.endsWith('/models') ? base : base + '/models';
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 15000) : null;
    try {
      const res = await fetch(url, {
        headers: { 'Authorization': 'Bearer ' + key },
        signal: ctrl ? ctrl.signal : undefined
      });
      if (!res.ok) {
        let detail = '';
        try { const j = await res.json(); detail = (j.error && j.error.message) || j.message || ''; } catch (_) {}
        throw new Error(apiErrorText({ status: res.status, message: detail }));
      }
      const j = await res.json();
      const arr = Array.isArray(j.data) ? j.data : (Array.isArray(j.models) ? j.models : []);
      const ids = [...new Set(arr.map(m => typeof m === 'string' ? m : (m && (m.id || m.name || m.model)))
        .filter(x => typeof x === 'string' && x.trim()))];
      if (!ids.length) throw new Error('接口未返回模型列表');
      if (!silent) {
        box.textContent = '已读取 ' + ids.length + ' 个模型，已自动填入推荐模型，可手动修改';
        toast(box.textContent);
      }
      return ids;
    } catch (e) {
      lastModelErr = apiErrorText(e);
      if (!silent) {
        box.textContent = '读取模型列表失败：' + lastModelErr + '（将使用推荐模型，也可手动填写）';
        toast('读取模型列表失败：' + lastModelErr);
      }
      return null;
    } finally { if (timer) clearTimeout(timer); }
  }
  function keyProviderHints(key) {
    const order = [];
    const push = (...ids) => ids.forEach(id => {
      if (API_PRESETS[id] && order.indexOf(id) < 0) order.push(id);
    });
    // 火山方舟新 Key 以 ark- 开头，专属前缀只探测方舟，避免把 Key 发往别家导致误报 401
    if (/^ark-/i.test(key)) return ['doubao'];
    if (/^sk-or-v1-/i.test(key)) push('openrouter');
    if (/^gsk_/i.test(key)) push('groq');
    if (/^sk-proj-|^sk-svcacct-/i.test(key)) push('chatgpt');
    if (/^(sk-)?[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(key)) push('doubao', 'qwen');
    if (/^sk-[0-9a-f]{32}$/i.test(key)) push('deepseek');
    if (/^sk-[0-9a-f]{48}$/i.test(key)) push('moonshot');
    if (/^\d{16,}\.[A-Za-z0-9]{16,}$/.test(key)) push('glm');
    if (/^eyJ[A-Za-z0-9_-]+\./.test(key)) push('glm', 'doubao');
    API_PROBE_ORDER.forEach(id => push(id));
    return order;
  }
  function fetchWithTimeout(url, init, ms) {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), ms) : null;
    return fetch(url, Object.assign({}, init, ctrl ? { signal: ctrl.signal } : {}))
      .finally(() => { if (timer) clearTimeout(timer); });
  }
  async function probeModelList(base, key, ms) {
    try {
      const res = await fetchWithTimeout(base.replace(/\/+$/, '') + '/models',
        { headers: { 'Authorization': 'Bearer ' + key } }, ms || 5000);
      let detail = '';
      if (!res.ok) {
        try { const j = await res.json(); detail = (j.error && j.error.message) || j.message || ''; } catch (_) {}
        return { ok: false, status: res.status, detail, ids: [] };
      }
      const j = await res.json();
      const arr = Array.isArray(j.data) ? j.data : (Array.isArray(j.models) ? j.models : []);
      const ids = [...new Set(arr.map(m => typeof m === 'string' ? m : (m && (m.id || m.name || m.model)))
        .filter(x => typeof x === 'string' && x.trim()))];
      return { ok: ids.length > 0, status: res.status, detail: '', ids };
    } catch (e) { return { ok: false, status: 0, detail: apiErrorText(e), ids: [] }; }
  }
  async function probeChatAuth(base, key, model, ms) {
    try {
      const res = await fetchWithTimeout(base.replace(/\/+$/, '') + '/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key },
        body: JSON.stringify({ model, messages: [{ role: 'user', content: '只回复 OK' }] })
      }, ms || 7000);
      let detail = '';
      try { const j = await res.json(); detail = (j.error && j.error.message) || j.message || ''; } catch (_) {}
      return { ok: res.ok, status: res.status, detail };
    } catch (e) { return { ok: false, status: 0, detail: apiErrorText(e) }; }
  }
  async function identifyProvider(key, onlyId) {
    const order = onlyId && API_PRESETS[onlyId]
      ? [onlyId, ...keyProviderHints(key).filter(id => id !== onlyId)]
      : keyProviderHints(key);
    const results = await Promise.all(order.map(async id => ({ id, ...(await probeModelList(API_PRESETS[id].base, key)) })));
    const listHit = results.find(r => r.ok && r.ids.length);
    if (listHit) return { id: listHit.id, ids: listHit.ids, via: 'models' };
    // /models 受跨域限制的服务商，改用最小对话请求验证 Key 并补全推荐模型
    const fallback = order.filter(id => {
      const r = results.find(x => x.id === id);
      return !r || r.status === 0 || r.status === 404 || r.status >= 500;
    }).slice(0, 4);
    for (const id of fallback) {
      const p = API_PRESETS[id];
      const r = await probeChatAuth(p.base, key, p.model);
      if (r.ok) return { id, ids: [], model: p.model, via: 'chat' };
      if (r.status === 404 && /(model|模型)/i.test(r.detail)) return { id, ids: [], model: p.model, via: 'model-missing' };
    }
    const authErr = results.find(r => r.status === 401 || r.status === 403);
    return { error: authErr ? apiErrorText(authErr) : '' };
  }
  let detectRun = 0;
  async function autoDetectApi(auto) {
    const key = $('apiKey').value.trim();
    const box = $('apiStatus');
    const run = ++detectRun;
    if (!key) { box.textContent = '请先填写 API Key，再点「检测并补全」'; if (!auto) toast(box.textContent); return; }
    const isCustom = $('apiProvider').value === 'custom';
    box.textContent = auto ? '正在根据 API Key 自动识别…' : '正在检测接口…';
    const hit = await identifyProvider(key, isCustom ? null : $('apiProvider').value);
    if (run !== detectRun) return;
    if (!hit || !hit.id) {
      box.textContent = (hit && hit.error ? hit.error + '；' : '') +
        '未能自动识别服务商，请检查 Key，或手动填写 Base URL';
      if (!auto) toast(box.textContent);
      return;
    }
    const p = API_PRESETS[hit.id];
    const base = p.base;
    $('apiProvider').value = hit.id;
    $('apiBase').value = base;
    if (hit.ids && hit.ids.length) {
      const rec = pickRecommendedModel(hit.id, hit.ids) || p.model;
      $('apiModel').value = rec;
      box.textContent = (auto ? '已自动识别 · ' : '检测成功 · ') + p.name + ' · 已补全 Base URL 与模型' + (auto ? '（点「保存配置」生效）' : '');
    } else {
      $('apiModel').value = hit.model || '';
      box.textContent = hit.model
        ? (auto ? '已自动识别 · ' : '检测成功 · ') + p.name + ' · 已补全 Base URL 与模型：' + hit.model + (auto ? '（点「保存配置」生效）' : '')
        : (auto ? '已识别 · ' : '检测成功 · ') + p.name + ' · Base URL 已补全，请手动填写模型名称';
    }
    toast(box.textContent);
  }
  function fillApiForm() {
    $('apiProvider').value = API.provider || 'doubao';
    const p = API_PRESETS[$('apiProvider').value] || API_PRESETS.doubao;
    // 旧预设 doubao-1.5-* 与带 LTS 后缀的旧模型已下线，自动迁移到当前有效 Model ID
    if ($('apiProvider').value === 'doubao' && /^doubao-1\.5-|^doubao-seed-2-0-(mini|lite)-260428LTS$/i.test((API.model || '').trim())) {
      API.model = p.model;
      saveJson(LS_API, API);
    }
    $('apiBase').value = API.base || p.base;
    $('apiModel').value = API.model || p.model;
    $('apiKey').value = API.key || '';
    $('apiStatus').textContent = apiReady()
      ? '已配置 · ' + (p.name || '自定义接口')
      : (API.key ? '待补全 Base URL / 模型名' : '未配置');
  }

  /* ============ 纯前端 ZIP（store 模式，按题库建文件夹） ============ */
  const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let j = 0; j < 8; j++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
      t[i] = c >>> 0;
    }
    return t;
  })();
  function crc32(bytes) {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  function buildZip(files) {
    const enc = new TextEncoder();
    const parts = [], central = [];
    let offset = 0;
    files.forEach(f => {
      const name = enc.encode(f.name), data = enc.encode(f.content), crc = crc32(data);
      const local = new Uint8Array(30 + name.length);
      const lv = new DataView(local.buffer);
      lv.setUint32(0, 0x04034b50, true); lv.setUint16(4, 20, true); lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true); lv.setUint16(10, 0, true); lv.setUint16(12, 0, true);
      lv.setUint32(14, crc, true); lv.setUint32(18, data.length, true); lv.setUint32(22, data.length, true);
      lv.setUint16(26, name.length, true); lv.setUint16(28, 0, true);
      local.set(name, 30);
      parts.push(local, data);
      const cd = new Uint8Array(46 + name.length);
      const cv = new DataView(cd.buffer);
      cv.setUint32(0, 0x02014b50, true); cv.setUint16(4, 20, true); cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true); cv.setUint16(10, 0, true); cv.setUint16(12, 0, true);
      cv.setUint16(14, 0, true); cv.setUint32(16, crc, true);
      cv.setUint32(20, data.length, true); cv.setUint32(24, data.length, true);
      cv.setUint16(28, name.length, true); cv.setUint16(30, 0, true); cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true); cv.setUint16(36, 0, true); cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      cd.set(name, 46); central.push(cd);
      offset += local.length + data.length;
    });
    const cdSize = central.reduce((n, c) => n + c.length, 0);
    const end = new Uint8Array(22);
    const ev = new DataView(end.buffer);
    ev.setUint32(0, 0x06054b50, true); ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true); ev.setUint32(12, cdSize, true);
    ev.setUint32(16, offset, true);
    return new Blob(parts.concat(central, [end]), { type: 'application/zip' });
  }
  function safeName(s) { return String(s || '未命名').replace(/[\\/:*?"<>|]/g, '_').trim() || '未命名'; }
  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }
  function downloadJson(data, filename) {
    downloadBlob(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }), filename);
  }
  function csvCell(v) {
    const s = String(v == null ? '' : v);
    return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function toCsv(rows) {
    return '\uFEFF' + rows.map(r => r.map(csvCell).join(',')).join('\r\n') + '\r\n';
  }
  function downloadCsv(rows, filename) {
    downloadBlob(new Blob([toCsv(rows)], { type: 'text/csv;charset=utf-8' }), filename);
  }
  const CSV_EXPORT_HEAD = ['题库', '题型', '题干', 'A', 'B', 'C', 'D', '答案', '解析'];
  function questionCsvRow(q, extra) {
    return [q.subject, chapterOf(q), q.stem, q.opts.A || '', q.opts.B || '',
      q.opts.C || '', q.opts.D || '', q.ans, q.explain || ''].concat(extra || []);
  }
  function exportBanksCsv(names, filename) {
    const qs = allQuestions().filter(q => names.indexOf(q.subject) >= 0);
    if (!qs.length) { toast('所选题库暂无题目可导出'); return; }
    const rows = [CSV_EXPORT_HEAD].concat(qs.map(q => questionCsvRow(q)));
    downloadCsv(rows, filename);
    toast('已导出 ' + qs.length + ' 道题到 CSV');
  }
  function exportBanks(names, zipName) {
    const files = names.map(n => {
      const qs = allQuestions().filter(q => q.subject === n);
      const dir = safeName(n);
      return { name: dir + '/' + dir + '.json', content: JSON.stringify(qs, null, 2) };
    });
    downloadBlob(buildZip(files), zipName);
    toast('已导出 ' + names.length + ' 个题库文件夹');
  }

  /* ============ 导入：文字 / JSON / 图片 OCR ============ */
  function hideManualCombos() {
    $('mSubjOneList').hidden = true;
    $('mChapterOneList').hidden = true;
    document.querySelectorAll('.field.combo-open').forEach(f => f.classList.remove('combo-open'));
  }
  function paintManualCombo(inputId, listId, items) {
    const box = $(listId);
    box.innerHTML = '';
    if (!items.length) {
      box.hidden = true;
      const f0 = box.closest('.field');
      if (f0) f0.classList.remove('combo-open');
      return;
    }
    items.forEach(it => {
      const isNew = typeof it === 'string' && it.indexOf('__NEW__') === 0;
      const val = isNew ? it.slice('__NEW__'.length) : it;
      const d = document.createElement('div');
      d.className = 'combo-item' + (isNew ? ' combo-new' : '');
      d.textContent = isNew ? '＋ 新建题型「' + val + '」' : val;
      d.onmousedown = e => {
        e.preventDefault();
        $(inputId).value = val;
        hideManualCombos();
        if (inputId === 'mSubjOne') {
          const ch = $('mChapterOne').value.trim();
          if (ch && chaptersOf(canonSubject(val)).indexOf(ch) < 0) $('mChapterOne').value = '';
        }
        syncManualForm();
        renderComboIfOpen();
      };
      box.appendChild(d);
    });
    box.hidden = false;
    const f = box.closest('.field');
    if (f) {
      document.querySelectorAll('.field.combo-open').forEach(x => { if (x !== f) x.classList.remove('combo-open'); });
      f.classList.add('combo-open');
    }
  }
  function renderSubjectCombo() {
    const q = $('mSubjOne').value.trim().toLowerCase();
    paintManualCombo('mSubjOne', 'mSubjOneList', bankNames().filter(n => !q || n.toLowerCase().indexOf(q) >= 0));
  }
  function renderChapterCombo() {
    const subj = canonSubject($('mSubjOne').value.trim());
    const list = subj ? chaptersOf(subj) : [];
    const q = $('mChapterOne').value.trim();
    const ql = q.toLowerCase();
    const hits = list.filter(n => !q || n.toLowerCase().indexOf(ql) >= 0);
    if (q && list.indexOf(q) < 0) hits.push('__NEW__' + q);
    paintManualCombo('mChapterOne', 'mChapterOneList', hits);
  }
  function renderComboIfOpen() {
    if (!$('mSubjOneList').hidden) renderSubjectCombo();
    if (!$('mChapterOneList').hidden) renderChapterCombo();
  }
  function syncManualForm() {
    if (!$('mAns').options || !$('mAns').options.length) {
      $('mAns').innerHTML = ['A', 'B', 'C', 'D']
        .map(x => '<option value="' + x + '">' + x + '</option>').join('');
    }
    const subj = canonSubject($('mSubjOne').value.trim());
    const chap = $('mChapterOne').value.trim();
    const ready = !!(subj && chap);
    $('mQuestionGate').classList.toggle('gate-locked', !ready);
    $('mGateTip').hidden = ready;
    $('mGateInfo').hidden = !ready;
    if (ready) $('mGateInfo').textContent = '当前归到：' + subj + ' · ' + chap;
  }
  const openCustomChapters = new Set();
  function renderManage() {
    const names = bankNames();
    renderComboIfOpen();
    syncManualForm();
    $('mExistingSubject').innerHTML = names.map(n => '<option value="' + esc(n) + '">' + esc(n) + '</option>').join('');
    $('mExportSubject').innerHTML = names.map(n => '<option value="' + esc(n) + '">' + esc(n) + '</option>').join('');
    const customNames = subjectNames(CUSTOM).filter(n => n !== MARX && n !== MKT && n !== ENG);
    $('mBankChip').textContent = customNames.length + ' 个自定义题库 · ' + CUSTOM.length + ' 题';
    const box = $('mCustomList'); box.innerHTML = '';
    if (!customNames.length) { emptyState(box, '还没有自定义题库', '导入 CSV / JSON / 文字或图片识别后，会自动出现在首页。'); return; }
    customNames.forEach(name => {
      const qs = CUSTOM.filter(q => q.subject === name);
      const row = document.createElement('div'); row.className = 'cbank-item';
      row.innerHTML = '<div><b>' + esc(name) + '</b> <span class="muted">' + qs.length + ' 题</span></div>';
      const acts = document.createElement('div'); acts.className = 'acts';
      const mk = (text, cls, fn) => {
        const b = document.createElement('button');
        b.className = 'btn ' + cls; b.textContent = text; b.onclick = fn; acts.appendChild(b);
      };
      mk('查看题型', '', () => {
        const open = !openCustomChapters.has(name);
        if (open) openCustomChapters.add(name); else openCustomChapters.delete(name);
        renderManage();
      });
      mk('刷题', 'primary', () => openSetup(name));
      mk('导出文件夹', '', () => exportBanks([name], safeName(name) + '.zip'));
      mk('删除', 'danger', () => {
        if (!confirm('确定删除自定义题库「' + name + '」的 ' + qs.length + ' 道题？')) return;
        CUSTOM = CUSTOM.filter(q => q.subject !== name);
        openCustomChapters.delete(name);
        saveJson(LS_CUSTOM, CUSTOM); renderManage(); renderHome(); toast('已删除');
      });
      row.appendChild(acts);
      if (openCustomChapters.has(name)) {
        const chs = chaptersOf(name);
        const detail = document.createElement('div'); detail.className = 'cbank-chapters';
        chs.forEach(ch => {
          const cnt = CUSTOM.filter(q => q.subject === name && chapterOf(q) === ch).length;
          const b = document.createElement('button');
          b.className = 'btn small';
          b.textContent = ch + '（' + cnt + ' 题）';
          b.onclick = () => openSetup(name, null, ch);
          detail.appendChild(b);
        });
        row.appendChild(detail);
      }
      box.appendChild(row);
    });
  }
  function targetSubject() {
    return $('mTargetMode').dataset.mode === 'existing'
      ? $('mExistingSubject').value : $('mSubject').value.trim();
  }
  function importItems(items) {
    const used = new Set(allQuestions().map(q => q.id));
    let added = 0;
    items.forEach(q => {
      const prefix = q.subject + '-' + (q.chapter || chapterOf(q)) + '-';
      let no = q.no;
      while (used.has(prefix + no)) no++;
      q.id = prefix + no; q.no = no;
      used.add(q.id); CUSTOM.push(q); added++;
    });
    saveJson(LS_CUSTOM, CUSTOM);
    renderManage(); renderHome();
    return added;
  }
  function normalizeImport(raw, fallbackSubject) {
    let rows = [];
    if (Array.isArray(raw)) rows = raw;
    else if (raw && typeof raw === 'object') {
      Object.keys(raw).forEach(k => {
        if (Array.isArray(raw[k])) raw[k].forEach(q => rows.push(Object.assign({ subject: k }, q)));
      });
    } else return { items: [], errs: ['顶层需为题目数组或「科目名: 题目数组」字典'] };
    const items = [], errs = [], counters = {};
    rows.forEach((r, idx) => {
      const subject = canonSubject((r && r.subject) || fallbackSubject || '');
      const stem = String((r && r.stem) || '').trim();
      if (!subject || !stem) { errs.push('第 ' + (idx + 1) + ' 条缺少题库或题干'); return; }
      const bank = r.bank === '判断' ? '判断' : '单选';
      const q = normalizeQ(Object.assign({}, r, { subject, bank }));
      if (!q) { errs.push('第 ' + (idx + 1) + ' 条选项或答案无效'); return; }
      const ck = subject + '-' + q.chapter;
      counters[ck] = (counters[ck] || 0) + 1;
      q.no = Number(r.no) > 0 ? Number(r.no) : counters[ck];
      items.push(q);
    });
    return { items, errs };
  }
  // 纯文本题目：按空行分块，支持「题干 / A. / B. / 答案：A / 解析：...」
  function parsePlainText(text, subject, chapter) {
    const blocks = text.trim().split(/\n\s*\n+/).filter(b => b.trim());
    const out = [];
    blocks.forEach(block => {
      const lines = block.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
      let stem = [], opts = {}, ans = '', explain = '';
      lines.forEach(line => {
        let m = /^([A-Z])[\.．、:：]\s*(.+)$/i.exec(line);
        if (m) { opts[m[1].toUpperCase()] = m[2].trim(); return; }
        m = /^(答案|正确答案)\s*[:：]\s*([A-Z])/i.exec(line);
        if (m) { ans = m[2].toUpperCase(); return; }
        m = /^(解析| explanation)\s*[:：]\s*(.+)/i.exec(line);
        if (m) { explain = m[2].trim(); return; }
        stem.push(line);
      });
      const s = stem.join(' ').trim();
      if (!s || !ans || !opts[ans]) return;
      out.push({ subject, chapter, stem: s, opts, ans, explain, bank: '单选' });
    });
    return out;
  }
  /* ============ CSV 导入：表头别名 / 无表头兜底 / UTF-8 与 GBK ============ */
  function normHeader(s) {
    return String(s || '').toLowerCase().replace(/[\s_\-\.\/\\:：()（）【】\[\]"'、,，]/g, '');
  }
  const CSV_ALIASES = {
    subject: ['题库', '题库名称', '所属题库', '科目', '科目名称', '学科', '课程', '分类', 'subject', 'bankname', 'bank', 'category'],
    chapter: ['题型', '题型范围', '题目类型', '题型分类', '题型模块', '章节', '章节名称', '章/节', '模块', 'type', 'qtype', 'questiontype', 'chapter', 'module'],
    stem: ['题干', '题目', '题目内容', '试题', '问题', '题面', 'stem', 'question', 'title', 'content'],
    A: ['a', '选项a', '选项a内容', 'a选项', 'a项', 'optiona', 'choicea'],
    B: ['b', '选项b', '选项b内容', 'b选项', 'b项', 'optionb', 'choiceb'],
    C: ['c', '选项c', '选项c内容', 'c选项', 'c项', 'optionc', 'choicec'],
    D: ['d', '选项d', '选项d内容', 'd选项', 'd项', 'optiond', 'choiced'],
    ans: ['答案', '正确答案', '参考答案', '标准答案', '答案选项', 'ans', 'answer', 'correctanswer', 'correct', 'key'],
    explain: ['解析', '答案解析', '题目解析', '详解', '说明', 'explain', 'explanation', 'analysis'],
    no: ['序号', '编号', '题号', 'no', 'num', 'number']
  };
  const CSV_KEY_OF = {};
  Object.keys(CSV_ALIASES).forEach(k => CSV_ALIASES[k].forEach(a => { CSV_KEY_OF[normHeader(a)] = k; }));
  // 无表头时按常见列顺序兜底（优先完整 9 列，再逐级减少前置分类列）
  const CSV_POSITIONAL = [
    ['subject', 'chapter', 'stem', 'A', 'B', 'C', 'D', 'ans', 'explain'],
    ['subject', 'stem', 'A', 'B', 'C', 'D', 'ans', 'explain'],
    ['chapter', 'stem', 'A', 'B', 'C', 'D', 'ans', 'explain'],
    ['stem', 'A', 'B', 'C', 'D', 'ans', 'explain'],
    ['stem', 'A', 'B', 'C', 'D', 'ans']
  ];
  function csvSplitRows(text) {
    const s = String(text || '').replace(/^\uFEFF/, '');
    const first = s.split(/\r?\n/).find(l => l.trim()) || '';
    const counts = { ',': 0, '\t': 0, ';': 0 };
    let q = false;
    for (let i = 0; i < first.length; i++) {
      const ch = first[i];
      if (ch === '"') { if (q && first[i + 1] === '"') i++; else q = !q; }
      else if (!q && ch in counts) counts[ch]++;
    }
    const top = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];
    const delim = counts[top] ? top : ',';
    const rows = [];
    let row = [], cell = '', inQ = false;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (inQ) {
        if (c === '"') {
          if (s[i + 1] === '"') { cell += '"'; i++; }
          else inQ = false;
        } else cell += c;
      } else if (c === '"' && !cell.trim()) {
        inQ = true; cell = '';
      } else if (c === delim) {
        row.push(cell.trim()); cell = '';
      } else if (c === '\r' || c === '\n') {
        if (c === '\r' && s[i + 1] === '\n') i++;
        row.push(cell.trim()); cell = '';
        if (row.some(x => x !== '')) rows.push(row);
        row = [];
      } else cell += c;
    }
    row.push(cell.trim());
    if (row.some(x => x !== '')) rows.push(row);
    return rows;
  }
  function csvOpt(v) {
    return String(v == null ? '' : v).trim().replace(/^[\(（]?[A-Da-d][\)）]?[\.．、:：]\s*/, '').trim();
  }
  function csvNormAns(raw, opts) {
    let v = String(raw == null ? '' : raw).trim()
      .replace(/^(正确答案|参考答案|标准答案|答案)\s*[:：]?\s*/i, '')
      .replace(/[Ａ-Ｚ]/g, c => String.fromCharCode(c.charCodeAt(0) - 65248))
      .toUpperCase().replace(/[\s\.．、:：()（）]/g, '');
    if (!v) return '';
    if (opts[v]) return v;
    if (/^(对|正确|是|√|✓|T|TRUE|YES)$/.test(v)) {
      return Object.keys(opts).find(k => /对|正确|是/.test(String(opts[k]))) || (opts.A ? 'A' : '');
    }
    if (/^(错|错误|否|×|✗|F|FALSE|NO)$/.test(v)) {
      return Object.keys(opts).find(k => /错|错误|否/.test(String(opts[k]))) || (opts.B ? 'B' : '');
    }
    // 答案栏填的是选项全文
    const keys = Object.keys(opts).filter(k => String(opts[k]).trim());
    const exact = keys.find(k => String(opts[k]).trim().toUpperCase() === v);
    if (exact) return exact;
    if (v.length >= 2) {
      const hit = keys.find(k => {
        const t = String(opts[k]).trim().toUpperCase();
        return t.indexOf(v) === 0 || v.indexOf(t) === 0;
      });
      if (hit) return hit;
    }
    return '';
  }
  function csvRowToQuestion(cells, map, fallbackSubject) {
    const get = k => map[k] != null && cells[map[k]] != null ? String(cells[map[k]]).trim() : '';
    const stem = get('stem');
    if (!stem) return null;
    const opts = {};
    ['A', 'B', 'C', 'D'].forEach(k => { const v = csvOpt(get(k)); if (v) opts[k] = v; });
    const ansRaw = get('ans').replace(/^(正确答案|参考答案|标准答案|答案)\s*[:：]?\s*/i, '');
    const judgeAns = /^(对|正确|是|√|✓|T|TRUE|YES|错|错误|否|×|✗|F|FALSE|NO)$/i.test(ansRaw);
    let bank = '单选';
    if (judgeAns && !Object.keys(opts).length) { opts.A = '对'; opts.B = '错'; bank = '判断'; }
    else if (judgeAns && Object.keys(opts).sort().join('') === 'AB' && /对|错|正确|错误/.test(opts.A + opts.B)) bank = '判断';
    const ans = csvNormAns(get('ans'), opts);
    if (!ans || !opts[ans]) return null;
    return {
      subject: canonSubject(get('subject') || fallbackSubject || ''),
      chapter: get('chapter') || (bank === '判断' ? '判断题' : '单选题'),
      bank, no: Number(get('no')) || 0,
      stem, opts, ans, explain: get('explain')
    };
  }
  function parseCsv(text, fallbackSubject) {
    const rows = csvSplitRows(text);
    if (!rows.length) return { items: [], errs: ['CSV 内容为空'] };
    const map = {}, mapped = [];
    rows[0].forEach((h, i) => {
      const key = CSV_KEY_OF[normHeader(h)];
      if (key && map[key] == null) { map[key] = i; mapped.push(key); }
    });
    let colMap, dataRows;
    if (mapped.length >= 2 && (map.stem != null || map.ans != null)) {
      colMap = map; dataRows = rows.slice(1);
    } else {
      const tpl = CSV_POSITIONAL.find(t => rows.some(r => r.length >= t.length));
      if (!tpl) return { items: [], errs: ['CSV 列数不足，无法识别题干与选项'] };
      colMap = {}; tpl.forEach((k, i) => { colMap[k] = i; });
      dataRows = rows;
    }
    const raw = [];
    let skipped = 0;
    dataRows.forEach(r => { const q = csvRowToQuestion(r, colMap, fallbackSubject); if (q) raw.push(q); else skipped++; });
    if (!raw.length) return { items: [], errs: ['CSV 未识别到有效题目：请确认表头「题库、题型、题干、A、B、C、D、答案、解析」，或直接按此列顺序粘贴数据'] };
    const res = normalizeImport(raw, fallbackSubject);
    if (skipped) res.errs.push('已跳过 ' + skipped + ' 条无效行');
    return res;
  }
  function parseImportText(text, subject) {
    const t = String(text || '').trim();
    if (!t) return { items: [], errs: ['内容为空'] };
    try {
      const data = JSON.parse(t);
      return normalizeImport(data, subject);
    } catch (e) {}
    const csv = parseCsv(t, subject);
    if (csv.items.length) return csv;
    if (!subject) return { items: [], errs: [csv.errs[0] || '纯文本导入需先填写或选择题库名称'] };
    const items = parsePlainText(t, subject, '').map(normalizeQ).filter(Boolean);
    return { items, errs: items.length ? [] : [csv.errs[0] || '无法识别题目，请使用 CSV / JSON 或「题干 / A. / 答案：A」格式'] };
  }
  async function recognizeImage(file) {
    let ocrErr = '';
    if (apiReady()) {
      try {
        const rd = new FileReader();
        const b64 = await new Promise((res, rej) => { rd.onload = () => res(String(rd.result || '').split(',')[1]); rd.onerror = rej; rd.readAsDataURL(file); });
        const text = await chatCompletion([
          { role: 'system', content: '你是题目识别助手。把图片中的题目完整转录为 JSON 数组，每项含 stem、opts(A/B/C/D)、ans、explain（没有则空字符串），尽可能忠实原文，只输出 JSON。' },
          { role: 'user', content: [
            { type: 'text', text: '识别这张题目图片，只输出 JSON 数组' },
            { type: 'image_url', image_url: { url: 'data:' + (file.type || 'image/png') + ';base64,' + b64 } }
          ] }
        ]);
        if (text && text.trim()) {
          return { ok: true, text: text.replace(/^```json\s*|\s*```$/g, '').trim(), from: 'AI 识别' };
        }
        ocrErr = '模型返回了空内容';
      } catch (e) { ocrErr = apiErrorText(e); }
    }
    if ('TextDetector' in window) {
      try {
        const bitmap = await createImageBitmap(file);
        const detector = new window.TextDetector();
        const blocks = await detector.detect(bitmap);
        const text = blocks.map(b => b.rawValue).filter(Boolean).join('\n');
        detector.close && detector.close();
        bitmap.close && bitmap.close();
        if (text.trim()) return { ok: true, text, from: '本机文字识别' };
      } catch (e) {}
    }
    return { ok: false, err: '图片识别失败' + (ocrErr ? '：' + ocrErr : '：未配置支持视觉的 AI 接口') +
      '。可在顶栏「设置」→「添加 API · AI 解析接口」填入支持视觉的模型（如豆包 / 千问 / ChatGPT）后重试，或直接粘贴文字。' };
  }

  /* ============ 断点续答会话 ============ */
  function saveSession() {
    if (state.view !== 'quiz' || !state.quiz.list.length) return;
    const q = state.quiz;
    saveJson(LS_SESSION, {
      mode: q.mode, subject: q.subject, chapter: q.chapter, bank: q.bank,
      count: q.count, minutes: q.minutes, shuffle: q.shuffle, instant: q.instant, weak: !!q.weak,
      ids: q.list.map(x => x.id), i: q.i, picked: q.picked, recorded: q.recorded,
      reveal: q.reveal, deadline: q.deadline, savedAt: Date.now()
    });
  }
  function clearSession() { localStorage.removeItem(LS_SESSION); }
  function checkResume() {
    const s = loadJson(LS_SESSION, null);
    if (!s || !Array.isArray(s.ids) || !s.ids.length) return;
    const list = s.ids.map(questionById).filter(Boolean);
    if (list.length !== s.ids.length) { clearSession(); return; }
    const subj = bankNames().indexOf(s.subject) >= 0 ? s.subject : (list[0] ? list[0].subject : bankNames()[0]);
    $('resumeTitle').textContent = s.mode === 'exam' ? '继续上次模拟考试？' : '继续上次练习？';
    $('resumeDesc').textContent = '检测到未完成的' + (s.weak ? '薄弱模块练习' : (s.mode === 'exam' ? '考试' : '练习')) +
      '：' + subj + (s.weak && s.chapter && s.chapter !== ALL_CHAPTER ? ' · ' + s.chapter : '') +
      '，第 ' + (s.i + 1) + ' / ' + list.length + ' 题，已答 ' +
      Object.keys(s.picked || {}).length + ' 题。继续将恢复原题位置与作答记录。';
    $('resumeMask').hidden = false;
    $('resumeContinueBtn').onclick = () => {
      $('resumeMask').hidden = true;
      state.quiz = {
        list, i: Math.min(s.i || 0, list.length - 1), picked: s.picked || {},
        recorded: s.recorded || {}, reveal: s.reveal || {}, instant: !!s.instant,
        timer: null, deadline: s.deadline || 0, mode: s.mode, subject: subj,
        chapter: s.chapter || ALL_CHAPTER, shuffle: !!s.shuffle, count: s.count || 'all',
        minutes: s.minutes || 60, weak: !!s.weak,
        autoNext: s.autoNext !== false, autoTimer: null
      };
      state.setup.mode = s.mode; state.setup.subject = s.subject;
      state.setup.chapter = s.chapter || ALL_CHAPTER;
      show('quiz'); renderQuiz();
      if (s.mode === 'exam') {
        state.quiz.deadline = s.deadline || Date.now();
        state.quiz.timer = setInterval(tickTimer, 1000);
        tickTimer();
      } else $('quizTimer').hidden = true;
      toast('已恢复上次进度');
    };
    $('resumeRestartBtn').onclick = () => {
      $('resumeMask').hidden = true;
      clearSession(); renderHome(); show('home');
    };
  }

  /* ============ 事件绑定 ============ */
  function bind() {
    $('navBack').onclick = () => {
      if (state.view === 'quiz') { saveSession(); renderHome(); }
      else if (state.view === 'result' || state.view === 'wrong' || state.view === 'redoPick' || state.view === 'redo'
        || state.view === 'fav' || state.view === 'recite' || state.view === 'setup') renderHome();
      else if (state.view === 'chapter' || state.view === 'settings') renderHome();
      else if (state.view === 'manage' || state.view === 'api' || state.view === 'update') { show('settings'); return; }
      show('home');
    };
    $('openReportBtn').onclick = () => { state.showReport = !state.showReport; renderHomeReport(); };
    $('searchInput').addEventListener('input', renderSearch);
    $('searchClearBtn').onclick = () => { $('searchInput').value = ''; renderSearch(); };
    $('quizFavBtn').onclick = () => {
      const q = state.quiz.list[state.quiz.i]; if (q) { toggleFav(q.id); syncFavButtons(); }
    };
    $('reciteFavBtn').onclick = () => {
      const q = state.recite.list[state.recite.i]; if (q) { toggleFav(q.id); syncFavButtons(); }
    };
    $('favReciteBtn').onclick = () => {
      const list = Object.keys(FAV).map(questionById).filter(Boolean);
      const target = state.favTab === 'all' ? list : list.filter(q => q.subject === state.favTab);
      if (!target.length) { toast('当前题库收藏夹是空的'); return; }
      state.recite.subject = state.favTab === 'all' ? 'all' : state.favTab;
      state.recite.chapter = 'all'; state.recite.wrongOnly = false;
      refreshRecite();
      const idx = state.recite.list.findIndex(x => x.id === target[0].id);
      if (idx >= 0) { state.recite.i = idx; renderRecite(); }
      show('recite');
    };
    $('quickPracticeBtn').onclick = () => { state.setup.mode = 'practice'; openSetup(currentBank()); };
    $('quickExamBtn').onclick = () => { state.setup.mode = 'exam'; openSetup(currentBank()); };
    $('heroCtaBtn').onclick = () => { state.setup.mode = 'practice'; openSetup(currentBank()); };
    $('quickWrongBookBtn').onclick = () => { state.wrongTab = 'all'; renderWrongBook(); show('wrong'); };
    $('quickFavBtn').onclick = () => { state.favTab = 'all'; renderFavorite(); show('fav'); };
    $('quickRedoBtn').onclick = () => { renderRedoPick(); show('redoPick'); };
    $('quickReciteBtn').onclick = () => { state.recite.subject = 'all'; state.recite.chapter = 'all'; refreshRecite(); show('recite'); };
    $('settingsBtn').onclick = () => show('settings');
    $('addBankBar').onclick = () => { renderManage(); show('manage'); };
    $('addApiBar').onclick = () => { show('api'); };
    $('updateBar').onclick = () => { renderUpdate(); show('update'); };
    $('updWebBtn').onclick = () => openExternal(UPDATE_URLS.web);
    $('updWinBtn').onclick = () => openExternal(UPDATE_URLS.win);
    $('updApkBtn').onclick = () => openExternal(UPDATE_URLS.apk);
    $('updRepoBtn').onclick = () => openExternal(UPDATE_URLS.repo);
    $('agreementBar').onclick = () => showAgreement(false);
    $('agreementRepoBtn').onclick = () => openExternal(UPDATE_URLS.repo);
    $('agreementOkBtn').onclick = acceptAgreement;
    $('agreementMask').addEventListener('click', e => {
      if (e.target === $('agreementMask') && $('welcomeIntro').hidden) closeAgreement();
    });
    $('updCheckBtn').onclick = checkUpdate;
    $('updLaterBtn').onclick = closeUpdateModal;
    $('updNowBtn').onclick = () => {
      if (!pendingUpdate) { closeUpdateModal(); return; }
      const target = pendingUpdate;
      closeUpdateModal();
      openExternal(target.url);
      $('updCheckStatus').textContent = '已打开浏览器下载 v' + target.version + ' 安装包，下载完成后覆盖安装';
      toast('已开始下载最新版本，按提示覆盖安装即可');
    };
    $('updateMask').addEventListener('click', e => { if (e.target === $('updateMask')) closeUpdateModal(); });

    $('setupShuffle').onclick = () => {
      state.setup.shuffle = !state.setup.shuffle;
      saveJson(LS_SHUFFLE, state.setup.shuffle); renderSetup();
    };
    $('setupInstant').onclick = () => {
      state.setup.instant = !state.setup.instant;
      saveJson(LS_INSTANT, state.setup.instant); renderSetup();
    };
    $('setupAutoNext').onclick = () => {
      state.setup.autoNext = !state.setup.autoNext;
      saveJson(LS_AUTONEXT, state.setup.autoNext); renderSetup();
    };
    $('fxBtn').onclick = () => {
      state.fx.enabled = !state.fx.enabled;
      saveJson(LS_FX, state.fx.enabled);
      syncFxButton();
      if (state.fx.enabled) feedbackFX(true);
      toast(state.fx.enabled ? '已开启音效与微震动' : '已关闭音效与微震动');
    };
    $('setupStartBtn').onclick = startQuiz;
    $('setupCancelBtn').onclick = () => { renderHome(); show('home'); };

    $('quizPrevBtn').onclick = () => { clearAutoNext(); if (state.quiz.i > 0) { state.quiz.i--; renderQuiz(); } };
    $('quizNextBtn').onclick = () => {
      clearAutoNext();
      if (state.quiz.i < state.quiz.list.length - 1) { state.quiz.i++; renderQuiz(); }
      else submitQuiz(true);
    };
    $('quizAnsweredBtn').onclick = () => {
      const cfg = drawerConfig();
      if (cfg) openDrawer('quiz', cfg);
    };
    $('drawerCloseBtn').onclick = closeDrawer;
    $('drawerMask').onclick = closeDrawer;

    $('wrongRedoBtn').onclick = () => {
      if (state.wrongTab === 'all') { renderRedoPick(); show('redoPick'); return; }
      const list = filteredWrong();
      if (!list.length) { toast('当前题库暂无错题可重做'); return; }
      startRedo(list, '重做错题 · ' + state.wrongTab, state.wrongTab);
    };
    $('wrongExportBtn').onclick = () => {
      const list = filteredWrong();
      if (!list.length) { toast('当前没有可导出的错题'); return; }
      const rows = [CSV_EXPORT_HEAD.concat(['错题次数', '答对次数', '连对次数'])];
      list.forEach(q => {
        const w = WRONG[q.id] || {};
        rows.push(questionCsvRow(q, [w.wrong || 0, w.right || 0, w.streak || 0]));
      });
      downloadCsv(rows, '错题本.csv');
      toast('已导出 ' + list.length + ' 道错题 CSV');
    };
    $('wrongClearBtn').onclick = () => {
      const scope = state.wrongTab;
      const ids = Object.keys(WRONG).filter(id => {
        const q = questionById(id); return q && (scope === 'all' || q.subject === scope);
      });
      if (!ids.length) { toast('当前题库错题本已是空的'); return; }
      if (!confirm('确定清空' + (scope === 'all' ? '全部' : '「' + scope + '」') + '错题记录？')) return;
      ids.forEach(id => delete WRONG[id]);
      saveJson(LS_WRONG, WRONG); renderWrongBook(); renderHome(); toast('已清空错题');
    };

    $('redoPrevBtn').onclick = () => {
      if (state.redo.autoTimer) { clearTimeout(state.redo.autoTimer); state.redo.autoTimer = null; }
      if (state.redo.i > 0) { state.redo.i--; renderRedo(); }
    };
    $('redoNextBtn').onclick = () => {
      if (state.redo.autoTimer) { clearTimeout(state.redo.autoTimer); state.redo.autoTimer = null; }
      if (state.redo.i < state.redo.list.length - 1) { state.redo.i++; renderRedo(); }
      else finishRedo();
    };
    $('recitePrevBtn').onclick = () => { if (state.recite.i > 0) { state.recite.i--; renderRecite(); } };
    $('reciteNextBtn').onclick = () => {
      if (state.recite.i < state.recite.list.length - 1) { state.recite.i++; renderRecite(); }
    };

    function renderTargetMode(v) {
      $('mTargetMode').dataset.mode = v;
      $('mNewBankRow').hidden = v !== 'new';
      $('mExistingBankRow').hidden = v !== 'existing';
      seg($('mTargetMode'), [
        { label: ico('plus-circle', 'sm') + ' 新建题库', value: 'new' },
        { label: ico('folder', 'sm') + ' 追加到现有', value: 'existing' }
      ], v, renderTargetMode);
    }
    renderTargetMode('new');
    $('mSubjOne').addEventListener('focus', renderSubjectCombo);
    $('mSubjOne').addEventListener('input', () => {
      renderSubjectCombo();
      $('mChapterOneList').hidden = true;
      syncManualForm();
    });
    $('mChapterOne').addEventListener('focus', renderChapterCombo);
    $('mChapterOne').addEventListener('input', () => { renderChapterCombo(); syncManualForm(); });
    document.addEventListener('click', e => {
      if (!e.target || !e.target.closest || !e.target.closest('.combo-wrap')) hideManualCombos();
    });
    $('mFile').onchange = async e => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      if (/\.(png|jpe?g|webp|gif|bmp)$/i.test(f.name) || /^image\//.test(f.type)) {
        toast('正在识别图片文字…');
        const r = await recognizeImage(f);
        if (r.ok) {
          $('mJson').value = r.text;
          toast(r.from + '完成，请校对后点「导入题库」');
        } else toast(r.err);
      } else {
        const isCsv = /\.csv$/i.test(f.name);
        const canDecode = isCsv && typeof TextDecoder === 'function';
        const rd = new FileReader();
        rd.onload = () => {
          let txt = String(rd.result || '');
          if (canDecode) {
            txt = new TextDecoder('utf-8').decode(rd.result);
            if (/[\uFFFD]/.test(txt)) {
              try { txt = new TextDecoder('gbk').decode(rd.result); } catch (e) {}
            }
          }
          $('mJson').value = txt;
          toast('已读取文件，请点导入');
        };
        if (canDecode) rd.readAsArrayBuffer(f);
        else rd.readAsText(f, 'utf-8');
      }
      e.target.value = '';
    };
    $('mSampleBtn').onclick = () => {
      $('mTargetMode').dataset.mode = 'new'; $('mNewBankRow').hidden = false; $('mExistingBankRow').hidden = true;
      $('mSubject').value = '示例题库';
      $('mJson').value = JSON.stringify([{
        subject: '示例题库', bank: '单选', chapter: '示例题型', no: 1, stem: '下列哪一项是示例单选题？',
        opts: { A: '选项一', B: '选项二', C: '选项三', D: '选项四' }, ans: 'B',
        explain: '这是示例解析，导入含 explain 字段的题目会自动显示。'
      }], null, 2);
    };
    $('mImportBtn').onclick = () => {
      const subject = targetSubject();
      const res = parseImportText($('mJson').value, subject);
      if (!res.items.length) { toast('未导入有效题目：' + (res.errs[0] || '内容为空')); return; }
      const n = importItems(res.items);
      $('mJson').value = '';
      toast('成功导入 ' + n + ' 题到「' + res.items[0].subject + '」' + (res.errs.length ? '，跳过 ' + res.errs.length + ' 条' : ''));
    };
    $('mAddOneBtn').onclick = () => {
      const subject = canonSubject($('mSubjOne').value.trim());
      const chapter = $('mChapterOne').value.trim();
      const stem = $('mStem').value.trim();
      if (!subject) { toast('请先选择或输入题库名称'); $('mSubjOne').focus(); return; }
      if (!chapter) { toast('请先选择或输入该题库下的题型'); $('mChapterOne').focus(); return; }
      if (!stem) { toast('请填写题干'); $('mStem').focus(); return; }
      const opts = {
        A: $('mOptA').value.trim(), B: $('mOptB').value.trim(),
        C: $('mOptC').value.trim(), D: $('mOptD').value.trim()
      };
      const ans = $('mAns').value;
      if (!opts[ans]) { toast('请填写正确答案对应的选项'); return; }
      // 与 CSV 导入一致：A/B 为「对/错」或「正确/错误」且无 C/D 时自动识别为判断题
      const judgePair = /^(对|正确|是)$/.test(opts.A) && /^(错|错误|否)$/.test(opts.B) && !opts.C && !opts.D;
      const bank = judgePair ? '判断' : '单选';
      const res = normalizeImport([{
        subject, bank, chapter, stem, opts,
        ans, explain: $('mExplain').value.trim()
      }], subject);
      if (!res.items.length) { toast(res.errs[0] || '题目无效'); return; }
      importItems(res.items);
      $('mStem').value = ''; $('mExplain').value = '';
      ['A', 'B', 'C', 'D'].forEach(k => { $('mOpt' + k).value = ''; });
      toast('已添加到「' + subject + '」· ' + chapter);
    };
    $('mQuickImportBtn').onclick = () => { $('mJson').focus(); $('mJson').scrollIntoView({ behavior: 'smooth', block: 'center' }); };
    $('mQuickAddBtn').onclick = () => { $('mSubjOne').focus(); $('mSubjOne').scrollIntoView({ behavior: 'smooth', block: 'center' }); };
    $('mExportCsvOneBtn').onclick = () => exportBanksCsv([$('mExportSubject').value], safeName($('mExportSubject').value) + '.csv');
    $('mExportCsvAllBtn').onclick = () => exportBanksCsv(bankNames(), '全部题库.csv');
    $('mExportOneBtn').onclick = () => exportBanks([$('mExportSubject').value], safeName($('mExportSubject').value) + '.zip');
    $('mExportAllBtn').onclick = () => exportBanks(bankNames(), '全部题库.zip');
    $('mExportAllBtn2').onclick = () => exportBanks(bankNames(), '全部题库.zip');
    $('mClearCustomBtn').onclick = () => {
      if (!CUSTOM.length) { toast('还没有自定义题库'); return; }
      if (!confirm('确定清空全部自定义题库？')) return;
      CUSTOM = []; saveJson(LS_CUSTOM, CUSTOM); renderManage(); renderHome(); toast('已清空');
    };

    let keyDetectTimer = null;
    const scheduleAutoDetect = () => {
      clearTimeout(keyDetectTimer);
      detectRun++;
      const key = $('apiKey').value.trim();
      const base = $('apiBase').value.trim();
      const model = $('apiModel').value.trim();
      if ($('apiProvider').value !== 'custom' || key.length < 12 || base || model) return;
      keyDetectTimer = setTimeout(() => autoDetectApi(true), 450);
    };
    $('apiProvider').onchange = () => {
      const p = API_PRESETS[$('apiProvider').value] || API_PRESETS.custom;
      $('apiBase').value = p.base; $('apiModel').value = p.model;
      scheduleAutoDetect();
    };
    $('apiFetchModelsBtn').onclick = () => autoDetectApi(false);
    $('apiKey').addEventListener('input', scheduleAutoDetect);
    $('apiSaveBtn').onclick = () => {
      API = { provider: $('apiProvider').value, base: $('apiBase').value.trim(),
        model: $('apiModel').value.trim(), key: $('apiKey').value.trim() };
      saveJson(LS_API, API); fillApiForm();
      toast(API.key ? (apiReady() ? 'AI 接口配置已保存' : '已保存，请补全 Base URL 与模型名') : '已清除密钥');
    };
    $('apiTestBtn').onclick = async () => {
      API = { provider: $('apiProvider').value, base: $('apiBase').value.trim(),
        model: $('apiModel').value.trim(), key: $('apiKey').value.trim() };
      saveJson(LS_API, API); fillApiForm();
      if (!apiReady()) {
        const hint = !API.key ? '请先填写 API Key'
          : !API.base ? '请先填写 API Base URL' : '请先填写模型名称';
        $('apiStatus').textContent = hint; toast(hint); return;
      }
      $('apiStatus').textContent = '测试中…';
      try {
        const t = await chatCompletion([{ role: 'user', content: '只回复 OK' }]);
        $('apiStatus').textContent = '连接成功' + (t ? '：' + t.trim().slice(0, 16) : '');
        toast('AI 接口连接成功');
      } catch (e) {
        const msg = apiErrorText(e);
        const at = e && e.status ? '（请求地址：' + ($('apiBase').value.trim().replace(/\/+$/, '') || '未填写') + '）' : '';
        const line = '连接失败：' + msg + at;
        $('apiStatus').textContent = line;
        toast(line);
      }
    };
    $('apiClearBtn').onclick = () => {
      API = { provider: 'doubao', base: '', model: '', key: '' };
      saveJson(LS_API, API); fillApiForm(); toast('已清除 AI 配置');
    };

    // 切后台 / 退出时保存进度
    document.addEventListener('visibilitychange', () => { if (document.hidden) saveSession(); });
    window.addEventListener('pagehide', saveSession);
    window.addEventListener('beforeunload', saveSession);

    // 键盘快捷键：仅答题中生效
    document.addEventListener('keydown', e => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      const L = e.key.toUpperCase();
      if (state.view === 'quiz' && ['A', 'B', 'C', 'D'].includes(L)) {
        handleQuizPick(L);
      } else if (state.view === 'quiz' && e.key === 'ArrowRight' && state.quiz.i < state.quiz.list.length - 1) {
        clearAutoNext(); state.quiz.i++; renderQuiz();
      } else if (state.view === 'quiz' && e.key === 'ArrowLeft' && state.quiz.i > 0) {
        clearAutoNext(); state.quiz.i--; renderQuiz();
      }
    });
  }

  // 柔光交互：只更新 CSS 变量，零 DOM 创建
  (function softGlow() {
    let raf = 0;
    document.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      const el = e.target && e.target.closest
        ? e.target.closest('.action,.subject-card,.chapter-card,.qcard,.panel,.add-bank-bar') : null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        el.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    }, { passive: true });
  })();

  /* 液态玻璃：一次性生成 SDF 边缘折射贴图，流动感由 CSS 合成器动画承担。
     不在运行时反复更新 feImage，避免移动端每帧重算 feDisplacementMap 掉帧 */
  (function initLiquidGlass() {
    const img = $('lgDispImg');
    if (!img) return;
    try {
      const on = /Chrome|Chromium|Edg/i.test(navigator.userAgent) && CSS.supports('backdrop-filter', 'blur(1px)');
      const N = 64, c = document.createElement('canvas');
      c.width = c.height = N;
      const ctx = c.getContext('2d'), d = ctx.createImageData(N, N);
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const u = x / (N - 1) * 2 - 1, v = y / (N - 1) * 2 - 1;
        const au = Math.abs(u), av = Math.abs(v), edge = Math.pow(Math.max(au, av), 6);
        const nx = -Math.sign(u) * Math.pow(au, 4) * edge;
        const ny = -Math.sign(v) * Math.pow(av, 4) * edge;
        const k = (y * N + x) * 4;
        d.data[k] = Math.round(128 + nx * 127);
        d.data[k + 1] = Math.round(128 + ny * 127);
        d.data[k + 2] = 128; d.data[k + 3] = 255;
      }
      ctx.putImageData(d, 0, 0);
      const url = c.toDataURL('image/png');
      img.setAttribute('href', url);
      img.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', url);
      if (on) document.documentElement.dataset.lg = 'on';
    } catch (e) {}
  })();

  initTheme();
  initVisual();
  syncFxButton();
  bind();
  syncManualForm();
  fillApiForm();
  renderHome();
  $('agreementText').textContent = AGREEMENT_TEXT;
  let needAgreement = false;
  // 仅首次打开下载安装的 exe / apk 时提示；网页版打开即最新说明，不拦首屏
  try { needAgreement = currentClient() !== 'web' && !localStorage.getItem(LS_AGREEMENT_SEEN); } catch (e) {}
  if (needAgreement) {
    agreementPendingChecks = true;
    showAgreement(true);
  } else {
    checkResume();
    autoCheckUpdateOnLaunch();
  }
})();
