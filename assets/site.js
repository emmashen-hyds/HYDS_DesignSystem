(function () {
  var T = window.HYDS_TOKENS;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };

  /* ---------- 程式碼片段：在放入圖示前先抓原始 HTML ---------- */
  function cleanHTML(el) {
    var c = el.cloneNode(true);
    $$('[data-icon],[data-icon-right],[data-icon-small]', c).forEach(function (n) {
      if (n.dataset.icon) n.insertAdjacentText('afterbegin', '⟨I:' + n.dataset.icon + '⟩');
      if (n.dataset.iconSmall) n.insertAdjacentText('afterbegin', '⟨I:' + n.dataset.iconSmall + '⟩');
      if (n.dataset.iconRight) n.insertAdjacentText('beforeend', '⟨I:' + n.dataset.iconRight + '⟩');
      ['data-icon', 'data-icon-right', 'data-icon-small'].forEach(function (a) { n.removeAttribute(a); });
      if (n.tagName === 'SPAN' && !n.className) n.outerHTML = n.innerHTML;
    });
    $$('.demo-label', c).forEach(function (n) { n.outerHTML = '\n<!-- ' + n.textContent + ' -->\n'; });
    $$('[data-toggle-group],[data-quantity]', c).forEach(function (n) { n.removeAttribute('data-toggle-group'); });
    var html = c.innerHTML.replace(/ style="[^"]*"/g, '').replace(/="">/g, '>').replace(/ disabled=""/g, ' disabled');
    html = html.replace(/></g, '>\n<').replace(/\n(<\/(span|div)>)/g, '$1');
    html = html.replace(/⟨I:([\w-]+)⟩/g, '<svg class="hy-icon"><!-- $1 --></svg>');
    return html.replace(/\n\s*\n/g, '\n').replace(/^\s+/gm, '').trim();
  }
  $$('pre[data-code-from="prev-demo"]').forEach(function (pre) {
    var block = pre.closest('.comp-block') || pre.closest('.section');
    var demo = block.querySelector('.demo');
    pre.textContent = cleanHTML(demo);
  });
  var sel = $('#selection .grid'); if (sel) $('#codeSelection').textContent = cleanHTML(sel);

  /* ---------- 圖示 ---------- */
  function placeIcons(root) {
    $$('[data-icon]', root).forEach(function (n) { n.insertAdjacentHTML('afterbegin', hydsIcon(n.dataset.icon, 20)); });
    $$('[data-icon-small]', root).forEach(function (n) { n.insertAdjacentHTML('afterbegin', hydsIcon(n.dataset.iconSmall, 16)); });
    $$('[data-icon-right]', root).forEach(function (n) { n.insertAdjacentHTML('beforeend', hydsIcon(n.dataset.iconRight, 20)); });
  }
  placeIcons(document);
  $('#menuBtn').innerHTML = hydsIcon('menu');

  /* ---------- 複製 ---------- */
  var toastTimer;
  function copy(text, label) {
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).catch(function () {
      var t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove();
    });
    var el = $('#copiedToast'); el.textContent = '已複製 ' + (label || text);
    el.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove('show'); }, 1600);
  }
  document.addEventListener('click', function (e) {
    var c = e.target.closest('[data-copy]'); if (c) copy(c.dataset.copy, c.dataset.copyLabel);
  });

  /* ---------- 片段 ---------- */
  var base = location.href.replace(/[#?].*$/, '').replace(/index\.html$/, '');
  $('#snippetLink').textContent = '<link rel="stylesheet" href="' + base + 'tokens.css">\n<link rel="stylesheet" href="' + base + 'components.css">';
  $('#snippetPrompt').textContent = '請依照 HYDS Design System 製作畫面。設計規範在：' + base + 'HYDS_DesignFoundation.md\n' +
    '請載入 ' + base + 'tokens.css 與 ' + base + 'components.css，\n只使用裡面的 CSS 變數（--hy-*）與元件 class（hy-*），不要自己發明顏色、字級或圓角。';

  /* ---------- 原則 ---------- */
  var rules = [
    ['黑色為主，木質金點綴', '主要動作用黑色；木質金只用在少數想被看見的重點，不用在 Hover。'],
    ['乾淨扁平', '一般卡片用淺灰底，不加邊框、陰影或漸層。'],
    ['有底色就不加框', 'Badge、提示框這類有底色的元件，不另外加邊框。'],
    ['留白寬鬆', '內距寧可大一點，畫面不要擠。'],
    ['只用 Token', '顏色、字級、間距都用變數，不寫死數值。']
  ];
  $('#rules').innerHTML = rules.map(function (r) {
    return '<div class="rule">' + hydsIcon('check-circle') + '<div><b>' + r[0] + '</b><br>' + r[1] + '</div></div>';
  }).join('');

  /* ---------- 色彩 ---------- */
  var sem = T.color.semantic, groups = {};
  Object.keys(sem).forEach(function (k) { var g = k.split('/')[0]; (groups[g] = groups[g] || []).push(k); });
  var groupNames = { text: '文字 text', bg: '背景 bg', border: '邊框 border', icon: '圖示 icon', action: '操作 action', status: '狀態 status', shadow: '陰影色 shadow' };
  $('#semanticTables').innerHTML = Object.keys(groups).map(function (g) {
    return '<p class="note" style="margin-top:20px"><b style="color:var(--hy-text-primary)">' + (groupNames[g] || g) + '</b></p>' +
      '<table class="token-table"><thead><tr><th style="width:52px"></th><th>名稱</th><th>對應原色</th><th>CSS 變數</th><th>用途</th></tr></thead><tbody>' +
      groups[g].map(function (k) {
        var t = sem[k];
        return '<tr><td><span class="chip-swatch" style="background:' + t.value + '"></span></td>' +
          '<td><b style="font-weight:600">' + k + '</b></td><td class="muted">' + t.ref + '<br><span class="mono">' + t.value + '</span></td>' +
          '<td><span class="copy mono" data-copy="' + t.css + '">' + t.css + '</span></td><td class="muted">' + t.description + '</td></tr>';
      }).join('') + '</tbody></table>';
  }).join('');

  var prim = T.color.primitive;
  $('#scales').innerHTML = Object.keys(prim).filter(function (k) { return typeof prim[k] === 'object'; }).map(function (s) {
    return '<div class="scale"><div class="scale-name">' + s + '</div>' + Object.keys(prim[s]).map(function (step) {
      var hex = prim[s][step], alpha = s === 'black-alpha', dark = alpha ? parseInt(step, 10) >= 40 : parseInt(step, 10) >= 500;
      var label = alpha ? step + '%' : hex, copy = alpha ? 'var(--hy-black-alpha-' + step + ')' : hex;
      return '<div class="swatch' + (alpha ? ' swatch--alpha' : '') + '" style="background:' + (alpha ? 'linear-gradient(' + hex + ',' + hex + '),#fff' : hex) + ';color:' + (dark ? '#fff' : '#1a1a1a') + '" data-copy="' + copy + '" title="' + s + '/' + step + ' ' + label + '"><span>' + label + '</span></div>';
    }).join('') + '</div>';
  }).join('');

  /* ---------- 文字 ---------- */
  var ts = T.typography.styles;
  $('#typeList').innerHTML = Object.keys(ts).filter(function (k) { return !/\/(bold)$/.test(k) || /heading|display/.test(k); }).map(function (k) {
    var t = ts[k], sample = /number/.test(k) ? 'NT$ 128,000' : (/display|heading/.test(k) ? '半年設計 Design System' : '用設計讓品牌被看見 Design for brands');
    return '<div class="type-row"><div><div class="name">' + k + '</div><div class="meta">' + t.usage + '</div></div>' +
      '<div class="sample ' + t['class'] + '">' + sample + '</div>' +
      '<div class="meta">' + t.fontSize + ' / ' + t.lineHeight + '<br>字重 ' + t.fontWeight + '・字距 ' + t.letterSpacing + '<br><span class="copy mono" data-copy="' + t['class'] + '">.' + t['class'] + '</span></div></div>';
  }).join('');

  /* ---------- 間距 / 圓角 / 陰影 ---------- */
  $('#spaceList').innerHTML = Object.keys(T.spacing).filter(function (k) { return k !== 'none'; }).map(function (k) {
    var v = T.spacing[k].value;
    return '<div class="space-row"><span class="copy mono" data-copy="' + T.spacing[k].css + '">spacing/' + k + '</span><span class="muted">' + v + '</span><div class="space-bar" style="width:' + v + '"></div></div>';
  }).join('');
  $('#radiusList').innerHTML = Object.keys(T.radius).filter(function (k) { return k !== 'none'; }).map(function (k) {
    var v = T.radius[k].value;
    return '<div><div class="radius-box" style="border-radius:' + (k === 'full' ? '999px' : v) + (k === 'full' ? ';width:96px' : '') + '"></div><div class="token-label copy" data-copy="' + T.radius[k].css + '">radius/' + k + '</div><div class="token-value">' + v + '</div></div>';
  }).join('');
  $('#shadowList').innerHTML = Object.keys(T.shadow).map(function (k) {
    var s = T.shadow[k];
    return '<div><div class="shadow-box" style="box-shadow:' + s.value + '"></div><div class="token-label copy" data-copy="' + s.css + '">shadow/' + k + '</div><div class="token-value">' + s.description + '</div></div>';
  }).join('');

  /* ---------- 版面 ---------- */
  var L = T.layout, names = { mobile: 'Mobile 手機', tablet: 'Tablet 平板', laptop: 'Laptop 筆電', desktop: 'Desktop 桌機' };
  $('#layoutTable').innerHTML = '<thead><tr><th>斷點</th><th>寬度</th><th>欄數</th><th>左右邊距</th><th>欄間距</th><th>內容最大寬</th></tr></thead><tbody>' +
    Object.keys(L).map(function (k) {
      var b = L[k];
      return '<tr><td><b style="font-weight:600">' + names[k] + '</b></td><td>' + b.min + (b.max ? '–' + b.max : ' 以上') + '</td><td>' + b.columns + '</td><td>' + b.margin + '</td><td>' + b.gutter + '</td><td>' + (b.containerMax || '滿版') + '</td></tr>';
    }).join('') + '</tbody>';

  /* ---------- Icon 列表 ---------- */
  var G = window.HYDS_ICON_GROUPS;
  function renderIcons(q) {
    q = (q || '').trim().toLowerCase(); var count = 0;
    $('#iconGroups').innerHTML = Object.keys(G).map(function (g) {
      var list = G[g].filter(function (n) { return !q || n.indexOf(q) > -1; }); count += list.length;
      if (!list.length) return '';
      return '<p class="note"><b style="color:var(--hy-text-primary)">' + g + '</b>　' + list.length + '</p><div class="icon-grid">' +
        list.map(function (n) { return '<button class="icon-cell" data-icon-name="' + n + '" title="複製 ' + n + ' 的 SVG">' + hydsIcon(n, 24) + '<span>' + n + '</span></button>'; }).join('') + '</div>';
    }).join('');
    $('#iconCount').textContent = count + ' 個圖示';
  }
  renderIcons();
  $('#iconSearch').addEventListener('input', function (e) { renderIcons(e.target.value); });
  $('#iconGroups').addEventListener('click', function (e) {
    var b = e.target.closest('[data-icon-name]'); if (!b) return;
    copy(hydsIcon(b.dataset.iconName).replace(' class="hy-icon"', '').replace(' aria-hidden="true"', ''), b.dataset.iconName + ' SVG');
  });

  /* ---------- 互動 ---------- */
  $$('[data-toggle-group]').forEach(function (g) {
    g.addEventListener('click', function (e) {
      var b = e.target.closest('[aria-pressed]'); if (!b || b.disabled) return;
      b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
    });
  });
  $$('[data-quantity]').forEach(function (q) {
    var out = $('output', q), btns = $$('button', q), min = +q.dataset.min, max = +q.dataset.max;
    function sync() { var v = +out.textContent; btns[0].disabled = v <= min; btns[1].disabled = v >= max; }
    btns[0].onclick = function () { out.textContent = Math.max(min, +out.textContent - 1); sync(); };
    btns[1].onclick = function () { out.textContent = Math.min(max, +out.textContent + 1); sync(); };
    sync();
  });

  /* ---------- 目錄 ---------- */
  var sb = $('#sidebar');
  $('#menuBtn').onclick = function () { sb.classList.toggle('open'); };
  $$('.nav a').forEach(function (a) { a.addEventListener('click', function () { sb.classList.remove('open'); }); });
  var links = $$('.nav a'), secs = links.map(function (a) { return $(a.getAttribute('href')); });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id); }); }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  secs.forEach(function (s) { if (s) io.observe(s); });
})();

/* Textarea 字數 */
document.querySelectorAll('textarea[data-count]').forEach(function (t) {
  var out = t.parentNode.querySelector('[data-count-out]'); if (!out) return;
  var max = t.getAttribute('maxlength') || 200;
  function u() { out.textContent = t.value.length + ' / ' + max; }
  t.addEventListener('input', u); u();
});

/* 頁面切換：設計規範 / 元件展示 */
(function () {
  var docs = document.getElementById('top'), show = document.getElementById('showcase');
  var tabs = document.querySelectorAll('.page-switch a');
  var box = document.getElementById('collage');
  function route() {
    var isShow = location.hash === '#showcase';
    docs.hidden = isShow; show.hidden = !isShow;
    document.body.classList.toggle('is-showcase', isShow);
    tabs.forEach(function (t) { t.setAttribute('aria-selected', String((t.dataset.page === 'showcase') === isShow)); });
    if (isShow) { window.requestAnimationFrame(function () { window.scrollTo({ top: 0, behavior: 'instant' }); }); }
    else if (location.hash) { var el = document.querySelector(location.hash); if (el) el.scrollIntoView(); }
    window.dispatchEvent(new Event('resize'));   /* 剛顯示的頁面重新量 Tab 底線、輪播 */
    var sb = document.getElementById('sidebar'); if (sb) sb.classList.remove('open');
  }
  document.querySelectorAll('#scMode [data-mode]').forEach(function (b) {
    b.addEventListener('click', function () { box.classList.toggle('is-collage', b.dataset.mode === 'collage'); });
  });
  window.addEventListener('hashchange', route);
  route();
})();

/* Tab、Tag、Carousel 互動 */
(function () {
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  $$('[data-tabs]').forEach(function (g) {
    g.addEventListener('click', function (e) {
      var t = e.target.closest('.hy-tab');
      if (!t || t.disabled) return;
      $$('.hy-tab', g).forEach(function (x) { x.setAttribute('aria-selected', String(x === t)); });
    });
  });

  $$('[data-tag-group]').forEach(function (g) {
    g.addEventListener('click', function (e) {
      var r = e.target.closest('.hy-tag__remove');
      if (r) { r.parentNode.parentNode.removeChild(r.parentNode); return; }
      var add = e.target.closest('.hy-tag--add');
      if (add) startTagInput(add);
    });
  });

  /* 新增標籤：原地變輸入框，Enter 新增、Esc 或留空離開 */
  function startTagInput(btn) {
    var sm = btn.classList.contains('hy-tag--sm');
    var input = document.createElement('input');
    input.className = 'hy-tag hy-tag--input' + (sm ? ' hy-tag--sm' : '');
    input.placeholder = '輸入標籤';
    input.setAttribute('aria-label', '輸入新標籤');
    btn.style.display = 'none';
    btn.parentNode.insertBefore(input, btn);
    input.focus();
    var done = false;
    function names() {
      return [].map.call(btn.parentNode.querySelectorAll('.hy-tag:not(.hy-tag--add):not(.hy-tag--input)'), function (t) { return t.textContent.trim(); });
    }
    function commit() {
      var v = input.value.trim();
      if (done || !v || names().indexOf(v) > -1) { input.value = ''; return false; }
      var t = document.createElement('span');
      t.className = 'hy-tag' + (sm ? ' hy-tag--sm' : '');
      t.textContent = v;
      var rm = document.createElement('button');
      rm.className = 'hy-tag__remove'; rm.setAttribute('aria-label', '移除');
      rm.innerHTML = hydsIcon('close', 20);
      t.appendChild(rm);
      btn.parentNode.insertBefore(t, input);
      input.value = '';
      return true;
    }
    function close() {
      if (done) return; done = true;
      input.parentNode && input.parentNode.removeChild(input);
      btn.style.display = '';
    }
    input.addEventListener('keydown', function (e) {
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === 'Enter') { e.preventDefault(); commit(); }
      else if (e.key === 'Escape') { input.value = ''; close(); btn.focus(); }
    });
    input.addEventListener('blur', function () { if (!done) commit(); close(); });
  }

  function dots(box, n, go) {
    box.innerHTML = '';
    for (var i = 0; i < n; i++) {
      var d = document.createElement('button');
      d.type = 'button';
      d.className = 'hy-dot';
      d.setAttribute('aria-label', '第 ' + (i + 1) + ' 張');
      (function (k) { d.onclick = function () { go(k); }; })(i);
      box.appendChild(d);
    }
    return $$('.hy-dot', box);
  }

  $$('[data-carousel]').forEach(function (c) {
    var track = c.querySelector('.hy-carousel__track'), cards = $$('.hy-carousel__card', c);
    var prev = c.querySelector('[data-prev]'), next = c.querySelector('[data-next]');
    function step() { return cards[0].offsetWidth + 16; }
    function go(i) { track.scrollLeft = i * step(); }
    var ds = dots(c.querySelector('.hy-dots'), cards.length, go);
    function sync() {
      var max = track.scrollWidth - track.clientWidth - 2;
      var i = track.scrollLeft >= max ? cards.length - 1 : Math.round(track.scrollLeft / step());
      ds.forEach(function (d, k) { d.classList.toggle('is-active', k === Math.min(i, cards.length - 1)); });
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max;
    }
    prev.onclick = function () { track.scrollLeft -= step(); };
    next.onclick = function () { track.scrollLeft += step(); };
    track.addEventListener('scroll', function () { window.requestAnimationFrame(sync); });
    window.addEventListener('resize', sync);
    sync();
  });

  $$('[data-carousel-image]').forEach(function (c) {
    var imgs = $$('.hy-carousel-image__stage img', c), cur = 0;
    var prev = c.querySelector('.hy-carousel-image__prev'), next = c.querySelector('.hy-carousel-image__next');
    var count = c.querySelector('.hy-carousel-image__count'), cap = c.querySelector('.hy-carousel-image__caption');
    var ds = dots(c.querySelector('.hy-dots'), imgs.length, go);
    function go(i) {
      cur = Math.max(0, Math.min(imgs.length - 1, i));
      imgs.forEach(function (im, k) { im.classList.toggle('is-active', k === cur); });
      ds.forEach(function (d, k) { d.classList.toggle('is-active', k === cur); });
      count.textContent = (cur + 1) + ' / ' + imgs.length;
      cap.textContent = imgs[cur].dataset.caption || '';
      prev.disabled = cur === 0;
      next.disabled = cur === imgs.length - 1;
    }
    prev.onclick = function () { go(cur - 1); };
    next.onclick = function () { go(cur + 1); };
    go(0);
  });
})();

/* Date Picker */
(function () {
  var WD = ['日', '一', '二', '三', '四', '五', '六'];
  var today = new Date(); today.setHours(0, 0, 0, 0);
  function same(a, b) { return a && b && a.getTime() === b.getTime(); }
  function fmt(d) { return d.getFullYear() + '/' + (d.getMonth() + 1) + '/' + d.getDate() + '（' + WD[d.getDay()] + '）'; }
  function short(d) { return (d.getMonth() + 1) + '/' + d.getDate() + '（' + WD[d.getDay()] + '）'; }

  Array.prototype.forEach.call(document.querySelectorAll('[data-datepicker]'), function (field) {
    var range = field.dataset.datepicker === 'range';
    var trigger = field.querySelector('.hy-datefield__trigger');
    var out = field.querySelector('[data-dp-value]');
    var cal = field.querySelector('.hy-calendar');
    var view = new Date(today.getFullYear(), today.getMonth(), 1);
    var inline = field.hasAttribute('data-inline');   /* 固定展開，不收合 */
    var sel = null, start = null, end = null, saved = [null, null];
    function rangeText() { return start.getFullYear() + '/' + (start.getMonth() + 1) + '/' + start.getDate() + ' – ' + (end.getMonth() + 1) + '/' + end.getDate(); }
    if (field.dataset.preset) {
      var ds = field.dataset.preset.split(',');
      start = new Date(today.getFullYear(), today.getMonth(), +ds[0]); end = new Date(today.getFullYear(), today.getMonth(), +ds[1]);
      out.textContent = rangeText();
    }

    function render() {
      var y = view.getFullYear(), m = view.getMonth();
      var first = new Date(y, m, 1), gridStart = new Date(y, m, 1 - first.getDay());
      var lastDay = new Date(y, m + 1, 0);
      var cells = Math.ceil((first.getDay() + lastDay.getDate()) / 7) * 7;
      var h = '<div class="hy-calendar__head"><button type="button" class="hy-icon-btn hy-icon-btn--sm" data-nav="-1" aria-label="上個月">' + hydsIcon('chevron-left', 20) + '</button>' +
        '<div class="hy-calendar__month">' + y + ' 年 ' + (m + 1) + ' 月</div>' +
        '<button type="button" class="hy-icon-btn hy-icon-btn--sm" data-nav="1" aria-label="下個月">' + hydsIcon('chevron-right', 20) + '</button></div>';
      h += '<div class="hy-calendar__weekdays">' + WD.map(function (w) { return '<span>' + w + '</span>'; }).join('') + '</div><div class="hy-calendar__grid">';
      for (var i = 0; i < cells; i++) {
        var d = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i), c = 'hy-day';
        if (d.getMonth() !== m) c += ' is-outside';
        else {
          if (same(d, today)) c += ' is-today';
          if (!range && same(d, sel)) c += ' is-selected';
          if (range && start) {
            if (same(d, start)) c += ' is-range-start';
            if (same(d, end) || (!end && same(d, start))) c += ' is-range-end';
            if (end && d > start && d < end) c += ' is-range-mid';
          }
        }
        h += '<button type="button" class="' + c + '" data-t="' + d.getTime() + '"><span>' + d.getDate() + '</span></button>';
      }
      h += '</div>';
      if (range) {
        var sum = start && end ? short(start) + ' – ' + short(end) + '・共 ' + (Math.round((end - start) / 864e5) + 1) + ' 天' : (start ? '請選擇結束日期' : '請選擇開始日期');
        h += '<div class="hy-calendar__summary">' + sum + '</div><div class="hy-calendar__actions"><button type="button" class="hy-btn hy-btn--secondary hy-btn--sm" data-act="cancel">取消</button><button type="button" class="hy-btn hy-btn--primary hy-btn--sm" data-act="apply"' + (start && end ? '' : ' disabled') + '>套用</button></div>';
      }
      cal.innerHTML = h;
    }
    function open(v) {
      if (inline) v = true;
      cal.hidden = !v; field.classList.toggle('is-open', v); trigger.setAttribute('aria-expanded', String(v));
      if (v) { saved = [start, end]; var base = range ? start : sel; if (base) view = new Date(base.getFullYear(), base.getMonth(), 1); render(); }
    }
    trigger.addEventListener('click', function () { open(cal.hidden); });
    if (inline || field.hasAttribute('data-open')) open(true);
    cal.addEventListener('click', function (e) {
      e.stopPropagation();
      var nav = e.target.closest('[data-nav]'), day = e.target.closest('.hy-day'), act = e.target.closest('[data-act]');
      if (nav) { view = new Date(view.getFullYear(), view.getMonth() + Number(nav.dataset.nav), 1); render(); return; }
      if (day) {
        var d = new Date(Number(day.dataset.t));
        if (!range) { sel = d; out.textContent = fmt(d); open(false); return; }
        if (!start || end) { start = d; end = null; } else if (d < start) { start = d; } else { end = d; }
        render(); return;
      }
      if (act) {
        if (act.dataset.act === 'apply') { out.textContent = rangeText(); }
        else { start = saved[0]; end = saved[1]; }
        open(false);
      }
    });
    document.addEventListener('click', function (e) { if (!inline && !cal.hidden && !field.contains(e.target)) { if (range) { start = saved[0]; end = saved[1]; } open(false); } });
  });
})();

/* 可捲動 Tab：底線滑動＋右側淡出 */
(function () {
  Array.prototype.forEach.call(document.querySelectorAll('.hy-tabs--slide'), function (bar) {
    var ind = document.createElement('span'); ind.className = 'hy-tabs__indicator'; bar.appendChild(ind);
    function place() {
      var t = bar.querySelector('.hy-tab[aria-selected="true"]'); if (!t) return;
      ind.style.left = t.offsetLeft + 'px'; ind.style.width = t.offsetWidth + 'px';
    }
    function edge() { bar.classList.toggle('is-end', bar.scrollLeft + bar.clientWidth >= bar.scrollWidth - 2); }
    bar.addEventListener('click', function (e) {
      var t = e.target.closest('.hy-tab'); if (!t || t.disabled) return;
      window.requestAnimationFrame(function () {
        place();
        var l = t.offsetLeft, r = l + t.offsetWidth;
        if (l < bar.scrollLeft) bar.scrollLeft = l - 24;
        else if (r > bar.scrollLeft + bar.clientWidth) bar.scrollLeft = r - bar.clientWidth + 48;
      });
    });
    bar.addEventListener('scroll', edge);
    window.addEventListener('resize', function () { place(); edge(); });
    ind.style.transition = 'none'; place(); edge(); ind.offsetWidth; ind.style.transition = '';
  });
})();

/* Motion 示範：來回播放 */
(function () {
  var b = document.getElementById('motionPlay'); if (!b) return;
  b.addEventListener('click', function () { b.parentNode.classList.toggle('is-on'); });
})();

/* 按鈕 Hover 圓形從滑鼠進入的位置擴散：記下進入點 */
(function () {
  document.addEventListener('pointerover', function (e) {
    var b = e.target.closest && e.target.closest('.hy-btn--secondary, .hy-btn--tertiary, .hy-text-btn, .hy-icon-btn');
    if (!b || (e.relatedTarget && b.contains(e.relatedTarget))) return;
    var r = b.getBoundingClientRect();
    b.style.setProperty('--hy-hover-x', (e.clientX - r.left) + 'px');
    b.style.setProperty('--hy-hover-y', (e.clientY - r.top) + 'px');
  });
  document.addEventListener('pointerout', function (e) {
    var b = e.target.closest && e.target.closest('.hy-btn--secondary, .hy-btn--tertiary, .hy-text-btn, .hy-icon-btn');
    if (!b || (e.relatedTarget && b.contains(e.relatedTarget))) return;
    var r = b.getBoundingClientRect();
    b.style.setProperty('--hy-hover-x', (e.clientX - r.left) + 'px');
    b.style.setProperty('--hy-hover-y', (e.clientY - r.top) + 'px');
  });
})();

/* Slider、Segmented、下拉選單、清單篩選、圖片編輯、Toast */
(function () {
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  $$('[data-slider]').forEach(function (s) {
    var i = s.querySelector('input'), o = s.querySelector('output');
    function sync() {
      s.style.setProperty('--hy-slider-value', (i.value - i.min) / (i.max - i.min));
      o.textContent = i.value + (s.dataset.unit || '');
    }
    i.addEventListener('input', sync); sync();
  });

  $$('[data-segmented]').forEach(function (g) {
    g.addEventListener('click', function (e) {
      var b = e.target.closest('.hy-segmented__item'); if (!b) return;
      $$('.hy-segmented__item', g).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    });
  });

  $$('[data-menu]').forEach(function (m) {
    m.addEventListener('click', function (e) {
      var b = e.target.closest('.hy-menu__option'); if (!b) return;
      $$('.hy-menu__option', m).forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
      var v = m.parentNode.querySelector('[data-menu-value]'); if (v) v.textContent = b.textContent.trim();
    });
  });

  $$('[data-table-filter]').forEach(function (box) {
    var input = box.querySelector('input'), rows = $$('tbody tr[data-status]', box), empty = box.querySelector('.sc-empty'), status = 'all';
    function run() {
      var q = input.value.trim().toLowerCase(), n = 0;
      rows.forEach(function (r) {
        var ok = (status === 'all' || r.dataset.status === status) && r.textContent.toLowerCase().indexOf(q) > -1;
        r.hidden = !ok; if (ok) n++;
      });
      empty.hidden = n > 0;
    }
    input.addEventListener('input', run);
    $$('[data-filter]', box).forEach(function (t) { t.addEventListener('click', function () { status = t.dataset.filter; run(); }); });
  });

  $$('[data-editor]').forEach(function (ed) {
    var stage = ed.querySelector('.sc-editor__stage'), img = stage.querySelector('img'), range = ed.querySelector('input[type="range"]');
    var x = 0, y = 0, from = null;
    function draw() {
      var z = range.value / 100, mx = stage.clientWidth * (z - 1) / 2, my = stage.clientHeight * (z - 1) / 2;
      x = Math.max(-mx, Math.min(mx, x)); y = Math.max(-my, Math.min(my, y));
      img.style.setProperty('--zoom', z); img.style.setProperty('--px', x + 'px'); img.style.setProperty('--py', y + 'px');
    }
    range.addEventListener('input', draw);
    var radius = ed.querySelector('[data-edit="radius"]'), bright = ed.querySelector('[data-edit="bright"]');
    radius.addEventListener('input', function () { stage.style.borderRadius = radius.value + 'px'; });
    bright.addEventListener('input', function () { img.style.filter = 'brightness(' + bright.value + '%)'; });
    stage.addEventListener('pointerdown', function (e) { from = [e.clientX - x, e.clientY - y]; stage.setPointerCapture(e.pointerId); });
    stage.addEventListener('pointermove', function (e) { if (from) { x = e.clientX - from[0]; y = e.clientY - from[1]; draw(); } });
    ['pointerup', 'pointercancel'].forEach(function (n) { stage.addEventListener(n, function () { from = null; }); });
    $$('.hy-segmented__item', ed).forEach(function (b) { b.addEventListener('click', function () { stage.style.aspectRatio = b.dataset.ratio; draw(); }); });
    ed.querySelector('[data-reset]').addEventListener('click', function () { x = y = 0; [range, radius, bright].forEach(function (i) { i.value = i.defaultValue; i.dispatchEvent(new Event('input')); }); });
    window.addEventListener('resize', draw);
  });

  var timer, toast = document.getElementById('copiedToast');
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-toast]'); if (!b) return;
    toast.textContent = b.dataset.toast; toast.classList.add('show');
    clearTimeout(timer); timer = setTimeout(function () { toast.classList.remove('show'); }, 2000);
  });
})();
