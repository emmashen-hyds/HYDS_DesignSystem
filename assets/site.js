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
  $('#snippetPrompt').textContent = '請依照 HYDS Design System 製作畫面。設計規範在：' + base + 'DESIGN.md\n' +
    '請載入 ' + base + 'tokens.css 與 ' + base + 'components.css，\n只使用裡面的 CSS 變數（--hy-*）與元件 class（hy-*），不要自己發明顏色、字級或圓角。';

  /* ---------- 原則 ---------- */
  var rules = [
    ['主色是黑色', '主要按鈕、選取狀態用黑色 action/primary；木質金（wood）只當點綴：Hover、黑底上的圖示、強調文字。'],
    ['不用玻璃感', '卡片白底、無邊框、無陰影；浮層（下拉選單、日曆）白底加 border/subtle 細框，不加陰影。'],
    ['有底色就不加近色邊框', '有底色的元件（Badge、提示框、面板）不加同色系的邊框。只有白底小元件用 border/subtle。'],
    ['標題內縮 8px 對齊圓角', '標題下方緊接著有圓角的區塊時，標題左右內縮 8px（spacing/xs），讓文字對齊圓角內側。'],
    ['Hover 用木質金', '次要按鈕、Chip 滑過時換成 bg/accent；透明的按鈕滑過用淡木質金 bg/accent-subtle 顯示觸動範圍。'],
    ['可點的文字用 Medium', '按鈕、Chip、表單標籤用 Label 標籤/*/medium；閱讀用的段落用 Body 內文。'],
    ['內距寬鬆', '元件內距寧可大一點：按鈕左右 20、Chip 左右 20、卡片 24。'],
    ['Focus 只用黑框', '輸入欄位 Focus 時邊框變黑（action/primary），不加外圈或陰影。'],
    ['圖示用 icon/* 顏色', '白底 icon/default、黑底 icon/on-inverse、停用 icon/disabled，不要用文字色當圖示色。']
  ];
  $('#rules').innerHTML = rules.map(function (r) {
    return '<div class="rule">' + hydsIcon('check-circle') + '<div><b>' + r[0] + '</b><br>' + r[1] + '</div></div>';
  }).join('');

  /* ---------- 色彩 ---------- */
  var sem = T.color.semantic, groups = {};
  Object.keys(sem).forEach(function (k) { var g = k.split('/')[0]; (groups[g] = groups[g] || []).push(k); });
  var groupNames = { text: '文字 text', bg: '背景 bg', border: '邊框 border', icon: '圖示 icon', action: '操作 action', status: '狀態 status' };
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
      var hex = prim[s][step], dark = parseInt(step, 10) >= 500;
      return '<div class="swatch" style="background:' + hex + ';color:' + (dark ? '#fff' : '#1a1a1a') + '" data-copy="' + hex + '" title="' + s + '/' + step + ' ' + hex + '"><span>' + hex + '</span></div>';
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
