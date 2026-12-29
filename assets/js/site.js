/* ==========================================================================
   MarkdownPad.Pro 官网 — 交互脚本
   ========================================================================== */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------------- 语言 ----------------
     优先级：用户主动选择（localStorage 里的 mdp.lang.v2）> 浏览器语言 > 英文
     浏览器语言：navigator.languages 中首个 zh* / en* 决定，其它语言回退英文
     注意：页面 <head> 里有一段同逻辑的内联脚本先定首屏语言，改这里时同步改它 */
  function detectBrowserLang() {
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      var s = String(list[i] || '').toLowerCase();
      if (s.indexOf('zh') === 0) return 'zh';
      if (s.indexOf('en') === 0) return 'en';
    }
    return 'en';
  }

  var LANG = 'en';
  var USER_SET = false;   // 用户是否主动选过语言（本次会话内）
  try {
    var saved = localStorage.getItem('mdp.lang.v2');
    if (saved === 'zh' || saved === 'en') { LANG = saved; USER_SET = true; }
  } catch (e) {}
  if (!USER_SET) {
    LANG = (window.__MDP_LANG__ === 'zh' || window.__MDP_LANG__ === 'en') ? window.__MDP_LANG__ : detectBrowserLang();
  }

  var DICT = {
    zh: { '目录': '目录' },
    en: {
      '目录': 'Contents', '注意': 'Note', '提示': 'Tip', '重要': 'Important', '警告': 'Warning', '小心': 'Caution',
      '第 1 页': 'Page 1', '图片不可用：': 'Unavailable image: '
    }
  };

  function applyLang(lang, persist) {
    LANG = lang === 'en' ? 'en' : 'zh';
    document.documentElement.lang = LANG === 'en' ? 'en' : 'zh-CN';
    if (persist) { USER_SET = true; try { localStorage.setItem('mdp.lang.v2', LANG); } catch (e) {} }
    if (window.MD) { MD.setLang(LANG); MD.setDict(DICT); }
    var sel = $('#langSel');
    if (sel) sel.value = LANG;
    $$('[data-langsel]').forEach(function (s) { s.value = LANG; });
    $$('option[data-opt-zh]').forEach(function (o) {
      o.textContent = LANG === 'en' ? o.dataset.optEn : o.dataset.optZh;
    });
    $$('[data-ph-zh]').forEach(function (el) {
      el.setAttribute('placeholder', LANG === 'en' ? el.dataset.phEn : el.dataset.phZh);
    });
    var pageTitle = document.documentElement.dataset;
    document.title = LANG === 'en'
      ? (pageTitle.titleEn || 'MarkdownPad.Pro — Markdown to Image for Social Feeds, PDF & HTML')
      : (pageTitle.titleZh || 'MarkdownPad.Pro — Markdown 转图片（社交长图）/ 转 PDF / 转 HTML');
    document.dispatchEvent(new CustomEvent('mdp:lang', { detail: LANG }));
  }

  /* ---------------- 图标 ---------------- */
  var ICONS = {
    check: '<path d="M4 12.5l5 5L20 6.5"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    download: '<path d="M12 4v12"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/>',
    external: '<path d="M14 4h6v6"/><path d="M20 4l-8 8"/><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',
    shield: '<path d="M12 3l7 3v6c0 4.4-3 8.2-7 9-4-.8-7-4.6-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
    lock: '<rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18z"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.3 6.3"/><path d="M20 5v6h-6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    filePlus: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M12 11v6M9 14h6"/>',
    bold: '<path d="M7 5h6a3.5 3.5 0 0 1 0 7H7z"/><path d="M7 12h7a3.5 3.5 0 0 1 0 7H7z"/>',
    italic: '<path d="M19 4h-9M14 20H5M15 4L9 20"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/>',
    task: '<rect x="3" y="4" width="6" height="6" rx="1.5"/><path d="M4.5 7l1.3 1.3L8 6"/><rect x="3" y="14" width="6" height="6" rx="1.5"/><path d="M12 7h9M12 17h9"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-5-5-9 9"/>',
    printer: '<path d="M7 9V4h10v5"/><rect x="4" y="9" width="16" height="8" rx="2"/><path d="M7 14h10v6H7z"/>',
    export: '<path d="M12 15V4"/><path d="M8 8l4-4 4 4"/><path d="M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18h1.4a2 2 0 0 0 0-4H13a1.6 1.6 0 0 1 0-3.2h4.2A3.8 3.8 0 0 0 21 10c0-4-4-7-9-7z"/><circle cx="7.8" cy="11" r="1.1"/><circle cx="10.5" cy="7.6" r="1.1"/><circle cx="14.8" cy="7.6" r="1.1"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
    split: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4v16"/>',
    edit: '<path d="M4 20h4l10-10-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    outline: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M12.5 9h5M12.5 13h5"/>',
    replace: '<path d="M14 4l3 3-3 3"/><path d="M17 7H8a4 4 0 0 0-4 4"/><path d="M10 20l-3-3 3-3"/><path d="M7 17h9a4 4 0 0 0 4-4"/>',
    warning: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    zap: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    sparkles: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    package: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.3 7l8.7 5 8.7-5M12 22V12"/>',
    wifiOff: '<path d="M2 2l20 20"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M5 12.8a10 10 0 0 1 5.2-2.7"/><path d="M19 12.8a10 10 0 0 0-3-2.2"/><path d="M2 8.8a15 15 0 0 1 4.6-3"/><path d="M22 8.8a15 15 0 0 0-11.3-4.6"/><path d="M12 20h.01"/>',
    mouse: '<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 7v4"/>',
    code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 5l-2 14"/>',
    type: '<path d="M4 6V4h16v2M12 4v16M9 20h6"/>',
    star: '<path d="M12 3.5l2.7 5.6 6.1.8-4.5 4.3 1.1 6-5.4-2.9-5.4 2.9 1.1-6L3.2 9.9l6.1-.8z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    chevDown: '<path d="M6 9l6 6 6-6"/>',
    chevRight: '<path d="M9 6l6 6-6 6"/>',
    windows: '<path d="M3 5.5l8-1.1v7.1H3zM12 4.3l9-1.3v8.5h-9zM3 12.5h8v7.1l-8-1.1zM12 12.5h9v8.5l-9-1.3z"/>',
    apple: '<path d="M15.5 3c-.1 1-.5 2-1.2 2.7-.7.7-1.7 1.2-2.6 1.1-.1-1 .4-2 1.1-2.7.7-.7 1.8-1.1 2.7-1.1z"/><path d="M19.5 17.2c-.4 1-.9 1.9-1.6 2.7-.9 1-1.7 1.6-2.8 1.6-1 0-1.4-.6-2.9-.6s-2 .6-3 .6c-1.1 0-1.9-.6-2.8-1.6-2-2.3-3.4-6.5-1.4-9.4.9-1.4 2.4-2.2 3.9-2.2 1.1 0 2.1.7 2.8.7.6 0 1.9-.8 3.3-.7.6 0 2.2.2 3.3 1.7-3 1.6-2.5 5.8.4 6.9-.3.8-.7 1.5-1.2 2.2z"/>',
    linux: '<path d="M12 3c-2.5 0-4 2-4 4.5 0 1.2-.4 2.2-1.1 3.2C5.5 12.5 4.5 14.5 4.5 17c0 1.7 1 2.5 2.2 2.5h10.6c1.2 0 2.2-.8 2.2-2.5 0-2.5-1-4.5-2.4-6.3-.7-1-1.1-2-1.1-3.2C16 5 14.5 3 12 3z"/><path d="M9.5 17.5v1.5M14.5 17.5v1.5"/><circle cx="10" cy="9" r=".6"/><circle cx="14" cy="9" r=".6"/>',
    save: '<path d="M5 3h11l3 3v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M8 3v5h7V3"/><rect x="7" y="13" width="10" height="6" rx="1"/>',
    search2: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    keyboard: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h.01M9.5 10h.01M13 10h.01M16.5 10h.01M6 13.5h.01M18 13.5h.01M9.5 13.5h5"/>',
    folderClock: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M12 11v3l2 1.2"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'
  };

  function icon(name, size, sw) {
    var s = size || 16, w = sw || 1.8;
    var raw = ICONS[name] || '';
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + w +
      '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + raw + '</svg>';
  }

  function hydrateIcons(root) {
    $$('[data-icon]', root).forEach(function (el) {
      if (el.dataset.iconDone) return;
      var svg = icon(el.dataset.icon, +(el.dataset.size || 16), +(el.dataset.sw || 1.8));
      // 保留已有的文字子节点，只在前面插入图标
      if (el.firstElementChild || el.textContent.trim()) {
        el.insertAdjacentHTML('afterbegin', svg);
      } else {
        el.innerHTML = svg;
      }
      el.dataset.iconDone = '1';
      el.style.display = el.style.display || 'inline-flex';
    });
  }

  /* ---------------- Toast ---------------- */
  var toastTimer = null;
  function toast(msg) {
    var old = $('.toast');
    if (old) old.remove();
    var el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.textContent = msg;
    document.body.appendChild(el);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.remove(); }, 2600);
  }

  function copyText(t) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(t);
    }
    return new Promise(function (resolve) {
      var ta = document.createElement('textarea');
      ta.value = t;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      ta.remove();
      resolve();
    });
  }

  /* ---------------- 导航 ---------------- */
  function initNav() {
    var nav = $('.nav');
    if (nav) {
      var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 8); };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
    var toggle = $('#navToggle'), menu = $('#mobileMenu');
    if (toggle && menu) {
      toggle.addEventListener('click', function () {
        var open = menu.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(open));
      });
      $$('a', menu).forEach(function (a) {
        a.addEventListener('click', function () { menu.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); });
      });
    }
    // 当前页高亮
    var path = location.pathname.split('/').pop() || 'index.html';
    $$('.nav-links a, .mobile-menu a').forEach(function (a) {
      var href = a.getAttribute('href');
      if (href === path || (path === 'index.html' && href === './')) a.classList.add('active');
    });
    initNavSpy();
  }

  /* 首页导航高亮：滚动到「转换 / 授权」等区块时切换对应导航项（桌面导航 + 移动菜单同步） */
  function initNavSpy() {
    var here = location.pathname.split('/').pop();
    if (here && here !== 'index.html') return;          // 仅首页有页内锚点
    if (!document.getElementById('convert')) return;

    var groups = [], map = {};
    $$('.nav-links a, .mobile-menu a').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      var i = href.indexOf('#'), key, el = null;
      if (i < 0) {
        if (href !== './' && href !== 'index.html' && href !== '') return;   // 首页
        key = 'home';
      } else {
        var p = href.slice(0, i), id = href.slice(i + 1);
        if (p && p !== 'index.html') return;             // 指向其它页面
        el = document.getElementById(id);
        if (!el) return;
        key = id;
      }
      if (!map[key]) { map[key] = { el: el, links: [] }; groups.push(map[key]); }
      map[key].links.push(a);
    });
    if (!map.home) return;

    var nav = $('.nav');
    var ticking = false;
    function update() {
      ticking = false;
      // 判定线：导航栏下沿再往下一点，区块顶过线即视为「当前」
      var line = window.scrollY + (nav ? nav.offsetHeight : 64) + 48;
      var best = map.home;
      groups.forEach(function (g) {
        if (g.el && g.el.getBoundingClientRect().top + window.scrollY <= line) best = g;
      });
      groups.forEach(function (g) {
        g.links.forEach(function (a) { a.classList.toggle('active', g === best); });
      });
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('hashchange', update);
    window.addEventListener('load', update);
    update();
  }

  /* ---------------- 语言切换 ---------------- */
  function initLang() {
    $$('[data-langsel], #langSel').forEach(function (sel) {
      sel.addEventListener('change', function () { applyLang(this.value, true); });
    });
    // 用户没有主动选过时，浏览器语言变化（如系统切到中文）就跟着切
    window.addEventListener('languagechange', function () {
      if (USER_SET) return;
      try { if (localStorage.getItem('mdp.lang.v2')) return; } catch (e) {}
      applyLang(detectBrowserLang());
    });
    applyLang(LANG);
  }

  /* ---------------- 滚动入场 ---------------- */
  function initReveal() {
    var els = $$('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (e) { io.observe(e); });

    /* 兜底：锚点跳转或恢复滚动位置时，已滚过的区块也要显示 */
    var ticking = false;
    function revealPassed() {
      ticking = false;
      var left = 0;
      els.forEach(function (e) {
        if (e.classList.contains('in')) return;
        if (e.getBoundingClientRect().top < window.innerHeight) { e.classList.add('in'); io.unobserve(e); }
        else left++;
      });
      if (!left) window.removeEventListener('scroll', onScroll);
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(revealPassed);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------------- FAQ ---------------- */
  function initFaq() {
    $$('.faq-item').forEach(function (item) {
      var q = $('.faq-q', item);
      if (!q) return;
      q.addEventListener('click', function () {
        var open = item.classList.toggle('open');
        q.setAttribute('aria-expanded', String(open));
      });
    });
  }

  /* ---------------- Hero 应用窗口演示 ----------------
     自动循环播放操作过程：逐字输入 Markdown（预览与大纲实时更新）→
     打开「主题风格」切换为绯红画报 → 打开导出页导出一张长图。
     窗口离开视口或页面隐藏时暂停并复位，回到视口从头播放；
     切换语言后按新语言重播；prefers-reduced-motion 时只显示完整静态结果。 */
  function initHeroApp() {
    var win = $('#heroWin'), pre = $('#heroSrcPre'), out = $('#heroPreview'), outline = $('#heroOutline');
    if (!win || !out) return;

    var edPane = $('.appwin-editor', win), pvPane = $('.appwin-preview', win);
    var pos = $('#heroPos');
    var themeBtn = $('#heroThemeBtn'), exportBtn = $('#heroExport');
    var pop = $('#heroThemePop'), exp = $('#demoExport'), go = $('#deGo');
    var cursor = $('#heroCursor'), ripple = $('#heroRipple');
    var steps = $$('.hero-step', $('#heroSteps') || win);
    var replay = $('#heroReplay');
    var statusTheme = $('#heroStatusThemeName');
    var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var CARET = '<span class="demo-caret"></span>';
    var state = { theme: 'techblue' };
    var current = null;   // 当前播放令牌：{ dead: false }
    var inView = false;

    /* 窗口按 --hs 等比缩放（transform: scale），指针 / 弹层坐标需换算回窗口本地像素 */
    function winScale() {
      var v = parseFloat(getComputedStyle(win).getPropertyValue('--hs'));
      return (v && v > 0) ? v : 1;
    }

    function doc() { return (SITE_DATA.HERO_DOC && (SITE_DATA.HERO_DOC[LANG] || SITE_DATA.HERO_DOC.zh)) || ''; }
    function wait(ms) { return new Promise(function (res) { setTimeout(res, ms); }); }
    function alive(d) { return !!(d && !d.dead); }
    function themeById(id) {
      for (var i = 0; i < SITE_DATA.THEMES.length; i++) {
        if (SITE_DATA.THEMES[i].id === id) return SITE_DATA.THEMES[i];
      }
      return SITE_DATA.THEMES[0];
    }

    /* ---- 渲染 ---- */
    function renderPop() {
      pop.innerHTML = SITE_DATA.THEMES.map(function (t) {
        return '<div class="demo-pop-i' + (t.id === state.theme ? ' on' : '') + '" data-theme="' + t.id + '">' +
          '<i style="background:' + t.accent + '">M</i>' +
          '<span><span data-lang="zh">' + MD.esc(t.zh) + '</span><span data-lang="en">' + MD.esc(t.en) + '</span></span>' +
          '<span class="demo-ck">✓</span></div>';
      }).join('');
    }

    function setStatusTheme() {
      var t = themeById(state.theme);
      statusTheme.innerHTML = '<span data-lang="zh">' + MD.esc(t.zh) + '</span><span data-lang="en">' + MD.esc(t.en) + '</span>';
    }

    function renderOutline(headings) {
      outline.innerHTML = '<h5>' + (LANG === 'en' ? 'Outline' : '大纲') + '</h5>' +
        (headings || []).map(function (h, i, arr) {
          return '<a href="#' + h.id + '" class="lv' + h.level + (i === arr.length - 1 ? ' active' : '') + '">' + MD.esc(h.text) + '</a>';
        }).join('');
    }

    function updatePos(text) {
      if (!pos) return;
      var t = text || '';
      var lines = t.split('\n');
      var ln = lines.length, col = lines[lines.length - 1].length + 1;
      var n = t.replace(/\s/g, '').length.toLocaleString();
      pos.textContent = LANG === 'en'
        ? 'Ln ' + ln + '  Col ' + col + '   ·   ' + n + ' chars'
        : '行 ' + ln + '  列 ' + col + '   ·   ' + n + ' 字符';
    }

    function paintEditor(text, caret) {
      pre.innerHTML = text ? MD.highlight(text) + (caret ? CARET : '') : (caret ? CARET : '');
    }

    function paint(text, animate) {
      var t = themeById(state.theme);
      var has = !!text && text.trim().length > 0;
      var res = { headings: [] };
      if (has) {
        try { res = MD.render(text, { toc: false }); }
        catch (e) { res = { html: '<p>' + MD.esc(text) + '</p>', headings: [] }; }
      }
      pvPane.classList.toggle('is-card', has);
      if (has) {
        if (t.plain) {
          out.innerHTML = '<article class="article plain-preview' + (animate ? ' demo-in' : '') + '" data-theme="GitHub" style="--width:820px;--size:12.5px;--leading:1.7">' +
            MD.decorate(res.html) + '</article>';
        } else {
          var style = ['--spacing:3.5px', 'line-height:1.75',
            '--md-accent:' + t.accent, '--md-accent-soft:' + t.soft, '--md-heading:' + t.fg,
            '--md-border:' + t.border, '--md-muted:' + t.fg, '--md-bg:' + t.base].join(';');
          out.innerHTML = '<div class="card markdown-body ' + t.cls + (animate ? ' demo-in' : '') + '" style="' + style + '">' +
            MD.cardBody(MD.decorate(res.html), false) + '</div>';
        }
      } else {
        out.innerHTML = '';
      }
      if (res.headings) renderOutline(res.headings);
    }

    function setStep(i) {
      steps.forEach(function (el) {
        var n = +el.dataset.step;
        el.classList.toggle('on', n === i);
        el.classList.toggle('done', n < i);
      });
    }

    function closePop() { pop.classList.remove('open'); }
    function resetExport() { exp.classList.remove('open', 'done'); go.classList.remove('busy'); }
    function hideCursor() { cursor.classList.remove('on', 'down'); ripple.classList.remove('go'); }

    function resetStage() {
      state.theme = 'techblue';
      setStatusTheme();
      closePop(); resetExport(); hideCursor();
      paintEditor('', false);
      paint('', false);
      updatePos('');
      edPane.scrollTop = 0; pvPane.scrollTop = 0;
      renderPop();
      setStep(-1);
    }

    function renderStatic() {
      state.theme = 'techblue';
      setStatusTheme();
      closePop(); resetExport(); hideCursor();
      var text = doc();
      paintEditor(text, false);
      paint(text, false);
      updatePos(text);
      edPane.scrollTop = 0; pvPane.scrollTop = 0;
      renderPop();
    }

    /* ---- 演示指针 ---- */
    function pointOf(el) {
      var r = el.getBoundingClientRect(), w = win.getBoundingClientRect(), s = winScale();
      return { x: (r.left - w.left + r.width / 2) / s, y: (r.top - w.top + r.height / 2) / s };
    }

    function placeCursor(x, y) {
      cursor.style.transitionDuration = '0ms';
      cursor.style.transform = 'translate3d(' + Math.round(x) + 'px,' + Math.round(y) + 'px,0)';
      cursor.classList.add('on');
      void cursor.offsetWidth;
    }

    function cursorTo(el, ms) {
      var p = pointOf(el);
      cursor.style.transitionDuration = ms + 'ms';
      cursor.style.transform = 'translate3d(' + Math.round(p.x) + 'px,' + Math.round(p.y) + 'px,0)';
      return wait(ms + 60);
    }

    function rippleAt(p) {
      ripple.style.left = p.x + 'px';
      ripple.style.top = p.y + 'px';
      ripple.classList.remove('go');
      void ripple.offsetWidth;
      ripple.classList.add('go');
    }

    async function clickEl(el, d) {
      rippleAt(pointOf(el));
      el.classList.add('is-hit');
      cursor.classList.add('down');
      await wait(120); if (!alive(d)) return;
      cursor.classList.remove('down');
      await wait(90); if (!alive(d)) return;
      el.classList.remove('is-hit');
    }

    function placePop() {
      var wr = win.getBoundingClientRect(), br = themeBtn.getBoundingClientRect(), s = winScale();
      var w = pop.offsetWidth || 212;
      var left = Math.round((br.left - wr.left + br.width / 2) / s - w / 2);
      left = Math.max(10, Math.min(left, Math.round(wr.width / s - w - 40)));
      pop.style.left = left + 'px';
      pop.style.top = Math.round((br.bottom - wr.top) / s + 8) + 'px';
    }

    /* ---- 逐字输入 ---- */
    async function typeText(text, d) {
      var n = text.length;
      var per = Math.max(1, Math.ceil(n / 250));
      var interval = Math.max(10, Math.round(3500 / Math.ceil(n / per)));
      var i = 0;
      while (i < n) {
        if (!alive(d)) return;
        i = Math.min(n, i + per);
        var part = text.slice(0, i);
        paintEditor(part, true);
        edPane.scrollTop = edPane.scrollHeight;
        paint(part, false);
        updatePos(part);
        await wait(interval);
      }
      if (!alive(d)) return;
      paintEditor(text, true);
      paint(text, false);
      updatePos(text);
      pvPane.scrollTop = 0;
    }

    function tweenScroll(el, from, to, ms, d) {
      return new Promise(function (res) {
        var t0 = performance.now();
        function frame(now) {
          if (!alive(d)) return res();
          var k = Math.min(1, (now - t0) / ms);
          var e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
          el.scrollTop = from + (to - from) * e;
          if (k < 1) requestAnimationFrame(frame); else res();
        }
        requestAnimationFrame(frame);
      });
    }

    /* ---- 一次完整演示 ---- */
    async function playOnce(d) {
      var text = doc();
      resetStage();
      setStep(0);
      await wait(480); if (!alive(d)) return;

      /* 1 · 输入：预览与大纲随输入实时刷新 */
      await typeText(text, d); if (!alive(d)) return;
      await wait(320); if (!alive(d)) return;
      var max = pvPane.scrollHeight - pvPane.clientHeight;
      if (max > 24) {
        await tweenScroll(pvPane, 0, max, 760, d); if (!alive(d)) return;
        await wait(420); if (!alive(d)) return;
        await tweenScroll(pvPane, max, 0, 480, d); if (!alive(d)) return;
      }
      if (edPane.scrollTop > 4) {
        await tweenScroll(edPane, edPane.scrollTop, 0, 420, d); if (!alive(d)) return;
      }
      await wait(200); if (!alive(d)) return;

      /* 2 · 切换主题风格 */
      setStep(1);
      placeCursor(win.offsetWidth * .62, win.offsetHeight * .78);
      await cursorTo(themeBtn, 640); if (!alive(d)) return;
      await clickEl(themeBtn, d); if (!alive(d)) return;
      placePop();
      pop.classList.add('open');
      await wait(460); if (!alive(d)) return;
      var opt = $('.demo-pop-i[data-theme="crimson"]', pop);
      await cursorTo(opt, 620); if (!alive(d)) return;
      await clickEl(opt, d); if (!alive(d)) return;
      state.theme = 'crimson';
      setStatusTheme();
      renderPop();
      pop.classList.remove('open');
      paint(text, true);
      pvPane.scrollTop = 0;
      await wait(950); if (!alive(d)) return;

      /* 3 · 导出长图 */
      setStep(2);
      await cursorTo(exportBtn, 720); if (!alive(d)) return;
      await clickEl(exportBtn, d); if (!alive(d)) return;
      exp.classList.add('open');
      await wait(620); if (!alive(d)) return;
      await cursorTo(go, 560); if (!alive(d)) return;
      await clickEl(go, d); if (!alive(d)) return;
      go.classList.add('busy');
      await wait(1000); if (!alive(d)) return;
      go.classList.remove('busy');
      exp.classList.add('done');
      await wait(2000); if (!alive(d)) return;

      exp.classList.remove('open');
      await wait(360); if (!alive(d)) return;
      cursor.classList.remove('on');
      exp.classList.remove('done');
      setStep(3);
      await wait(520);
    }

    /* ---- 播放控制 ---- */
    async function loop() {
      var d = { dead: false };
      current = d;
      while (alive(d)) {
        try { await playOnce(d); }
        catch (e) { closePop(); resetExport(); hideCursor(); break; }
        if (!alive(d)) return;
        await wait(450);
      }
      if (current === d) current = null;
    }

    function stop() {
      if (current) { current.dead = true; current = null; }
      $$('.is-hit', win).forEach(function (el) { el.classList.remove('is-hit'); });
      cursor.classList.remove('down');
    }

    function restart() {
      stop();
      if (reduce) { renderStatic(); return; }
      resetStage();
      if (inView && !document.hidden) loop();
    }

    if (replay) replay.addEventListener('click', restart);

    document.addEventListener('mdp:lang', function () {
      stop();
      if (reduce) { renderStatic(); return; }
      resetStage();
      if (inView && !document.hidden) loop();
    });

    window.addEventListener('resize', function () {
      if (pop.classList.contains('open')) placePop();
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
      else if (inView && !reduce) loop();
    });

    if (reduce) { renderStatic(); return; }

    renderPop();
    resetStage();

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        var e = entries[0];
        var now = e.isIntersecting && e.intersectionRatio >= 0.16;
        if (now === inView) return;
        inView = now;
        if (inView) loop();
        else { stop(); resetStage(); }
      }, { threshold: [0, 0.16, 0.35] }).observe(win);
    } else {
      inView = true;
      loop();
    }
  }

  /* ---------------- 导出页演示（与产品 0.3.0 全屏导出页同构） ---------------- */
  function initExportDemo() {
    var root = $('#exportDemo');
    if (!root) return;

    var state = {
      format: 'html',
      imgFmt: 'png', imgW: 800, imgScale: 1, pageNum: false,
      theme: true, embed: true, toc: true, meta: true, compress: false,
      title: '', author: '',
      cardTheme: 'techblue'
    };

    var HINTS = {
      zh: {
        html: '样式、图片、公式字体与图表内嵌为一个网页；取消「主题样式」后仅输出语义化正文，适合嵌入站点或 CMS。',
        pdf: '使用当前主题打印，在系统打印对话框中选择另存为 PDF。',
        image: '把当前文档渲染为一张长图，直发社交网络——读者在信息流里滑动就能读完。'
      },
      en: {
        html: 'Styles, images, math fonts and diagrams are inlined into one web page; uncheck "Theme style" and it outputs semantic body only, ideal for embedding into a site or CMS.',
        pdf: 'Prints with the current theme — choose "Save as PDF" in the system print dialog.',
        image: 'Renders the document as one long image ready for social feeds — readers scroll and finish it in place.'
      }
    };

    var THEME_DESC = {
      zh: {
        html: '应用「主题风格」中的卡片样式与字体；取消后仅输出语义化正文。',
        other: 'PDF 与图片始终使用编辑区设置的主题与排版。'
      },
      en: {
        html: 'Apply the card style and font from the Theme style panel; uncheck for semantic body only.',
        other: 'PDF and images always use the theme and typography set in the editor.'
      }
    };

    var CHECK_TEXT = {
      zh: '未发现缺失图片或无效图表。',
      en: 'No missing images or invalid diagrams found.'
    };

    function themeObj() {
      return SITE_DATA.THEMES.filter(function (t) { return t.id === state.cardTheme; })[0] || SITE_DATA.THEMES[0];
    }

    function isPlain() { return !!themeObj().plain || (state.format === 'html' && !state.theme); }

    function docName() { return LANG === 'en' ? 'export-guide' : '导出指南'; }

    function fmtBytes(kb) { return kb >= 1024 ? (kb / 1024).toFixed(2) + ' MB' : kb + ' KB'; }

    function estimate() {
      if (state.format === 'image') return null;
      if (state.format === 'pdf') return null;
      var kb = (isPlain() ? 12 : 38) + (state.embed ? 1574 : 0);
      if (state.compress) kb = Math.round(kb * 0.8);
      return kb;
    }

    /* 依据当前渲染结果估算输出像素（演示用：按卡片宽度与内容高度推算） */
    function measure() {
      var doc = $('#demoDoc');
      if (!doc) return { w: state.imgW, h: 0 };
      var h = doc.firstElementChild ? doc.firstElementChild.scrollHeight : 0;
      return { w: state.imgW, h: h };
    }

    function actualPixels() {
      var m = measure();
      var s = state.imgFmt === 'svg' ? 1 : state.imgScale;
      return Math.round(m.w * s) + ' × ' + Math.round(m.h * s) + ' px';
    }

    function renderThemes() {
      var box = $('#demoTheme');
      if (!box) return;
      box.innerHTML = SITE_DATA.THEMES.map(function (t) {
        var on = t.id === state.cardTheme;
        return '<button type="button" data-theme="' + t.id + '" class="' + (on ? 'on' : '') + '" aria-pressed="' + on + '">' +
          '<i style="background:' + t.accent + '"></i>' + (LANG === 'en' ? t.en : t.zh) + '</button>';
      }).join('');
    }

    function renderPreview() {
      var stage = $('#demoStage'), doc = $('#demoDoc');
      if (!stage || !doc) return;
      var text = SITE_DATA.DEMO_DOC[LANG] || SITE_DATA.DEMO_DOC.zh;
      var res = MD.render(text, { toc: state.toc, autoToc: true });
      var author = state.author.trim() || (LANG === 'en' ? 'Lin Mo' : '林墨');
      var meta = state.meta ? '<div class="meta">' + MD.esc(author) + ' · 2026-12-20</div>' : '';
      var html = meta + res.html;

      stage.classList.toggle('bg-checker', state.format === 'image');

      if (isPlain()) {
        doc.innerHTML = '<article class="article" style="--width:' + state.imgW + 'px;--size:16px;--leading:1.75">' + html + '</article>';
      } else {
        var t = themeObj();
        var style = ['--spacing:4px', 'line-height:1.75',
          '--md-accent:' + t.accent, '--md-accent-soft:' + t.soft, '--md-heading:' + t.fg,
          '--md-border:' + t.border, '--md-muted:' + t.fg, '--md-bg:' + t.base,
          'width:' + (state.format === 'image' ? state.imgW + 'px' : '100%'),
          'max-width:' + (state.format === 'image' ? state.imgW + 'px' : '720px')];
        doc.innerHTML = '<div class="card markdown-body ' + t.cls + '" style="' + style.join(';') + '">' +
          MD.cardBody(MD.decorate(html), state.pageNum, LANG === 'en' ? 'Page 1' : '第 1 页') + '</div>';
      }

      var hint = $('#demoHint');
      if (hint) hint.textContent = HINTS[LANG][state.format];

      var url = $('#demoUrl');
      if (url) {
        if (state.format === 'image') url.textContent = state.imgFmt.toUpperCase() + ' · ' + actualPixels();
        else url.textContent = docName() + (state.format === 'pdf' ? '.pdf' : '.html');
      }

      var est = $('#demoEst');
      if (est) {
        var txt;
        if (state.format === 'image') txt = actualPixels() + ' · ' + state.imgFmt.toUpperCase();
        else if (state.format === 'pdf') txt = (LANG === 'en' ? 'System print dialog' : '系统打印对话框') + ' · PDF';
        else {
          txt = fmtBytes(estimate()) + ' · HTML';
          if (isPlain()) txt += ' · ' + (LANG === 'en' ? 'Semantic body' : '语义化正文');
          if (!state.embed) txt += ' · ' + (LANG === 'en' ? 'Keep the image folder' : '需保留图片文件夹');
        }
        est.textContent = txt;
      }

      var copyLbl = $('#demoCopyLabel');
      if (copyLbl) copyLbl.textContent = state.format === 'image'
        ? (LANG === 'en' ? 'Copy PNG' : '复制 PNG')
        : (LANG === 'en' ? 'Copy HTML snippet' : '复制 HTML 片段');

      var iconEl = $('#demoExportIcon');
      if (iconEl) {
        iconEl.setAttribute('data-icon', state.format === 'pdf' ? 'printer' : 'export');
        hydrateIcons(iconEl.parentNode);
      }
      var expLbl = $('#demoExportLabel');
      if (expLbl) {
        expLbl.textContent = state.format === 'pdf' ? (LANG === 'en' ? 'Save PDF…' : '保存 PDF…')
          : state.format === 'image' ? (LANG === 'en' ? 'Export ' : '导出 ') + state.imgFmt.toUpperCase()
          : (LANG === 'en' ? 'Export HTML' : '导出 HTML');
      }

      // 预览重绘后再刷新输出像素，保证与地址栏一致
      if (state.format === 'image') {
        var dims = $('#demoDims');
        if (dims) dims.textContent = (LANG === 'en' ? 'Output pixels' : '输出像素') + ' · ' + actualPixels();
      }
    }

    function syncUI() {
      var isHtml = state.format === 'html';
      var isImage = state.format === 'image';
      var plain = isPlain();

      $$('#demoFmt button').forEach(function (b) { b.classList.toggle('on', b.dataset.fmt === state.format); });
      $$('#demoImgFmt button').forEach(function (b) { b.classList.toggle('on', b.dataset.ifmt === state.imgFmt); });
      $$('#demoTheme button').forEach(function (b) { b.classList.toggle('on', b.dataset.theme === state.cardTheme); });

      var imgSec = $('#demoImgSec');
      if (imgSec) imgSec.hidden = !isImage;

      if (isImage) {
        var w = $('#demoImgW'), wv = $('#demoImgWVal');
        if (w) w.value = state.imgW;
        if (wv) wv.textContent = state.imgW + 'px';
        var sc = $('#demoImgScale'), sv = $('#demoImgScaleVal');
        if (sc) sc.value = state.imgScale;
        if (sv) sv.textContent = state.imgScale + 'x';
        var svg = state.imgFmt === 'svg';
        var wrap = $('#demoScaleWrap'), sh = $('#demoSvgHint');
        if (wrap) wrap.hidden = svg;
        if (sh) sh.hidden = !svg;
        var pn = $('#demoOptPageNum');
        if (pn) pn.checked = state.pageNum;
      }

      // 与产品一致：主题样式在 PDF / 图片下强制开启且不可改；选「无主题」时同样锁定为语义化正文
      var themePlain = !!themeObj().plain;
      var themeBox = $('#demoOptTheme'), themeRow = $('#demoOptThemeRow');
      if (themeBox) { themeBox.checked = themePlain || (isHtml ? state.theme : true); themeBox.disabled = !isHtml || themePlain; }
      if (themeRow) themeRow.classList.toggle('disabled', !isHtml);
      var desc = $('#demoOptThemeDesc');
      if (desc) desc.textContent = isHtml ? THEME_DESC[LANG].html : THEME_DESC[LANG].other;

      // 内嵌图片 / 压缩输出 / 校验仅 HTML 可见；「无主题」只影响卡片样式，内嵌图片仍可勾选
      var embedRow = $('#demoOptEmbedRow'), embed = $('#demoOptEmbed');
      if (embedRow) { embedRow.hidden = !isHtml; embedRow.classList.toggle('disabled', !isHtml); }
      if (embed) { embed.checked = !!state.embed; embed.disabled = !isHtml; }
      var warn = $('#demoEmbedWarn');
      if (warn) warn.hidden = !(isHtml && !state.embed);

      var toc = $('#demoOptToc'), meta = $('#demoOptMeta');
      if (toc) toc.checked = state.toc;
      if (meta) meta.checked = state.meta;

      var compRow = $('#demoOptCompressRow'), comp = $('#demoOptCompress');
      if (compRow) compRow.hidden = !isHtml;
      if (comp) comp.checked = state.compress;

      var vsec = $('#demoValidateSec');
      if (vsec) vsec.hidden = !isHtml;

      var ct = $('#demoCheckText');
      if (ct) ct.textContent = CHECK_TEXT[LANG];

      var th = $('#demoTheme');
      if (th) th.classList.toggle('disabled', isHtml && !state.theme);
    }

    function applyPreset(v) {
      if (v === 'embed') { state.theme = false; state.embed = false; state.toc = false; state.meta = false; state.compress = true; }
      else if (v === 'client') { state.theme = true; state.embed = true; state.toc = true; state.meta = true; state.compress = true; }
      else { state.theme = true; state.embed = true; state.toc = true; state.meta = true; state.compress = false; }
      state.format = v === 'archive' ? 'pdf' : 'html';
      var succ = $('#demoSuccess');
      if (succ) succ.hidden = true;
      syncUI(); renderPreview();
      var sel = $('#demoPreset');
      toast((LANG === 'en' ? 'Preset applied: ' : '已应用预设：') + (sel ? sel.options[sel.selectedIndex].textContent : v));
    }

    function renderAll() { renderThemes(); syncUI(); renderPreview(); }

    var fmt = $('#demoFmt');
    if (fmt) fmt.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-fmt]');
      if (!b) return;
      state.format = b.dataset.fmt;
      syncUI(); renderPreview();
    });

    var ifmt = $('#demoImgFmt');
    if (ifmt) ifmt.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-ifmt]');
      if (!b) return;
      state.imgFmt = b.dataset.ifmt;
      syncUI(); renderPreview();
    });

    var th = $('#demoTheme');
    if (th) th.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-theme]');
      if (!b) return;
      state.cardTheme = b.dataset.theme;
      syncUI(); renderPreview();
    });

    var iw = $('#demoImgW');
    if (iw) iw.addEventListener('input', function () { state.imgW = parseInt(this.value, 10) || 800; syncUI(); renderPreview(); });
    var isc = $('#demoImgScale');
    if (isc) isc.addEventListener('input', function () { state.imgScale = parseInt(this.value, 10) || 1; syncUI(); renderPreview(); });

    [['Theme', 'theme'], ['Embed', 'embed'], ['Toc', 'toc'], ['Meta', 'meta'], ['Compress', 'compress'], ['PageNum', 'pageNum']]
      .forEach(function (pair) {
        var el = $('#demoOpt' + pair[0]);
        if (!el) return;
        el.addEventListener('change', function () { state[pair[1]] = this.checked; syncUI(); renderPreview(); });
      });

    var titleEl = $('#demoOptTitle'), authorEl = $('#demoOptAuthor');
    if (titleEl) titleEl.addEventListener('input', function () { state.title = this.value; });
    if (authorEl) authorEl.addEventListener('input', function () { state.author = this.value; renderPreview(); });

    var preset = $('#demoPreset');
    if (preset) preset.addEventListener('change', function () { applyPreset(this.value); });

    var vbtn = $('#demoValidateBtn');
    if (vbtn) vbtn.addEventListener('click', function () {
      var d = $('#demoCheckDetails');
      if (d) d.hidden = !d.hidden;
    });

    var expBtn = $('#demoExportBtn');
    if (expBtn) expBtn.addEventListener('click', function () {
      var succ = $('#demoSuccess');
      if (!succ) return;
      var ext = state.format === 'pdf' ? 'pdf' : state.format === 'image' ? state.imgFmt : 'html';
      var path = $('#demoSuccPath'), meta = $('#demoSuccMeta');
      if (path) path.textContent = '~/Documents/MarkdownPad/' + docName() + '.' + ext;
      if (meta) {
        meta.textContent = state.format === 'pdf'
          ? (LANG === 'en' ? 'System print dialog · choose "Save as PDF"' : '系统打印对话框 · 选择「另存为 PDF」')
          : state.format === 'image'
          ? actualPixels() + ' · ' + state.imgFmt.toUpperCase()
          : fmtBytes(estimate()) + ' · HTML' + (isPlain() ? (LANG === 'en' ? ' · Semantic body' : ' · 语义化正文') : '') + (state.embed ? '' : (LANG === 'en' ? ' · Keep the image folder' : ' · 需保留图片文件夹'));
      }
      succ.hidden = false;
    });

    ['demoBackEdit', 'demoBackExport', 'demoClose'].forEach(function (id) {
      var b = $('#' + id);
      if (b) b.addEventListener('click', function () {
        var succ = $('#demoSuccess');
        if (succ) succ.hidden = true;
        if (id !== 'demoBackExport') {
          toast(LANG === 'en' ? 'Export page demo — in the app this returns to the editor' : '导出页演示 —— 在应用中会返回编辑器');
        }
      });
    });

    var back = $('#demoBack');
    if (back) back.addEventListener('click', function () {
      toast(LANG === 'en' ? 'Export page demo — in the app this returns to the editor' : '导出页演示 —— 在应用中会返回编辑器');
    });

    var cpBtn = $('#demoCopyBtn');
    if (cpBtn) cpBtn.addEventListener('click', function () {
      if (state.format === 'image') {
        toast(LANG === 'en' ? 'PNG copied to clipboard (demo)' : '已复制 PNG 到剪贴板（演示）');
        return;
      }
      var text = SITE_DATA.DEMO_DOC[LANG] || SITE_DATA.DEMO_DOC.zh;
      var res = MD.render(text, { toc: state.toc });
      copyText(res.html).then(function () {
        toast(LANG === 'en' ? 'HTML snippet copied — paste it into your CMS source view' : '已复制 HTML 片段，可直接粘贴到 CMS 的源码模式');
      });
    });

    var prBtn = $('#demoPrintBtn');
    if (prBtn) prBtn.addEventListener('click', function () {
      toast(LANG === 'en' ? 'System print dialog — print styles match the exported page' : '已调起系统打印对话框（打印样式与导出网页一致）');
    });

    var ob = $('#demoOpenBrowser');
    if (ob) ob.addEventListener('click', function () {
      toast(LANG === 'en' ? 'Opened the final output in the default browser (demo)' : '已在默认浏览器中打开最终产物（演示）');
    });
    var cpath = $('#demoCopyPath');
    if (cpath) cpath.addEventListener('click', function () {
      var path = $('#demoSuccPath');
      copyText(path ? path.textContent : '').then(function () {
        toast(LANG === 'en' ? 'Path copied' : '已复制路径');
      });
    });

    document.addEventListener('mdp:lang', renderAll);
    renderAll();
  }

  /* ---------------- 主题画廊 ---------------- */
  function initGallery() {
    var list = $('#themeList'), stage = $('#galleryStage');
    if (!list || !stage) return;

    var state = { theme: 'techblue', fs: 16, lh: 1.75, radius: 12, font: 'default', bg: 'theme' };
    var FONT_STACKS = {
      default: null,
      sans: "-apple-system,'Segoe UI','PingFang SC','Microsoft YaHei',sans-serif",
      serif: "Georgia,'Times New Roman','Songti SC','SimSun',serif",
      mono: "'JetBrains Mono',Consolas,'Courier New',monospace"
    };

    function themeObj() {
      return SITE_DATA.THEMES.filter(function (t) { return t.id === state.theme; })[0] || SITE_DATA.THEMES[0];
    }

    function renderList() {
      list.innerHTML = SITE_DATA.THEMES.map(function (t) {
        var on = t.id === state.theme;
        return '<button type="button" class="theme-btn' + (on ? ' active' : '') + '" data-theme="' + t.id + '" aria-pressed="' + on + '">' +
          '<span class="theme-swatch" style="background:' + t.accent + '">M</span>' +
          '<span class="theme-meta"><b>' + (LANG === 'en' ? t.en : t.zh) + '</b><span>' + (LANG === 'en' ? t.enDesc : t.zhDesc) + '</span></span>' +
          '</button>';
      }).join('');
    }

    function renderStage() {
      var t = themeObj();
      var text = SITE_DATA.GALLERY_DOC[LANG] || SITE_DATA.GALLERY_DOC.zh;
      var res = MD.render(text, { toc: false });
      var bg = '';
      if (state.bg === 'solid') bg = 'background:' + t.soft;
      else if (state.bg === 'gradient') bg = 'background:linear-gradient(135deg,' + t.soft + ',' + t.base + ' 55%,' + t.soft + ')';
      else if (state.bg === 'texture') bg = 'background:radial-gradient(' + t.border + ' 1px,transparent 1px) 0 0/18px 18px,' + t.base;

      var rEl = $('#gRadius');
      if (rEl) { var rItem = rEl.closest('.typo-item'); if (rItem) rItem.classList.toggle('disabled', !!t.plain); }

      if (t.plain) {
        var aStyle = ['--width:820px', '--size:' + state.fs + 'px', '--leading:' + state.lh];
        if (state.font !== 'default') aStyle.push('font-family:' + FONT_STACKS[state.font]);
        if (bg) aStyle.push(bg);
        stage.innerHTML = '<article class="article plain-preview" data-theme="GitHub" style="' + aStyle.join(';') + '">' +
          MD.decorate(res.html) + '</article>';
        return;
      }

      var style = ['--spacing:' + (state.fs / 4) + 'px', 'line-height:' + state.lh,
        '--md-accent:' + t.accent, '--md-accent-soft:' + t.soft, '--md-heading:' + t.fg,
        '--md-border:' + t.border, '--md-muted:' + t.fg, '--md-bg:' + t.base,
        'border-radius:' + state.radius + 'px'];
      if (state.font !== 'default') style.push('font-family:' + FONT_STACKS[state.font]);
      if (bg) style.push(bg);

      stage.innerHTML = '<div class="card markdown-body ' + t.cls + '" style="' + style.join(';') + '">' +
        MD.cardBody(MD.decorate(res.html), false) + '</div>';
    }

    list.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-theme]');
      if (!b) return;
      state.theme = b.dataset.theme;
      renderList(); renderStage();
    });

    var bind = function (id, key, fmt, valId) {
      var el = $(id);
      if (!el) return;
      el.addEventListener('input', function () {
        state[key] = parseFloat(this.value);
        var v = $(valId);
        if (v) v.textContent = fmt(this.value);
        renderStage();
      });
    };
    bind('#gFs', 'fs', function (v) { return v + 'px'; }, '#gFsVal');
    bind('#gLh', 'lh', function (v) { return Number(v).toFixed(2); }, '#gLhVal');
    bind('#gRadius', 'radius', function (v) { return v + 'px'; }, '#gRadiusVal');

    var fontSel = $('#gFont');
    if (fontSel) fontSel.addEventListener('change', function () { state.font = this.value; renderStage(); });

    var bg = $('#gBg');
    if (bg) bg.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-bg]');
      if (!b) return;
      state.bg = b.dataset.bg;
      $$('button', bg).forEach(function (x) { x.classList.toggle('active', x === b); });
      renderStage();
    });

    document.addEventListener('mdp:lang', function () { renderList(); renderStage(); });
    renderList();
    renderStage();
  }

  /* ---------------- 下载按钮 ---------------- */
  var DOWNLOAD_URLS = {
    windows: 'https://easy-1256405210.cos.ap-nanjing.myqcloud.com/easydarwin/MarkdownPad.Pro/MarkdownPad.Pro_0.5.0_x64-setup.exe'
  };

  function initDownload() {
    $$('[data-dl]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        var os = this.dataset.dl;
        var url = DOWNLOAD_URLS[os];
        if (url) {
          toast(LANG === 'en' ? 'Starting download…' : '正在开始下载…');
          if (this.tagName !== 'A' || this.getAttribute('href') !== url) window.open(url, '_blank', 'noopener');
          return;
        }
        e.preventDefault();
        var names = { macos: 'MarkdownPadPro-0.5.0-universal.dmg', linux: 'MarkdownPadPro-0.5.0-x86_64.AppImage' };
        toast(LANG === 'en'
          ? 'Download would start: ' + (names[os] || os)
          : '即将开始下载：' + (names[os] || os));
      });
    });
  }

  /* ---------------- 初始化 ---------------- */
  function init() {
    hydrateIcons(document);
    initNav();
    initLang();
    initHeroApp();
    initExportDemo();
    initGallery();
    initFaq();
    initDownload();
    initReveal();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.MDP = { icon: icon, toast: toast, copyText: copyText, applyLang: applyLang, getLang: function () { return LANG; } };
})();
