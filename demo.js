/* ShopWidget Pack — Live Showcase & Customizer (demo page logic) */
(function () {
  'use strict';

  var SOURCES = window.SWP_SOURCES || {};
  var CONFIG_RE = /(\/\* SWP_CONFIG_START \*\/)[\s\S]*?(\/\* SWP_CONFIG_END \*\/)/;

  /* ============================================================
     Widget definitions (fields are rendered into the customizer)
     ============================================================ */
  var WIDGETS = {
    '01': {
      sourceKey: '01',
      heights: { desktop: 335, mobile: 345 },
      fields: [
        { key: 'headline', label: '헤드라인', type: 'text' },
        { key: 'ctaText', label: 'CTA 버튼 문구', type: 'text' },
        { key: 'ctaUrl', label: 'CTA 링크 (URL 또는 #앵커)', type: 'text' },
        { key: 'mode', label: '마감 방식', type: 'select', options: [
          { value: 'midnight', label: '매일 자정 (midnight)' },
          { value: 'custom', label: '지정 시각 (custom)' }
        ] },
        { key: 'deadline', label: '지정 마감 시각', type: 'datetime-local', showIf: function (c) { return c.mode === 'custom'; } },
        { key: 'background', label: '배경색 (시작)', type: 'color' },
        { key: 'backgroundAccent', label: '배경색 (그라데이션 끝)', type: 'color' },
        { key: 'ctaBackground', label: 'CTA 버튼색', type: 'color' },
        { key: 'ctaTextColor', label: 'CTA 글자색', type: 'color' },
        { key: 'sticky', label: '스크롤 시 상단에 고정 (sticky)', type: 'checkbox', wide: true }
      ]
    },
    '02': {
      sourceKey: '02',
      heights: { desktop: 425, mobile: 405 },
      fields: [
        { key: 'threshold', label: '무료배송 기준 금액', type: 'number', step: 1000, min: 0 },
        { key: 'cartTotal', label: '현재 장바구니 금액', type: 'number', step: 1000, min: 0 },
        { key: 'currency', label: '통화 기호', type: 'text' },
        { key: 'currencyPosition', label: '통화 기호 위치', type: 'select', options: [
          { value: 'prefix', label: '앞 (예: ₩50,000)' },
          { value: 'suffix', label: '뒤 (예: 50,000원)' }
        ] },
        { key: 'messageTemplate', label: '남은 금액 문구 ({remaining} 사용)', type: 'text', wide: true },
        { key: 'successMessage', label: '달성 시 문구', type: 'text', wide: true },
        { key: 'background', label: '배경색', type: 'color' },
        { key: 'textColor', label: '글자색', type: 'color' },
        { key: 'barColor', label: '프로그레스 바 색상', type: 'color' },
        { key: 'trackColor', label: '트랙(배경) 색상', type: 'color' }
      ]
    },
    '03': {
      sourceKey: '03',
      heights: { desktop: 300, mobile: 320 },
      fields: [
        { key: 'items', label: '알림 문구 목록 (한 줄에 하나: 이름 | 지역 | 상품 | 시간)', type: 'items', wide: true,
          hint: '각 줄을 "이름 | 지역 | 상품 | 시간" 형식으로 입력하세요.' },
        { key: 'textTemplate', label: '문구 템플릿 ({name} · {product} 사용)', type: 'text', wide: true },
        { key: 'position', label: '표시 위치', type: 'select', options: [
          { value: 'bottom-left', label: '왼쪽 아래' },
          { value: 'bottom-right', label: '오른쪽 아래' }
        ] },
        { key: 'displayDuration', label: '표시 시간 (ms)', type: 'number', step: 500, min: 800 },
        { key: 'interval', label: '다음 알림까지 간격 (ms)', type: 'number', step: 500, min: 500 },
        { key: 'background', label: '배경색', type: 'color' },
        { key: 'textColor', label: '글자색', type: 'color' },
        { key: 'accentColor', label: '포인트 색상', type: 'color' },
        { key: 'dismissForSession', label: '× 누르면 이 세션 동안 다시 표시 안 함', type: 'checkbox', wide: true }
      ]
    },
    '04': {
      sourceKey: '04',
      heights: { desktop: 390, mobile: 430 },
      fields: [
        { key: 'barTitle', label: '하단 바 제목', type: 'text' },
        { key: 'barSubtitle', label: '하단 바 보조 문구', type: 'text' },
        { key: 'ctaText', label: '구매 버튼 문구', type: 'text' },
        { key: 'ctaUrl', label: '구매 버튼 링크', type: 'text' },
        { key: 'chatLabel', label: '카톡 버튼 문구', type: 'text' },
        { key: 'chatUrl', label: '카카오톡 채널 링크', type: 'text', wide: true },
        { key: 'panelTitle', label: '문의 패널 제목', type: 'text' },
        { key: 'showBarOnDesktop', label: '데스크톱에서도 하단 바 표시', type: 'checkbox', wide: true },
        { key: 'barBackground', label: '하단 바 배경색', type: 'color' },
        { key: 'barTextColor', label: '하단 바 글자색', type: 'color' },
        { key: 'ctaBackground', label: '구매 버튼색', type: 'color' },
        { key: 'chatBackground', label: '카톡 버튼색', type: 'color' }
      ]
    },
    '05': {
      sourceKey: '05',
      heights: { desktop: 510, mobile: 540 },
      fields: [
        { key: 'title', label: '섹션 제목', type: 'text' },
        { key: 'subtitle', label: '부제목', type: 'text' },
        { key: 'rating', label: '평균 별점 (0~5)', type: 'number', step: 0.1, min: 0, max: 5 },
        { key: 'reviewCount', label: '전체 리뷰 수', type: 'number', step: 1, min: 0 },
        { key: 'cardsPerView', label: '데스크톱 카드 수', type: 'select', numeric: true, options: [
          { value: 1, label: '1장' },
          { value: 2, label: '2장' },
          { value: 3, label: '3장' }
        ] },
        { key: 'autoplay', label: '자동으로 넘기기 (autoplay)', type: 'checkbox', wide: true },
        { key: 'reviews', label: '리뷰 목록 (한 줄에 하나: 이름 | 별점 | 날짜 | 상품 | 내용)', type: 'reviews', wide: true,
          hint: '각 줄을 "이름 | 별점 | 날짜 | 상품 | 내용" 형식으로 입력하세요.' },
        { key: 'background', label: '배경색', type: 'color' },
        { key: 'cardBackground', label: '카드 배경색', type: 'color' },
        { key: 'textColor', label: '글자색', type: 'color' },
        { key: 'accentColor', label: '별점 색상', type: 'color' }
      ]
    }
  };

  /* ============================================================
     Helpers
     ============================================================ */
  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

  function extractDefaultConfig(source) {
    var m = source.match(/\/\* SWP_CONFIG_START \*\/([\s\S]*?)\/\* SWP_CONFIG_END \*\//);
    if (!m) return {};
    try { return JSON.parse(m[1]); } catch (e) { return {}; }
  }

  function buildSnippet(source, config) {
    var json = JSON.stringify(config, null, 2).replace(/</g, '\\u003c');
    return source.replace(CONFIG_RE, function (match, start, end) { return start + json + end; });
  }

  function pad2(n) { return n < 10 ? '0' + n : String(n); }

  function toLocalInputValue(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + 'T' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  function isHexColor(value) {
    return /^#[0-9a-fA-F]{6}$/.test(String(value || '').trim());
  }

  /* ---------- list <-> textarea serializers ---------- */
  function itemsToText(items) {
    if (!Array.isArray(items)) return '';
    return items.map(function (it) {
      return [it.name || '', it.location || '', it.product || '', it.time || ''].join(' | ');
    }).join('\n');
  }
  function textToItems(text) {
    return String(text || '').split(/\r?\n/).map(function (line) { return line.trim(); })
      .filter(function (line) { return line.length > 0; })
      .map(function (line) {
        var p = line.split('|').map(function (s) { return s.trim(); });
        return { name: p[0] || '', location: p[1] || '', product: p[2] || '', time: p[3] || '' };
      })
      .filter(function (it) { return it.name || it.product; });
  }
  function reviewsToText(reviews) {
    if (!Array.isArray(reviews)) return '';
    return reviews.map(function (r) {
      return [r.name || '', r.rating == null ? 5 : r.rating, r.date || '', r.product || '', r.text || ''].join(' | ');
    }).join('\n');
  }
  function textToReviews(text) {
    return String(text || '').split(/\r?\n/).map(function (line) { return line.trim(); })
      .filter(function (line) { return line.length > 0; })
      .map(function (line) {
        var p = line.split('|').map(function (s) { return s.trim(); });
        var rating = parseInt(p[1], 10);
        return {
          name: p[0] || '고객',
          rating: isNaN(rating) ? 5 : Math.max(1, Math.min(5, rating)),
          date: p[2] || '',
          product: p[3] || '',
          text: p.slice(4).join(' | ') || ''
        };
      })
      .filter(function (r) { return r.text || r.name; });
  }

  /* ============================================================
     Mock store backdrop inside each preview iframe
     ============================================================ */
  var MOCK_CSS = [
    '*{box-sizing:border-box}',
    'html,body{margin:0;padding:0}',
    'body.mk{font-family:-apple-system,BlinkMacSystemFont,"Pretendard Variable",Pretendard,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic","Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#0f172a;background:#ffffff;-webkit-font-smoothing:antialiased;font-size:13px;line-height:1.5}',
    '.mk-header{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 22px;border-bottom:1px solid #eef0f3;background:#fff}',
    '.mk-brand{display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:800;letter-spacing:.09em}',
    '.mk-logo{display:inline-flex;width:24px;height:24px;border-radius:8px;background:#0f172a;color:#fff;align-items:center;justify-content:center;font-size:11px;font-weight:800}',
    '.mk-nav{display:flex;gap:16px;font-size:10.5px;font-weight:700;letter-spacing:.04em;color:#64748b}',
    '.mk-icons{display:flex;gap:6px}',
    '.mk-icon{width:22px;height:22px;border-radius:999px;background:#f1f5f9}',
    '.mk-hero{padding:20px 22px 6px}',
    '.mk-eyebrow{font-size:9.5px;font-weight:800;letter-spacing:.14em;color:#e11d48;margin-bottom:3px}',
    '.mk-h1{font-size:19px;font-weight:800;letter-spacing:-.02em;margin:0;line-height:1.3}',
    '.mk-sub{font-size:11.5px;color:#64748b;margin:3px 0 0}',
    '.mk-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding:12px 22px 22px}',
    '.mk-card{border:1px solid #eef0f3;border-radius:12px;overflow:hidden;background:#fff}',
    '.mk-thumb{height:74px;background:linear-gradient(135deg,#e2e8f0,#f8fafc)}',
    '.mk-thumb.t1{background:linear-gradient(135deg,#fde7d6,#fff7ed)}',
    '.mk-thumb.t2{background:linear-gradient(135deg,#dbeafe,#eff6ff)}',
    '.mk-thumb.t3{background:linear-gradient(135deg,#dcfce7,#f0fdf4)}',
    '.mk-card-body{padding:7px 9px 9px;display:flex;flex-direction:column;gap:2px}',
    '.mk-name{font-size:10px;font-weight:600;color:#334155;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.mk-price{font-size:10.5px;font-weight:800;color:#0f172a}',
    '.mk-pad{padding:14px 22px 0}',
    '.mk-cart-row{display:flex;align-items:center;gap:10px;margin:10px 22px 0;padding:10px;border:1px solid #eef0f3;border-radius:12px}',
    '.mk-cart-thumb{width:46px;height:46px;border-radius:9px;flex:0 0 auto;background:linear-gradient(135deg,#fde7d6,#fff7ed)}',
    '.mk-cart-thumb.b{background:linear-gradient(135deg,#dbeafe,#eff6ff)}',
    '.mk-cart-name{font-size:11px;font-weight:700;color:#334155}',
    '.mk-cart-meta{font-size:10px;color:#94a3b8;margin-top:1px}',
    '.mk-cart-price{margin-left:auto;font-size:11px;font-weight:800;color:#0f172a}',
    '@media (max-width:480px){.mk-header{padding:11px 16px}.mk-nav{display:none}.mk-hero{padding:16px 16px 4px}.mk-grid{padding:10px 16px 18px;gap:8px}.mk-h1{font-size:16px}.mk-thumb{height:62px}.mk-pad{padding:12px 16px 0}.mk-cart-row{margin:8px 16px 0}}'
  ].join('');

  function mockHeader() {
    return '<header class="mk-header"><div class="mk-brand"><span class="mk-logo">D</span><span>DAILY SELECT</span></div><nav class="mk-nav"><span>NEW</span><span>BEST</span><span>SALE</span><span>Q&amp;A</span></nav><div class="mk-icons"><span class="mk-icon"></span><span class="mk-icon"></span></div></header>';
  }
  function mockHero(eyebrow, title, sub) {
    return '<div class="mk-hero"><div class="mk-eyebrow">' + eyebrow + '</div><h1 class="mk-h1">' + title + '</h1>' + (sub ? '<p class="mk-sub">' + sub + '</p>' : '') + '</div>';
  }
  function mockGrid() {
    var names = ['데일리 크림 니트', '오버핏 코튼 셔츠', '미니멀 가죽 카드지갑'];
    var prices = ['₩39,000', '₩29,000', '₩24,000'];
    var html = '<div class="mk-grid">';
    for (var i = 0; i < 3; i++) {
      html += '<div class="mk-card"><div class="mk-thumb t' + (i + 1) + '"></div><div class="mk-card-body"><div class="mk-name">' + names[i] + '</div><div class="mk-price">' + prices[i] + '</div></div></div>';
    }
    return html + '</div>';
  }
  function mockCartRows() {
    return '<div class="mk-cart-row"><div class="mk-cart-thumb"></div><div><div class="mk-cart-name">데일리 크림 니트</div><div class="mk-cart-meta">크림 / M · 1개</div></div><div class="mk-cart-price">₩39,000</div></div>' +
      '<div class="mk-cart-row"><div class="mk-cart-thumb b"></div><div><div class="mk-cart-name">우드 아로마 캔들</div><div class="mk-cart-meta">우드 · 1개</div></div><div class="mk-cart-price">₩24,000</div></div>';
  }

  function mockBodyFor(id, snippet) {
    if (id === '01') return snippet + mockHeader() + mockHero('WINTER SALE', '겨울 시즌 오프 최대 40%', '자정이 지나면 정상가로 돌아갑니다.') + mockGrid();
    if (id === '02') return mockHeader() + mockHero('CART', '장바구니', '무료배송까지 얼마 남았는지 확인해 보세요.') + '<div class="mk-pad">' + snippet + '</div>' + mockCartRows();
    if (id === '03') return mockHeader() + mockHero('NEW ARRIVALS', '이번 주 신상품', '가볍게 둘러보고 마음에 드는 상품을 담아보세요.') + mockGrid() + snippet;
    if (id === '04') return mockHeader() + mockHero('WEEKLY SPECIAL', '오늘 자정까지 40% 할인', '재고 소진 시 조기 마감됩니다.') + mockGrid() + mockGrid() + snippet;
    if (id === '05') return mockHeader() + snippet;
    return snippet;
  }

  function buildPreviewDoc(id, snippet) {
    return '<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>' + MOCK_CSS + '</style></head><body class="mk">' + mockBodyFor(id, snippet) + '</body></html>';
  }

  /* ============================================================
     Clipboard
     ============================================================ */
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function' && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  var demoToastEl = document.getElementById('swp-demo-toast');
  var demoToastTimer = null;
  function showDemoToast(message) {
    if (!demoToastEl) return;
    demoToastEl.textContent = message;
    demoToastEl.classList.add('is-show');
    clearTimeout(demoToastTimer);
    demoToastTimer = setTimeout(function () { demoToastEl.classList.remove('is-show'); }, 2400);
  }

  /* ============================================================
     Build each widget section
     ============================================================ */
  function setupWidget(id) {
    var def = WIDGETS[id];
    if (!def) return;
    var source = SOURCES[def.sourceKey];
    var section = document.getElementById('widget-' + id);
    if (!source || !section) return;

    var defaults = extractDefaultConfig(source);
    var state = { source: source, defaults: defaults, config: clone(defaults), device: 'desktop' };

    var iframe = section.querySelector('.swp-demo-iframe');
    var frameWrap = section.querySelector('.swp-demo-frame-wrap');
    var fieldsEl = section.querySelector('.swp-demo-fields');
    var resetBtn = section.querySelector('.swp-demo-reset');
    var copyBtn = section.querySelector('.swp-demo-copy-btn');
    var copyLabel = copyBtn.querySelector('span');
    var deviceButtons = section.querySelectorAll('.swp-demo-device-toggle button');

    var controls = []; // { def, wrap, sync, refresh }
    var renderTimer = null;

    function currentSnippet() { return buildSnippet(state.source, state.config); }

    function renderPreviewNow() {
      iframe.srcdoc = buildPreviewDoc(id, currentSnippet());
      iframe.style.height = def.heights[state.device] + 'px';
    }
    function schedulePreview() {
      clearTimeout(renderTimer);
      renderTimer = setTimeout(renderPreviewNow, 180);
    }

    function refreshConditional() {
      controls.forEach(function (c) {
        if (c.def.showIf) c.wrap.hidden = !c.def.showIf(state.config);
      });
    }

    function syncAllControls() {
      controls.forEach(function (c) { c.sync(state.config[c.def.key]); });
      refreshConditional();
    }

    function updateValue(key, value) {
      state.config[key] = value;
      refreshConditional();
    }

    /* ---------- field builders ---------- */
    function addField(fieldDef) {
      var wrap = document.createElement('div');
      wrap.className = 'swp-demo-field' + (fieldDef.wide || fieldDef.type === 'items' || fieldDef.type === 'reviews' ? ' swp-demo-field--wide' : '');
      wrap.setAttribute('data-field', fieldDef.key);

      if (fieldDef.type === 'checkbox') {
        var row = document.createElement('div');
        row.className = 'swp-demo-check-row';
        var cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.id = 'f-' + id + '-' + fieldDef.key;
        var cbLabel = document.createElement('label');
        cbLabel.setAttribute('for', cb.id);
        cbLabel.textContent = fieldDef.label;
        row.appendChild(cb);
        row.appendChild(cbLabel);
        wrap.appendChild(row);
        cb.addEventListener('change', function () { updateValue(fieldDef.key, cb.checked); schedulePreview(); });
        fieldsEl.appendChild(wrap);
        controls.push({ def: fieldDef, wrap: wrap, sync: function (v) { cb.checked = !!v; } });
        return;
      }

      var label = document.createElement('label');
      label.setAttribute('for', 'f-' + id + '-' + fieldDef.key);
      label.textContent = fieldDef.label;
      wrap.appendChild(label);

      var input;
      var sync;

      if (fieldDef.type === 'select') {
        input = document.createElement('select');
        input.id = 'f-' + id + '-' + fieldDef.key;
        fieldDef.options.forEach(function (opt) {
          var o = document.createElement('option');
          o.value = String(opt.value);
          o.textContent = opt.label;
          input.appendChild(o);
        });
        input.addEventListener('change', function () {
          updateValue(fieldDef.key, fieldDef.numeric ? Number(input.value) : input.value);
          schedulePreview();
        });
        sync = function (v) { input.value = String(v); };
        wrap.appendChild(input);
      } else if (fieldDef.type === 'color') {
        var colorWrap = document.createElement('div');
        colorWrap.className = 'swp-demo-color-row';
        var colorInput = document.createElement('input');
        colorInput.type = 'color';
        colorInput.id = 'f-' + id + '-' + fieldDef.key;
        var hexInput = document.createElement('input');
        hexInput.type = 'text';
        hexInput.setAttribute('aria-label', fieldDef.label + ' HEX 코드');
        hexInput.spellcheck = false;
        colorWrap.appendChild(colorInput);
        colorWrap.appendChild(hexInput);
        colorInput.addEventListener('input', function () {
          hexInput.value = colorInput.value;
          updateValue(fieldDef.key, colorInput.value);
          schedulePreview();
        });
        hexInput.addEventListener('input', function () {
          var v = hexInput.value.trim();
          if (isHexColor(v)) {
            colorInput.value = v.toLowerCase();
            updateValue(fieldDef.key, v.toLowerCase());
            schedulePreview();
          }
        });
        hexInput.addEventListener('blur', function () {
          var v = hexInput.value.trim();
          if (!isHexColor(v)) {
            var cur = String(state.config[fieldDef.key] || '#000000');
            hexInput.value = isHexColor(cur) ? cur : '#000000';
          } else {
            hexInput.value = v.toLowerCase();
          }
        });
        sync = function (v) {
          var s = String(v || '').trim();
          if (isHexColor(s)) { colorInput.value = s.toLowerCase(); hexInput.value = s.toLowerCase(); }
          else { hexInput.value = s; }
        };
        wrap.appendChild(colorWrap);
        colorInput.addEventListener('click', function () {
          // keep hex text in sync if the OS picker commits without 'input'
          setTimeout(function () { hexInput.value = colorInput.value; }, 0);
        });
      } else if (fieldDef.type === 'items' || fieldDef.type === 'reviews') {
        input = document.createElement('textarea');
        input.id = 'f-' + id + '-' + fieldDef.key;
        input.rows = fieldDef.type === 'items' ? 6 : 8;
        input.spellcheck = false;
        input.addEventListener('input', function () {
          updateValue(fieldDef.key, fieldDef.type === 'items' ? textToItems(input.value) : textToReviews(input.value));
          schedulePreview();
        });
        sync = function (v) { input.value = fieldDef.type === 'items' ? itemsToText(v) : reviewsToText(v); };
        wrap.appendChild(input);
        if (fieldDef.hint) {
          var hint = document.createElement('span');
          hint.className = 'swp-demo-field-hint';
          hint.textContent = fieldDef.hint;
          wrap.appendChild(hint);
        }
      } else if (fieldDef.type === 'datetime-local') {
        input = document.createElement('input');
        input.type = 'datetime-local';
        input.id = 'f-' + id + '-' + fieldDef.key;
        input.addEventListener('change', function () {
          var d = new Date(input.value);
          if (!isNaN(d.getTime())) { updateValue(fieldDef.key, d.toISOString()); schedulePreview(); }
        });
        sync = function (v) { input.value = toLocalInputValue(v); };
        wrap.appendChild(input);
      } else if (fieldDef.type === 'number') {
        input = document.createElement('input');
        input.type = 'number';
        input.id = 'f-' + id + '-' + fieldDef.key;
        if (fieldDef.step != null) input.step = String(fieldDef.step);
        if (fieldDef.min != null) input.min = String(fieldDef.min);
        if (fieldDef.max != null) input.max = String(fieldDef.max);
        input.addEventListener('input', function () {
          var v = parseFloat(input.value);
          if (!isNaN(v)) { updateValue(fieldDef.key, v); schedulePreview(); }
        });
        sync = function (v) { input.value = v == null ? '' : String(v); };
        wrap.appendChild(input);
      } else {
        input = document.createElement('input');
        input.type = 'text';
        input.id = 'f-' + id + '-' + fieldDef.key;
        input.addEventListener('input', function () {
          updateValue(fieldDef.key, input.value);
          schedulePreview();
        });
        sync = function (v) { input.value = v == null ? '' : String(v); };
        wrap.appendChild(input);
      }

      fieldsEl.appendChild(wrap);
      controls.push({ def: fieldDef, wrap: wrap, sync: sync });
    }

    def.fields.forEach(addField);

    /* ---------- initial state ---------- */
    syncAllControls();
    renderPreviewNow();

    /* ---------- reset ---------- */
    resetBtn.addEventListener('click', function () {
      state.config = clone(state.defaults);
      syncAllControls();
      renderPreviewNow();
      showDemoToast('기본 설정으로 되돌렸어요');
    });

    /* ---------- copy ---------- */
    var copyResetTimer = null;
    copyBtn.addEventListener('click', function () {
      var text = currentSnippet();
      copyText(text).then(function (ok) {
        if (ok) {
          copyBtn.classList.add('is-copied');
          copyLabel.textContent = '복사됐어요 ✓';
          showDemoToast('위젯 ' + id + ' HTML 코드가 복사되었습니다');
        } else {
          showDemoToast('복사에 실패했어요. 코드 영역을 직접 복사해 주세요');
        }
        clearTimeout(copyResetTimer);
        copyResetTimer = setTimeout(function () {
          copyBtn.classList.remove('is-copied');
          copyLabel.textContent = 'HTML 코드 복사';
        }, 2000);
      });
    });

    /* ---------- device toggle ---------- */
    deviceButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.device = btn.getAttribute('data-device') === 'mobile' ? 'mobile' : 'desktop';
        deviceButtons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        frameWrap.classList.toggle('is-mobile', state.device === 'mobile');
        iframe.style.height = def.heights[state.device] + 'px';
      });
    });
  }

  Object.keys(WIDGETS).forEach(setupWidget);
})();
