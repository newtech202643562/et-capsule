/* الكبسولة الرقمية — تطبيق الواجهة (نسخة ثابتة تعمل بدون سيرفر) */
(function () {
  'use strict';

  var STORE_FAVS = 'kapsula_favs';
  var TAB_KEY = 'kapsula_tab';
  var TAG_LABEL = { free: 'مجاني', paid: 'مدفوع', oss: 'مفتوح المصدر' };
  var TAG_CLASS = { free: 'free', paid: 'paid', oss: 'oss' };

  var SVG = {
    shield: '<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/>',
    'shield-check': '<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
    star: '<path d="M12 4l2.4 5 5.6.7-4 3.9 1 5.4-5-2.7-5 2.7 1-5.4-4-3.9 5.6-.7z"/>',
    power: '<path d="M12 4v7"/><path d="M7.5 7a7 7 0 1 0 9 0"/>',
    'arrow-up': '<path d="M12 19V5"/><path d="M6 11l6-6 6 6"/>',
    external: '<path d="M9 6h9v9"/><path d="M18 6L8 18"/>',
    chat: '<path d="M20 4H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h3v3l4-3h9a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1z"/>',
    pen: '<path d="M4 20l4-1 10-10-3-3L5 16l-1 4z"/><path d="M14 6l4 4"/>',
    image: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.4"/><path d="M4 17l5-5 4 4 3-3 4 4"/>',
    film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9.5l5 2.5-5 2.5z"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/>',
    code: '<path d="M8 8l-4 4 4 4"/><path d="M16 8l4 4-4 4"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
    flask: '<path d="M9 3h6"/><path d="M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8"/><path d="M16 5l3 3"/>',
    lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    network: '<circle cx="12" cy="5" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path d="M12 7v4M12 11l-6 5M12 11l6 5"/>',
    bug: '<circle cx="12" cy="13" r="5"/><path d="M12 8V5M7 10L4 8M17 10l3-2M7 16l-3 2M17 16l3 2M7 13H4M17 13h3"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',
    eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/>',
    child: '<circle cx="12" cy="7" r="3"/><path d="M6 21v-3a6 6 0 0 1 12 0v3"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 5.5v15"/>',
    user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
    download: '<path d="M12 4v11"/><path d="M7.5 11l4.5 4.5 4.5-4.5"/><path d="M5 20h14"/>',
    globe: '<circle cx="12" cy="12" r="8"/><path d="M4 12h16"/><path d="M12 4a14 14 0 0 1 0 16a14 14 0 0 1 0-16z"/>',
    link: '<path d="M10 14a4 4 0 0 1 0-6l2-2a4 4 0 0 1 6 6l-1 1"/><path d="M14 10a4 4 0 0 1 0 6l-2 2a4 4 0 0 1-6-6l1-1"/>'
  };

  var CAT_ICON = {
    'محادثة': 'chat', 'بحث': 'search', 'كتابة': 'pen', 'صور': 'image', 'فيديو': 'film',
    'صوت': 'mic', 'برمجة': 'code', 'إنتاجية': 'gear',
    'فحص الملفات والروابط': 'flask', 'كلمات المرور': 'key', 'المصادقة الثنائية': 'shield-check',
    'التشفير': 'lock', 'الشبكات': 'network', 'تحليل البرمجيات الخبيثة': 'bug',
    'اختبار الاختراق': 'target', 'الخصوصية': 'eye', 'حماية الأطفال': 'child',
    'التعلّم والأخبار': 'book', 'حماية الحسابات': 'user'
  };

  function icon(name, extraClass) {
    var body = SVG[name] || SVG.link;
    return '<svg class="ic ' + (extraClass || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  }

  function hydrateIcons(root) {
    var nodes = (root || document).querySelectorAll('[data-icon]');
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].innerHTML = icon(nodes[i].getAttribute('data-icon'));
    }
  }

  var state = {
    data: { ai: [], cyber: [] },
    favs: [],
    query: '',
    filter: 'all',
    ready: false
  };

  var el = {};

  function $(id) { return document.getElementById(id); }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function safeGet(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }

  function safeSet(key, value) {
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode */ }
  }

  function sessionGet(key) {
    try { return window.sessionStorage.getItem(key) || ''; } catch (e) { return ''; }
  }

  function sessionSet(key, value) {
    try { window.sessionStorage.setItem(key, value); } catch (e) { /* ignore */ }
  }

  function toast(msg) {
    var t = el.toast;
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  function categories() {
    var seen = {};
    var list = [];
    state.data.ai.concat(state.data.cyber).forEach(function (item) {
      if (!seen[item.cat]) { seen[item.cat] = true; list.push(item.cat); }
    });
    return list;
  }

  function allTools() { return state.data.ai.concat(state.data.cyber); }

  function countFor(filter) {
    if (filter === 'all') return state.data.ai.length + state.data.cyber.length;
    if (filter === 'fav') {
      return allTools().filter(function (i) { return state.favs.indexOf(i.id) !== -1; }).length;
    }
    return allTools().filter(function (i) { return i.cat === filter; }).length;
  }

  function buildChips() {
    var chips = [{ key: 'all', label: 'كل الأدوات' }, { key: 'fav', label: '⭐ المفضلة' }];
    categories().forEach(function (c) { chips.push({ key: c, label: c }); });
    el.chips.innerHTML = chips.map(function (c) {
      return '<button class="chip' + (c.key === 'all' ? ' active' : '') + '" data-filter="' + esc(c.key) + '">' +
        esc(c.label) + '<span class="n" data-count="' + esc(c.key) + '"></span></button>';
    }).join('');
  }

  function refreshChipCounts() {
    var nodes = el.chips.querySelectorAll('[data-count]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-count');
      var n = countFor(key);
      nodes[i].textContent = n > 0 ? String(n) : '';
    }
  }

  function setFilter(key) {
    state.filter = key;
    var chips = el.chips.querySelectorAll('.chip');
    for (var i = 0; i < chips.length; i++) {
      chips[i].classList.toggle('active', chips[i].getAttribute('data-filter') === key);
    }
    renderAll();
  }

  function matches(item) {
    if (state.filter === 'fav' && state.favs.indexOf(item.id) === -1) return false;
    if (state.filter !== 'all' && state.filter !== 'fav' && item.cat !== state.filter) return false;
    var q = state.query.trim().toLowerCase();
    if (!q) return true;
    var hay = (item.name + ' ' + item.desc + ' ' + item.cat + ' ' + (TAG_LABEL[item.tag] || '')).toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function cardIcon(item) {
    var fb = '<span class="tool-ico-fb">' + icon(CAT_ICON[item.cat] || 'link') + '</span>';
    if (!item.icon) return fb;
    return '<img class="tool-ico" src="' + esc(item.icon) + '" alt="" width="26" height="26" loading="lazy" ' +
      'decoding="async" onerror="this.parentNode.classList.add(\'noico\');this.remove()">' + fb;
  }

  function cardHtml(item) {
    var isFav = state.favs.indexOf(item.id) !== -1;
    return '' +
      '<article class="card" data-id="' + esc(item.id) + '">' +
        '<div class="card-top">' +
          '<div class="card-ico">' + cardIcon(item) + '</div>' +
          '<div>' +
            '<h3>' + esc(item.name) + '</h3>' +
            '<div class="cat">' + esc(item.cat) + '</div>' +
          '</div>' +
        '</div>' +
        '<p>' + esc(item.desc) + '</p>' +
        '<div class="card-foot">' +
          '<span class="tag ' + (TAG_CLASS[item.tag] || 'free') + '">' + esc(TAG_LABEL[item.tag] || 'مجاني') + '</span>' +
          '<button class="details" data-details="' + esc(item.id) + '" title="تفاصيل الأداة" aria-label="تفاصيل ' + esc(item.name) + '">i</button>' +
          '<button class="fav' + (isFav ? ' on' : '') + '" data-fav="' + esc(item.id) + '" ' +
            'aria-label="' + (isFav ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة') + '" ' +
            'title="' + (isFav ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة') + '">' + icon('star') + '</button>' +
          '<a class="visit" href="' + esc(item.url) + '" target="_blank" rel="noopener noreferrer">زيارة الموقع ' + icon('external') + '</a>' +
        '</div>' +
      '</article>';
  }

  function renderSection(items, gridEl, countEl, sectionEl) {
    var visible = items.filter(matches);
    gridEl.innerHTML = visible.map(cardHtml).join('');
    countEl.textContent = String(visible.length);
    if (sectionEl) sectionEl.classList.toggle('hidden', visible.length === 0);
    return visible.length;
  }

  function renderAll() {
    var aiCount = renderSection(state.data.ai, el.aiGrid, el.aiCount, el.aiSection);
    var secCount = renderSection(state.data.cyber, el.secGrid, el.secCount, el.secSection);

    var total = aiCount + secCount;
    el.qcount.textContent = String(total);
    if (el.tabCountTools) el.tabCountTools.textContent = String(state.data.ai.length + state.data.cyber.length);

    var empty = el.empty;
    if (total === 0) {
      empty.classList.remove('hidden');
      if (state.filter === 'fav' && !state.query.trim()) {
        el.emptyTitle.textContent = 'لا توجد أدوات في المفضلة بعد';
        el.emptyText.textContent = 'اضغط النجمة ☆ على أي أداة لتحفظها هنا وترجع إليها بسرعة.';
      } else if (state.query.trim()) {
        el.emptyTitle.textContent = 'لا نتائج مطابقة';
        el.emptyText.textContent = 'جرّب كلمة أقصر أو بالإنجليزية، أو اختر تصنيفًا آخر من الفلاتر.';
      } else {
        el.emptyTitle.textContent = 'لا أدوات في هذا التصنيف';
        el.emptyText.textContent = 'اختر تصنيفًا آخر أو اعرض كل الأدوات.';
      }
    } else {
      empty.classList.add('hidden');
    }
    refreshChipCounts();
  }

  function toggleFav(id) {
    var idx = state.favs.indexOf(id);
    if (idx === -1) { state.favs.push(id); toast('أُضيفت الأداة إلى المفضلة'); }
    else { state.favs.splice(idx, 1); toast('أُزيلت من المفضلة'); }
    safeSet(STORE_FAVS, state.favs);
    renderAll();
  }

  function renderTips() {
    var tips = window.KAPSULA_TIPS || [];
    el.tipsGrid.innerHTML = tips.map(function (tip, i) {
      var steps = tip.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('');
      var note = tip.note ? '<div class="note">' + esc(tip.note) + '</div>' : '';
      return '' +
        '<div class="tip">' +
          '<button class="tip-head" data-tip="' + i + '" aria-expanded="false">' +
            '<span class="tip-num">' + (i + 1) + '</span>' +
            '<h3>' + esc(tip.title) + '</h3>' +
            '<span class="arrow">▼</span>' +
          '</button>' +
          '<div class="tip-body"><ol>' + steps + '</ol>' + note + '</div>' +
        '</div>';
    }).join('');
    el.tipsCount.textContent = String(tips.length);
  }

  function toggleTip(index) {
    var nodes = el.tipsGrid.querySelectorAll('.tip');
    for (var i = 0; i < nodes.length; i++) {
      if (i === index) {
        var open = nodes[i].classList.toggle('open');
        var head = nodes[i].querySelector('.tip-head');
        if (head) head.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
    }
  }

  function animateCounters() {
    var targets = [
      { node: $('statTools'), value: state.data.ai.length + state.data.cyber.length },
      { node: $('statCats'), value: categories().length },
      { node: $('statTips'), value: (window.KAPSULA_TIPS || []).length }
    ];
    targets.forEach(function (t) {
      if (!t.node) return;
      var end = t.value;
      var dur = 900;
      var done = false;
      t.node.textContent = String(end);
      function finish() { done = true; t.node.textContent = String(end); }
      setTimeout(finish, dur + 200);
      if (typeof requestAnimationFrame !== 'function') return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      var t0 = 0;
      function step(now) {
        if (done) return;
        if (!t0) t0 = now;
        var p = Math.min(1, (now - t0) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        t.node.textContent = String(Math.round(end * eased));
        if (p < 1) requestAnimationFrame(step); else finish();
      }
      requestAnimationFrame(step);
    });
  }

  function switchTab(key, silent) {
    var panels = {
      tools: el.panelTools,
      'ai-sec': el.panelAiSec,
      'cyber-sec': el.panelCyberSec
    };
    if (!panels[key]) key = 'tools';
    Object.keys(panels).forEach(function (k) {
      if (panels[k]) panels[k].classList.toggle('hidden', k !== key);
    });
    var tabs = document.querySelectorAll('.tab');
    for (var i = 0; i < tabs.length; i++) {
      var on = tabs[i].getAttribute('data-tab') === key;
      tabs[i].classList.toggle('active', on);
      tabs[i].setAttribute('aria-selected', on ? 'true' : 'false');
    }
    sessionSet(TAB_KEY, key);
    document.body.classList.toggle('tab-mode', key !== 'tools');
    if (!silent && el.tabs) {
      var hd = document.querySelector('header');
      var navH = hd ? hd.offsetHeight : 70;
      window.scrollTo({ top: Math.max(el.tabs.offsetTop - navH, 0), behavior: 'smooth' });
    }
  }

  function renderAiGuides() {
    var guides = window.KAPSULA_AI_GUIDES || [];
    el.aiGuidesGrid.innerHTML = guides.map(function (g, i) {
      var steps = g.steps.map(function (st) { return '<li>' + esc(st) + '</li>'; }).join('');
      var note = g.note ? '<div class="note">' + esc(g.note) + '</div>' : '';
      var badge = g.badge ? '<span class="src">' + esc(g.badge) + '</span>' : '';
      return '' +
        '<div class="tip" id="guide-' + i + '">' +
          '<button class="tip-head" data-guide="' + i + '" aria-expanded="false">' +
            '<span class="tip-num">' + (i + 1) + '</span>' +
            '<h3>' + esc(g.tool) + '</h3>' +
            badge +
            '<span class="arrow">▼</span>' +
          '</button>' +
          '<div class="tip-body"><ol>' + steps + '</ol>' + note + '</div>' +
        '</div>';
    }).join('');
    el.aiGuidesCount.textContent = String(guides.length);
    if (el.tabCountAi) el.tabCountAi.textContent = String(guides.length);
  }

  function openGuideByName(toolName) {
    var guides = window.KAPSULA_AI_GUIDES || [];
    var idx = -1;
    for (var i = 0; i < guides.length; i++) {
      if (guides[i].tool === toolName) { idx = i; break; }
    }
    switchTab('ai-sec', true);
    if (idx === -1) return;
    var node = document.getElementById('guide-' + idx);
    if (!node) return;
    var all = el.aiGuidesGrid.querySelectorAll('.tip');
    for (var j = 0; j < all.length; j++) all[j].classList.remove('open');
    node.classList.add('open');
    window.scrollTo({ top: node.getBoundingClientRect().top + window.scrollY - 100, behavior: 'smooth' });
  }

  function findTool(id) {
    var all = allTools();
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }

  function openDetails(id) {
    var item = findTool(id);
    if (!item) return;
    var guides = window.KAPSULA_AI_GUIDES || [];
    var guide = null;
    for (var i = 0; i < guides.length; i++) if (guides[i].tool === item.name) { guide = guides[i]; break; }
    el.modalTitle.textContent = item.name;
    el.modalMeta.innerHTML = '<span class="tag ' + (TAG_CLASS[item.tag] || 'free') + '">' + esc(TAG_LABEL[item.tag] || 'مجاني') +
      '</span><span class="cat-badge">' + esc(item.cat) + '</span>';
    el.modalDesc.textContent = item.desc;
    if (guide) {
      el.modalNote.innerHTML = '<strong>أول خطوة تأمين:</strong> ' + esc(guide.steps[0]) +
        (guide.steps[1] ? '<br><strong>ثانيًا:</strong> ' + esc(guide.steps[1]) : '');
      el.modalGuide.classList.remove('hidden');
      el.modalGuide.onclick = function () { closeModal(); openGuideByName(item.name); };
    } else {
      el.modalNote.innerHTML = '<strong>ملاحظة أمان:</strong> ' +
        esc('لا تلصق بيانات حساسة أو مفاتيح في أي أداة خارجية، وأوقف التدريب على محادثاتك من إعدادات الخصوصية، واحذف سجل المحادثات بعد الاستخدام.');
      el.modalGuide.classList.add('hidden');
    }
    el.modalVisit.href = item.url;
    el.modal.classList.remove('hidden');
    document.body.classList.add('locked');
  }

  function closeModal() {
    el.modal.classList.add('hidden');
    document.body.classList.remove('locked');
  }

  function bindAppEvents() {
    var debounce;
    $('q').addEventListener('input', function (e) {
      clearTimeout(debounce);
      var val = e.target.value;
      debounce = setTimeout(function () { state.query = val; renderAll(); }, 110);
    });

    el.chips.addEventListener('click', function (e) {
      var btn = e.target.closest('.chip');
      if (btn) setFilter(btn.getAttribute('data-filter'));
    });

    document.addEventListener('click', function (e) {
      var favBtn = e.target.closest('[data-fav]');
      if (favBtn) { toggleFav(favBtn.getAttribute('data-fav')); return; }
      var detBtn = e.target.closest('[data-details]');
      if (detBtn) { openDetails(detBtn.getAttribute('data-details')); return; }
      var guideBtn = e.target.closest('[data-guide]');
      if (guideBtn) {
        var g = el.aiGuidesGrid.querySelectorAll('.tip');
        var k = Number(guideBtn.getAttribute('data-guide'));
        for (var j = 0; j < g.length; j++) if (j !== k) g[j].classList.remove('open');
        g[k].classList.toggle('open');
        return;
      }
      var tipBtn = e.target.closest('[data-tip]');
      if (tipBtn) { toggleTip(Number(tipBtn.getAttribute('data-tip'))); return; }
      var reset = e.target.closest('[data-reset]');
      if (reset) {
        state.query = '';
        $('q').value = '';
        setFilter('all');
        return;
      }
    });

    if (el.tabs) {
      el.tabs.addEventListener('click', function (e) {
        var t = e.target.closest('.tab');
        if (t) switchTab(t.getAttribute('data-tab'));
      });
    }

    var goBtns = document.querySelectorAll('[data-goto-tab]');
    for (var gi = 0; gi < goBtns.length; gi++) {
      goBtns[gi].addEventListener('click', function (ev) {
        ev.preventDefault();
        switchTab(this.getAttribute('data-goto-tab'));
      });
    }

    $('modalClose').addEventListener('click', closeModal);
    el.modal.addEventListener('click', function (e) { if (e.target === el.modal) closeModal(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

    $('favToggle').addEventListener('click', function () {
      var on = state.filter !== 'fav';
      $('favToggle').classList.toggle('on', on);
      setFilter(on ? 'fav' : 'all');
    });

    var toTop = $('toTop');
    toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    window.addEventListener('scroll', function () {
      toTop.classList.toggle('show', window.scrollY > 600);
    }, { passive: true });
  }

  function boot() {
    el.app = $('app');
    el.chips = $('chips');
    el.aiGrid = $('aiGrid');
    el.secGrid = $('secGrid');
    el.aiCount = $('aiCount');
    el.secCount = $('secCount');
    el.aiSection = $('aiSection');
    el.secSection = $('secSection');
    el.qcount = $('qcount');
    el.empty = $('empty');
    el.emptyTitle = $('emptyTitle');
    el.emptyText = $('emptyText');
    el.tipsGrid = $('tipsGrid');
    el.tipsCount = $('tipsCount');
    el.toast = $('toast');
    el.tabs = $('tabs');
    el.panelTools = $('panel-tools');
    el.panelAiSec = $('panel-ai-sec');
    el.panelCyberSec = $('panel-cyber-sec');
    el.aiGuidesGrid = $('aiGuidesGrid');
    el.aiGuidesCount = $('aiGuidesCount');
    el.tabCountTools = $('tabCountTools');
    el.tabCountAi = $('tabCountAi');
    el.modal = $('modal');
    el.modalTitle = $('modalTitle');
    el.modalMeta = $('modalMeta');
    el.modalDesc = $('modalDesc');
    el.modalNote = $('modalNote');
    el.modalVisit = $('modalVisit');
    el.modalGuide = $('modalGuide');

    hydrateIcons(document);

    var D = window.KAPSULA_DATA || { ai: [], cyber: [] };
    state.data.ai = D.ai || [];
    state.data.cyber = D.cyber || [];

    state.favs = safeGet(STORE_FAVS, []);
    if (!Array.isArray(state.favs)) state.favs = [];

    buildChips();
    bindAppEvents();
    renderTips();
    renderAiGuides();
    state.ready = true;
    renderAll();
    animateCounters();
    switchTab(sessionGet(TAB_KEY) || 'tools', true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
