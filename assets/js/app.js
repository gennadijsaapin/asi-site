/* ═══════════════════════════════════════════════════════════════
   ASI AI CYBERSECURITY — логика сайта
   Без внешних зависимостей. Работает из файла (file://).
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var PHONE_INTL = '+375292259171';
  var PHONE_DISP = '+375 (29) 225-91-71';

  /* ─────────── состояние ─────────── */
  var state = {
    lang: 'ru',
    picked: []          // выбранные id услуг
  };

  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ═══════════════ ЯЗЫК ═══════════════ */

  function detectLang() {
    // 1) ?lang=ru в адресе — самый высокий приоритет (ссылки на нужном языке)
    var q = null;
    try {
      var m = /[?&]lang=(ru|be|en)\b/i.exec(location.search || '');
      if (m) q = m[1].toLowerCase();
    } catch (e) {}
    if (q && I18N[q]) return q;

    // 2) сохранённый выбор  3) язык браузера  4) русский
    var saved = null;
    try { saved = localStorage.getItem('asi-lang'); } catch (e) {}
    if (saved && I18N[saved]) return saved;

    var nav = (navigator.language || 'ru').toLowerCase();
    if (nav.indexOf('be') === 0) return 'be';
    if (nav.indexOf('ru') === 0 || nav.indexOf('uk') === 0) return 'ru';
    if (nav.indexOf('en') === 0) return 'en';
    return 'ru';
  }

  function setLang(lang) {
    if (!I18N[lang]) lang = 'ru';
    state.lang = lang;
    window.ASI_LANG = lang;

    document.documentElement.lang = lang;
    try { localStorage.setItem('asi-lang', lang); } catch (e) {}
    // отметка срока хранения: Политика обещает 180 дней
    try { if (window.ASI_PD) window.ASI_PD.touch('asi-lang'); } catch (e) {}

    // тексты
    $$('[data-i18n]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n'));
      if (typeof v === 'string') el.textContent = v;
    });

    // placeholder'ы
    $$('[data-i18n-ph]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-ph'));
      if (typeof v === 'string') el.setAttribute('placeholder', v);
    });

    // meta
    var mt = t('meta.title'), md = t('meta.desc');
    if (typeof mt === 'string') document.title = mt;
    var mdEl = $('meta[name="description"]');
    if (mdEl && typeof md === 'string') mdEl.setAttribute('content', md);

    // кнопки языка
    $$('.lang-btn').forEach(function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-lang') === lang);
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });

    renderChips();
    renderTerminal();
    updateRequest();
  }

  /* ═══════════════ ТЕРМИНАЛ ═══════════════ */

  var termTimer = null;

  function renderTerminal() {
    var box = $('#termBody');
    if (!box) return;

    var lines = t('term');
    if (!Array.isArray(lines)) return;

    if (termTimer) { clearInterval(termTimer); termTimer = null; }
    box.textContent = '';

    var li = 0;
    function nextLine() {
      if (li >= lines.length) {
        var c = document.createElement('span');
        c.className = 'caret';
        box.appendChild(c);
        return;
      }
      var line = lines[li++];
      var span = document.createElement('span');
      span.className = line[0];
      span.textContent = line[1] + '\n';
      box.appendChild(span);
      box.scrollTop = box.scrollHeight;
    }

    // при «уменьшить движение» — показываем сразу
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { while (li < lines.length) nextLine(); return; }

    nextLine();
    termTimer = setInterval(nextLine, 190);
  }

  /* ═══════════════ УСЛУГИ: ЧИПЫ ═══════════════ */

  function renderChips() {
    var box = $('#chips');
    if (!box) return;

    var chips = t('chips');
    if (!Array.isArray(chips)) return;

    box.innerHTML = '';
    chips.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.setAttribute('data-id', c.id);
      b.setAttribute('aria-pressed', 'false');
      b.textContent = c.label;
      if (state.picked.indexOf(c.id) !== -1) {
        b.classList.add('is-on');
        b.setAttribute('aria-pressed', 'true');
      }
      b.addEventListener('click', function () {
        var i = state.picked.indexOf(c.id);
        if (i === -1) state.picked.push(c.id);
        else state.picked.splice(i, 1);
        b.classList.toggle('is-on', i === -1);
        b.setAttribute('aria-pressed', i === -1 ? 'true' : 'false');
        updateRequest();
      });
      box.appendChild(b);
    });
  }

  /* ═══════════════ СБОРКА ЗАЯВКИ ═══════════════ */

  function money(n) { return n + ' ' + t('price.cur'); }

  function buildText() {
    var chips = t('chips') || [];
    var picked = chips.filter(function (c) { return state.picked.indexOf(c.id) !== -1; });

    var sum = 0, hasPer = false, hasRepair = false;
    picked.forEach(function (c) {
      if (c.price === null || c.price === undefined) { hasRepair = true; return; }
      sum += c.price;
      if (c.per) hasPer = true;
    });

    var L = [];
    L.push(t('req.tplHeader'));
    L.push('');
    L.push(t('req.tplServices'));
    if (picked.length) {
      picked.forEach(function (c) {
        var p;
        if (c.price === null || c.price === undefined) p = t('req.tplRepair');
        else p = t('price.from') + ' ' + money(c.price) + (c.per ? t('price.per') : '');
        L.push('• ' + c.label + ' — ' + p);
      });
    } else {
      L.push('• ' + t('req.tplNone'));
    }

    var name = ($('#reqName') && $('#reqName').value || '').trim();
    if (name) { L.push(''); L.push(t('req.tplName') + ' ' + name); }

    var phone = ($('#reqPhone') && $('#reqPhone').value || '').trim();
    if (phone) { L.push(t('req.tplPhone') + ' ' + phone); }

    var com = ($('#reqComment') && $('#reqComment').value || '').trim();
    if (com) { L.push(''); L.push(t('req.tplComment')); L.push(com); }

    L.push('');
    var sumTxt = picked.length
      ? t('price.from') + ' ' + money(sum) + (hasPer ? t('price.per') : '')
      : '—';
    if (hasRepair && picked.length) sumTxt += ' + ' + t('req.tplRepair');
    L.push(t('req.tplSum') + ' ' + sumTxt);

    /* отметка о согласии на обработку ПД — уходит вместе с заявкой,
       чтобы у обеих сторон осталось одинаковое подтверждение */
    if (consent) {
      L.push('');
      L.push(t('req.tplConsent') + ' ' + stamp(consent.ts) +
             ' (' + t('req.tplConsentVer') + ' ' + consent.ver + ')');
    }

    /* технические данные устройства — только если посетитель разрешил
       необязательные cookies. Иначе функция вернёт пустую строку. */
    try {
      if (window.ASI_PD && window.ASI_PD.forRequest) {
        var tech = window.ASI_PD.forRequest();
        if (tech) {
          L.push('');
          L.push(t('req.tplTech') + ' ' + tech);
        }
      }
    } catch (e) {}

    return { text: L.join('\n'), sum: sum, hasPer: hasPer, count: picked.length, hasRepair: hasRepair };
  }

  function updateRequest() {
    var r = buildText();

    var out = $('#reqText');
    if (out) out.textContent = r.text;

    var sumEl = $('#reqSum');
    if (sumEl) {
      var s = r.count
        ? t('price.from') + ' ' + money(r.sum) + (r.hasPer ? t('price.per') : '')
        : '0 ' + t('price.cur');
      if (r.hasRepair && r.count) s += ' + ' + t('req.tplRepair');
      sumEl.textContent = s;
    }

    // ссылки мессенджеров с предзаполненным текстом
    var enc = encodeURIComponent(r.text);
    setHref('#btnVb', 'viber://chat?number=%2B375292259171');
    setHref('#btnSend', botLink());
    updateSendState();
  }

  /* ═══════════════ ССЫЛКА НА БОТА С ЗАЯВКОЙ ═══════════════

     Зачем это нужно. Сайт статический, сервера у нас нет: браузер
     физически не может положить данные в Реестр учёта ПД. Поэтому
     данные уходят в бота короткой строкой, а бот сохраняет их в Реестр
     и создаёт задачу в Штабе.

     Формат строки описан в SHTAB/core/sitelead.py — менять нужно
     в двух местах сразу, иначе заявки перестанут разбираться. */

  var BOT = 'https://t.me/asi_ai_cybersecurity_bot';

  function b64u(s) {
    // UTF-8 → base64url без «=»: Telegram не пропускает «+», «/» и «=»
    try {
      var bytes = new TextEncoder().encode(s);
      var bin = '';
      for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    } catch (e) { return ''; }
  }

  /* ── base36 фиксированной ширины: нужен для сессии, экрана, пояса ── */
  function b36(n, w) {
    n = Math.max(0, Math.floor(n || 0));
    var s = n.toString(36);
    while (s.length < w) s = '0' + s;
    return s.slice(-w);
  }

  function botLink() {
    var phone = (($('#reqPhone') && $('#reqPhone').value) || '').replace(/\D/g, '');
    // без телефона ссылку не строим: заявка без номера бесполезна
    if (phone.length < 9) return BOT;
    phone = phone.slice(0, 12);

    var name = ($('#reqName') && $('#reqName').value || '').trim();

    // маска услуг: порядок совпадает с chips в i18n.js
    var chips = t('chips') || [];
    var mask = 0;
    state.picked.forEach(function (id) {
      for (var i = 0; i < chips.length; i++) {
        if (chips[i].id === id) { mask |= (1 << i); break; }
      }
    });

    var ck = (window.ASI_PD && window.ASI_PD.choice) ? window.ASI_PD.choice() : 'min';
    var dev = (window.ASI_PD && window.ASI_PD.deviceInfo) ? window.ASI_PD.deviceInfo() : {};

    var BROWSERS = ['другой', 'Chrome', 'Firefox', 'Edge', 'Opera', 'Яндекс.Браузер', 'Safari'];
    var OSES = ['другая', 'Windows', 'Linux', 'Android', 'iOS', 'macOS'];
    var bi = BROWSERS.indexOf(dev.browser); if (bi < 0) bi = 0;
    var oi = OSES.indexOf(dev.os); if (oi < 0) oi = 0;

    /* Флаг: cookies + браузер + система + мобильное.
       Складываем в один байт, чтобы влезть в лимит Telegram — 64 знака. */
    var flags = (ck === 'all' ? 1 : 0) | (bi << 1) | (oi << 4) |
                ((dev.mobile === 'да' ? 1 : 0) << 7);

    /* Ниже — только то, что имеет смысл, когда посетитель разрешил
       необязательные cookies. Если разрешил лишь необходимые, поля пустые:
       собирать было нечего, и это правильное поведение. */
    var sess = '';
    var visits = 0;
    var screen = '';
    var lang = '';
    var tzMin = 0;
    var refIdx = 0;

    if (ck === 'all') {
      try {
        sess = (localStorage.getItem('asi_sid') || '').toLowerCase()
                 .replace(/[^0-9a-z]/g, '').slice(-4);
      } catch (e) {}
      try {
        var log = JSON.parse(localStorage.getItem('asi_visit_log') || '[]');
        visits = Math.min(Array.isArray(log) ? log.length : 0, 255);
      } catch (e) {}
      screen = dev.screen || '';
      lang = (dev.lang || '').slice(0, 2).toLowerCase();
      try {
        // смещение от UTC в минутах на сегодняшнюю дату
        tzMin = -new Date().getTimezoneOffset();
      } catch (e) {}
      refIdx = refIndex(dev.referrer);
    }

    var LANGS = ['ru', 'be', 'en', 'uk', 'pl', 'de', 'fr', 'es', 'it', 'tr',
                 'zh', 'ar', 'kk', 'uz'];
    var li = LANGS.indexOf(lang); if (li < 0) li = 14;   // 14 = «другой»

    var sw = 0, sh = 0;
    var m = /(\d+)\s*[x×]\s*(\d+)/.exec(screen || '');
    if (m) { sw = Math.floor(+m[1] / 10); sh = Math.floor(+m[2] / 10); }

    var p = 'S2' +
            phone.padStart(12, '0') +
            (mask & 0xFF).toString(16).toUpperCase().padStart(2, '0') +
            flags.toString(16).toUpperCase().padStart(2, '0') +
            (sess || '0000').padStart(4, '0') +
            visits.toString(16).toUpperCase().padStart(2, '0') +
            b36(sw, 2) + b36(sh, 2) +
            b36(li, 2) +
            b36(Math.floor(tzMin / 15) + 48, 3) +
            b36(refIdx, 1) +
            b64u(name);

    return BOT + '?start=' + p.slice(0, 64);
  }

  /* Откуда пришёл посетитель. Порядок должен совпадать с REFS
     в SHTAB/core/sitelead.py — иначе источник в Реестре «съедет». */
  function refIndex(referrer) {
    var r = (referrer || '').toLowerCase();
    if (!r || r === 'прямой заход') return 0;
    if (/google|yandex|bing|duckduckgo|search/.test(r)) return 1;
    if (/t\.me|telegram/.test(r)) return 2;
    if (/vk\.com/.test(r)) return 3;
    if (/instagram/.test(r)) return 4;
    if (/youtube/.test(r)) return 5;
    return 6;
  }

  function setHref(sel, href) {
    var el = $(sel);
    if (el) el.setAttribute('href', href);
  }

  /* Кнопка «Отправить заявку» без телефона не работает: заявка без номера
     бесполезна, а человек может не заметить, что не заполнил поле.
     Поэтому кнопку гасим и прямо говорим, чего не хватает. */
  function updateSendState() {
    var btn = $('#btnSend');
    if (!btn) return;
    var phone = (($('#reqPhone') && $('#reqPhone').value) || '').replace(/\D/g, '');
    var ready = phone.length >= 9;
    btn.classList.toggle('is-off', !ready);
    btn.setAttribute('aria-disabled', ready ? 'false' : 'true');
    btn.textContent = ready ? t('req.send') : t('req.sendNeedPhone');
  }

  function initSend() {
    var btn = $('#btnSend');
    if (!btn) return;

    btn.addEventListener('click', function (e) {
      var phone = (($('#reqPhone') && $('#reqPhone').value) || '').replace(/\D/g, '');
      if (phone.length < 9) {
        e.preventDefault();
        var f = $('#reqPhone');
        if (f) f.focus();
        return;
      }
      // согласие на обработку ПД обязательно до отправки
      if (!consent) {
        e.preventDefault();
        openPanel('#reqPhone');
        return;
      }

      /* Заявка уходит в Реестр персональных данных сразу, не дожидаясь,
         пока человек откроет Telegram. Шифрование — в pd-live.js.
         Сбой этой отправки не мешает обычному пути через бота:
         ссылка на бота уже стоит в href кнопки. */
      if (window.ASI_LIVE && window.ASI_LIVE.send) {
        var chips = t('chips') || [];
        var names = [];
        state.picked.forEach(function (id) {
          for (var i = 0; i < chips.length; i++) {
            if (chips[i].id === id) { names.push(chips[i].label || id); break; }
          }
        });
        window.ASI_LIVE.send({
          services: names.join(', '),
          consent: !!consent
        });
      }
    });
  }

  /* ═══════════════ КОПИРОВАНИЕ ═══════════════ */

  function initCopy() {
    var btn = $('#btnCopy');
    if (!btn) return;

    btn.addEventListener('click', function () {
      var text = ($('#reqText') && $('#reqText').textContent) || '';
      var done = function () {
        btn.textContent = t('req.copied');
        btn.disabled = true;
        setTimeout(function () {
          btn.textContent = t('req.copy');   // берём строку текущего языка, а не сохранённую
          btn.disabled = false;
        }, 1800);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () { fallback(text, done); });
      } else {
        fallback(text, done);
      }
    });
  }

  function fallback(text, done) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      done();
    } catch (e) { /* молча — пользователь скопирует вручную */ }
  }

  /* ═══════════════ МЕНЮ ═══════════════ */

  function initMenu() {
    var burger = $('#burger'), nav = $('#nav');
    if (!burger || !nav) return;

    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    $$('#nav a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
        burger.focus();
      }
    });
  }

  /* ═══════════════ ШАПКА ПРИ СКРОЛЛЕ ═══════════════ */

  function initScroll() {
    var hdr = $('#hdr');
    if (!hdr) return;
    var onScroll = function () {
      hdr.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ═══════════════ ПОЯВЛЕНИЕ БЛОКОВ ═══════════════ */

  function initReveal() {
    var items = $$('[data-reveal]');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });

    items.forEach(function (el) { io.observe(el); });
  }

  /* ═══════════════ CANONICAL И OG:URL ═══════════════
     Подставляем фактический адрес страницы. Так canonical всегда верный:
     и локально, и на GitHub Pages, и после переезда на свой домен.
     Параметры запроса (?lang=) отбрасываем — это тот же документ. */

  function initCanonical() {
    if (location.protocol === 'file:') return;   // из файла canonical бессмыслен

    var url = location.origin + location.pathname;

    var c = document.querySelector('link[rel="canonical"]');
    if (c) c.setAttribute('href', url);

    var o = document.querySelector('meta[property="og:url"]');
    if (o) o.setAttribute('content', url);
  }

  /* ═══════════════ СОГЛАСИЕ НА ОБРАБОТКУ ПД ═══════════════

     Зачем это нужно. По статье 5 Закона Республики Беларусь
     «О защите персональных данных» оператор обязан получить согласие
     ДО начала обработки данных. Поэтому поля имени и комментария
     закрыты, пока человек не подтвердит согласие.

     Особенность сайта: форма ничего не отправляет на сервер — она
     собирает текст и открывает мессенджер. Значит согласие,
     отмеченное на сайте, фиксируется в браузере человека, а к нам
     попадает вместе с текстом заявки, который он отправляет сам.
     Так у обеих сторон остаётся одно и то же подтверждение. */

  var CONSENT_VER = '2026-11-27';        // версия документов, с которой сверяем
  var CONSENT_KEY = 'asi-consent';

  var consent = null;                    // {ts, ver} — действующее согласие
  var pendingField = null;               // поле, из-за которого открыли панель

  function loadConsent() {
    try {
      var raw = localStorage.getItem(CONSENT_KEY);
      if (!raw) return null;
      var c = JSON.parse(raw);
      if (c && c.ver === CONSENT_VER) return c;   // старую версию переспрашиваем
    } catch (e) {}
    return null;
  }

  function saveConsent() {
    var c = { ts: new Date().toISOString(), ver: CONSENT_VER };
    consent = c;
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify(c)); } catch (e) {}
    try { if (window.ASI_PD) window.ASI_PD.touch(CONSENT_KEY); } catch (e) {}
    return c;
  }

  /* отметка времени в виде, понятном человеку и в переписке */
  function stamp(iso) {
    try {
      var d = new Date(iso);
      var p = function (n) { return (n < 10 ? '0' : '') + n; };
      return p(d.getDate()) + '.' + p(d.getMonth() + 1) + '.' + d.getFullYear() +
             ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
    } catch (e) { return ''; }
  }

  function lockFields(on) {
    ['#reqName', '#reqPhone', '#reqComment'].forEach(function (sel) {
      var el = $(sel);
      if (!el) return;
      if (on) {
        el.setAttribute('readonly', '');
        var lab = el.closest('.req-field');
        if (lab) lab.classList.add('is-locked');
      } else {
        el.removeAttribute('readonly');
        var lab2 = el.closest('.req-field');
        if (lab2) lab2.classList.remove('is-locked');
      }
    });
  }

  function showStatus(kind) {
    var box = $('#pdStatus');
    if (!box) return;
    box.hidden = false;
    box.className = 'pd-status ' + (kind === 'yes' ? 'is-yes' : 'is-no');
    box.textContent = kind === 'yes'
      ? t('pd.statusYes') + (consent ? ' (' + stamp(consent.ts) + ')' : '')
      : t('pd.statusNo');
  }

  function openPanel(field) {
    pendingField = field || null;
    var ov = $('#pdOverlay');
    if (!ov) return;
    ov.hidden = false;
    // следующий кадр — чтобы сработал CSS-переход
    requestAnimationFrame(function () { ov.classList.add('is-open'); });
    var b = $('#pdAgree');
    if (b) setTimeout(function () { b.focus(); }, 120);
  }

  function closePanel() {
    var ov = $('#pdOverlay');
    if (!ov) return;
    ov.classList.remove('is-open');
    setTimeout(function () { ov.hidden = true; }, 220);
  }

  function initConsent() {
    var ov = $('#pdOverlay');
    if (!ov) return;

    consent = loadConsent();
    lockFields(!consent);
    if (consent) showStatus('yes');

    // клик по закрытому полю открывает панель
    ['#reqName', '#reqPhone', '#reqComment'].forEach(function (sel) {
      var el = $(sel);
      if (!el) return;
      el.addEventListener('focus', function () {
        if (consent) return;
        el.blur();
        openPanel(sel);
      });
      el.addEventListener('click', function () {
        if (consent) return;
        openPanel(sel);
      });
    });

    var agree = $('#pdAgree');
    if (agree) agree.addEventListener('click', function () {
      saveConsent();
      lockFields(false);
      showStatus('yes');
      closePanel();
      updateRequest();
      var f = pendingField ? $(pendingField) : null;
      pendingField = null;
      if (f) setTimeout(function () { f.focus(); }, 240);
    });

    var no = $('#pdDecline');
    if (no) no.addEventListener('click', function () {
      closePanel();
      showStatus('no');
      pendingField = null;
    });

    var x = $('#pdClose');
    if (x) x.addEventListener('click', function () { closePanel(); pendingField = null; });

    // клик по тёмному фону и Escape закрывают панель
    ov.addEventListener('click', function (e) {
      if (e.target === ov) { closePanel(); pendingField = null; }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && ov.classList.contains('is-open')) {
        closePanel(); pendingField = null;
      }
    });
  }

  /* ═══════════════ ГОД В ПОДВАЛЕ ═══════════════ */

  function initYear() {
    var y = $('#year');
    if (y) y.textContent = String(new Date().getFullYear());
  }

  /* ═══════════════ СТАРТ ═══════════════ */

  function init() {
    state.lang = detectLang();
    window.ASI_LANG = state.lang;

    // слушатели языка
    $$('.lang-btn').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
    });

    // поля формы
    ['#reqName', '#reqPhone', '#reqComment'].forEach(function (sel) {
      var el = $(sel);
      if (el) el.addEventListener('input', updateRequest);
    });

    initMenu();
    initScroll();
    initReveal();
    initCopy();
    initSend();
    initCanonical();
    initYear();
    initConsent();

    setLang(state.lang);   // первичная отрисовка всего
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
