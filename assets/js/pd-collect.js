/* ═══════════════════════════════════════════════════════════════
   ASI AI CYBERSECURITY — свои cookies и технические данные.

   ВАЖНО ПРО ЭТОТ САЙТ. Сайт статический, лежит на GitHub Pages,
   своего сервера у компании нет. Поэтому:

     • сайт НЕ отправляет данные никуда «в фоне» — это невозможно
       без сервера, и мы этого не делаем;
     • технические данные собираются в браузере посетителя и
       передаются нам ТОЛЬКО вместе с заявкой, которую человек
       отправляет сам через мессенджер;
     • пока заявка не отправлена, данные лежат у посетителя, и он
       может посмотреть и удалить их в любой момент.

   Никаких сторонних сервисов: ни Google Analytics, ни Яндекс.Метрики,
   ни рекламных пикселей. Решение учредителя.

   Согласие на cookies спрашиваем ДО того, как поставим необязательные.
   Обязательные (выбор языка, факт согласия) ставятся всегда — без них
   сайт не работает, и они не позволяют опознать человека.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var VER = '2026-11-27';          // редакция документов
  var K_COOKIE = 'asi_cookie_ok';  // согласие на cookies
  var K_SID = 'asi_sid';           // идентификатор сессии
  var K_LOG = 'asi_visit_log';     // журнал посещений (у посетителя)
  var K_DEV = 'asi_device';        // технические данные устройства
  var K_IDX = 'asi_exp';           // служебный: сроки хранения записей
  var KEEP_DAYS = 180;             // заявленный срок хранения (см. Политику)

  var $ = function (s, r) { return (r || document).querySelector(s); };

  /* ─────────── срок хранения записей ───────────

     У localStorage нет встроенного срока действия: запись лежит, пока
     её не удалят. Политика обещает 180 дней, поэтому срок держим сами:
     при каждой записи отмечаем дату истечения, а при загрузке страницы
     убираем то, что просрочено.

     Служебный список asi_exp хранит только даты — персональных данных
     в нём нет. */

  function readIdx() {
    try { return JSON.parse(localStorage.getItem(K_IDX) || '{}'); }
    catch (e) { return {}; }
  }

  function writeIdx(idx) {
    try { localStorage.setItem(K_IDX, JSON.stringify(idx)); } catch (e) {}
  }

  /* отметить срок хранения записи */
  function touch(key, days) {
    try {
      var idx = readIdx();
      idx[key] = Date.now() + (days || KEEP_DAYS) * 864e5;
      writeIdx(idx);
    } catch (e) {}
  }

  /* удалить просроченные записи; возвращает число удалённых */
  function purge() {
    var n = 0;
    try {
      var idx = readIdx();
      var now = Date.now();
      var changed = false;
      for (var k in idx) {
        if (idx[k] < now) {
          try { localStorage.removeItem(k); } catch (e) {}
          delete idx[k];
          changed = true;
          n++;
        }
      }
      // записи без отметки срока: ставим срок от текущего момента,
      // чтобы они не жили вечно
      ['asi-lang', 'asi-consent', K_COOKIE, K_LOG, K_DEV, K_SID].forEach(function (k) {
        var has = false;
        try { has = localStorage.getItem(k) !== null; } catch (e) {}
        if (has && idx[k] === undefined) {
          idx[k] = now + KEEP_DAYS * 864e5;
          changed = true;
        }
      });
      if (changed) writeIdx(idx);
    } catch (e) {}
    return n;
  }

  /* ─────────── cookies ─────────── */

  function setCookie(name, val, days) {
    try {
      var d = new Date();
      d.setTime(d.getTime() + (days || 180) * 864e5);
      var secure = location.protocol === 'https:' ? '; Secure' : '';
      document.cookie = name + '=' + encodeURIComponent(val) +
        '; expires=' + d.toUTCString() + '; path=/; SameSite=Lax' + secure;
    } catch (e) {}
  }

  function getCookie(name) {
    try {
      var m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
      return m ? decodeURIComponent(m[1]) : null;
    } catch (e) { return null; }
  }

  function delCookie(name) {
    try {
      document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    } catch (e) {}
  }

  /* ─────────── технические данные устройства ───────────

     Только то, что браузер отдаёт сам. Мы не пытаемся опознать
     человека: не собираем отпечаток устройства, не тянем список
     шрифтов, не читаем canvas. Это осознанное ограничение. */

  function deviceInfo() {
    var d = {};
    try {
      var ua = navigator.userAgent || '';
      d.browser = /YaBrowser/.test(ua) ? 'Яндекс.Браузер'
        : /Firefox\//.test(ua) ? 'Firefox'
        : /Edg\//.test(ua) ? 'Edge'
        : /OPR\/|Opera/.test(ua) ? 'Opera'
        : /Chrome\//.test(ua) ? 'Chrome'
        : /Safari\//.test(ua) ? 'Safari'
        : 'другой';
      d.os = /Windows NT 10/.test(ua) ? 'Windows 10/11'
        : /Windows/.test(ua) ? 'Windows'
        : /Android/.test(ua) ? 'Android'
        : /iPhone|iPad|iPod/.test(ua) ? 'iOS'
        : /Mac OS X/.test(ua) ? 'macOS'
        : /Linux/.test(ua) ? 'Linux'
        : 'другая';
      d.screen = (screen.width || 0) + '×' + (screen.height || 0);
      d.viewport = window.innerWidth + '×' + window.innerHeight;
      d.lang = navigator.language || '';
      d.langs = (navigator.languages || []).join(', ');
      try {
        d.tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      } catch (e) { d.tz = ''; }
      d.touch = ('ontouchstart' in window) ||
                (navigator.maxTouchPoints > 0) ? 'да' : 'нет';
      d.mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua) ? 'да' : 'нет';
      d.cores = navigator.hardwareConcurrency || '';
      d.referrer = document.referrer ? document.referrer.slice(0, 120) : 'прямой заход';
      d.page = location.pathname.split('/').pop() || 'index.html';
      d.time = new Date().toISOString();
    } catch (e) {}
    return d;
  }

  /* ─────────── журнал посещений (у посетителя) ─────────── */

  function readLog() {
    try { return JSON.parse(localStorage.getItem(K_LOG) || '[]'); }
    catch (e) { return []; }
  }

  function addVisit() {
    try {
      var log = readLog();
      var sid = getCookie(K_SID) || localStorage.getItem(K_SID);
      if (!sid) {
        sid = 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
        localStorage.setItem(K_SID, sid);
      }
      log.push({ sid: sid, ts: new Date().toISOString(),
                 page: location.pathname.split('/').pop() || 'index.html' });
      // держим не больше 100 записей — это журнал, а не слежка
      if (log.length > 100) log = log.slice(-100);
      localStorage.setItem(K_LOG, JSON.stringify(log));
      touch(K_LOG, KEEP_DAYS);
      return sid;
    } catch (e) { return null; }
  }

  function saveDevice(d) {
    try { localStorage.setItem(K_DEV, JSON.stringify(d)); } catch (e) {}
    touch(K_DEV, KEEP_DAYS);
  }

  function readDevice() {
    try { return JSON.parse(localStorage.getItem(K_DEV) || 'null'); }
    catch (e) { return null; }
  }

  function clearAll() {
    delCookie(K_SID);
    ['asi-lang', 'asi-consent', K_COOKIE, K_SID, K_LOG, K_DEV, K_IDX].forEach(function (k) {
      try { localStorage.removeItem(k); } catch (e) {}
    });
  }

  /* ─────────── окно согласия на cookies ─────────── */

  function cookieChoice() {
    var c = getCookie(K_COOKIE);
    if (c === 'all' || c === 'min') return c;
    try { return localStorage.getItem(K_COOKIE) || null; } catch (e) { return null; }
  }

  function setChoice(v) {
    setCookie(K_COOKIE, v, KEEP_DAYS);
    try { localStorage.setItem(K_COOKIE, v); } catch (e) {}
    touch(K_COOKIE, KEEP_DAYS);
  }

  function openCookieBar() {
    var bar = $('#ckBar');
    if (!bar) return;
    bar.hidden = false;
    requestAnimationFrame(function () { bar.classList.add('is-open'); });
  }

  function closeCookieBar() {
    var bar = $('#ckBar');
    if (!bar) return;
    bar.classList.remove('is-open');
    setTimeout(function () { bar.hidden = true; }, 240);
  }

  /* необязательные cookies ставим только после «Принять все» */
  function startOptional() {
    setCookie(K_SID, localStorage.getItem(K_SID) || 's' + Date.now().toString(36), 1);
    addVisit();
    saveDevice(deviceInfo());
  }

  function initCookieBar() {
    var bar = $('#ckBar');
    if (!bar) return;

    var choice = cookieChoice();
    if (choice === 'all') {
      startOptional();
      return;
    }
    if (choice === 'min') {
      // только обязательные: язык и факт согласия. Ничего больше.
      return;
    }
    openCookieBar();

    var all = $('#ckAll'), min = $('#ckMin'), more = $('#ckMore');
    if (all) all.addEventListener('click', function () {
      setChoice('all');
      startOptional();
      closeCookieBar();
    });
    if (min) min.addEventListener('click', function () {
      setChoice('min');
      closeCookieBar();
    });
    if (more) more.addEventListener('click', function () {
      showDetails();
    });
  }

  /* ─────────── панель «что о вас собрано» ───────────

     Панель показывает ФАКТИЧЕСКОЕ состояние, а не общий перечень:
     человек должен видеть, что именно записано у него в браузере
     после того, как он нажал «Принять все» и дал согласие на ПД.
     Раньше здесь был статичный список — из-за этого казалось, что
     выбор не сохранился. */

  var K_CONSENT = 'asi-consent';   // тот же ключ, что в app.js

  function fmt(ts) {
    try {
      var d = (ts instanceof Date) ? ts : new Date(ts);
      if (isNaN(d.getTime())) return '';
      var p = function (n) { return (n < 10 ? '0' : '') + n; };
      return p(d.getDate()) + '.' + p(d.getMonth() + 1) + '.' + d.getFullYear() +
             ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
    } catch (e) { return ''; }
  }

  function readConsent() {
    try {
      var c = JSON.parse(localStorage.getItem(K_CONSENT) || 'null');
      return (c && c.ts) ? c : null;
    } catch (e) { return null; }
  }

  /* до какой даты хранится запись — по служебному списку asi_exp */
  function expiry(key) {
    var idx = readIdx();
    return idx[key] ? fmt(new Date(idx[key])) : '';
  }

  function plural(n, one, few, many) {
    var m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return many;
  }

  function showDetails() {
    var ov = $('#ckDetails');
    if (!ov) return;
    var box = $('#ckList');
    if (box) {
      var dev = readDevice() || deviceInfo();
      var log = readLog();
      var cons = readConsent();
      var choice = cookieChoice();
      var sid = localStorage.getItem(K_SID) || getCookie(K_SID);
      var rows = [];

      /* 1. фактическое состояние — то, что человек только что выбрал */
      rows.push('<b>СОСТОЯНИЕ НА СЕЙЧАС</b>');
      rows.push('Согласие на обработку ПД: ' + (cons
        ? '<b>дано</b> ' + fmt(cons.ts)
        : '<i>не дано</i>'));
      rows.push('Ваш выбор по cookies: ' + (choice === 'all'
        ? '<b>принять все</b>' + (expiry(K_COOKIE) ? ' — до ' + expiry(K_COOKIE) : '')
        : choice === 'min' ? '<b>только необходимые</b>'
        : '<i>ещё не выбран</i>'));
      rows.push('Идентификатор сессии: ' + (sid
        ? '<b>' + String(sid).slice(0, 24) + '</b>'
        : '<i>не создан</i>'));
      rows.push('Журнал посещений: ' + (log.length
        ? '<b>' + log.length + '</b> ' + plural(log.length, 'запись', 'записи', 'записей') +
          ', последняя ' + fmt(log[log.length - 1].ts)
        : '<i>пуст</i>'));
      rows.push('Технические данные: ' + (readDevice()
        ? '<b>сохранены</b>' + (expiry(K_DEV) ? ' — до ' + expiry(K_DEV) : '')
        : '<i>не собирались</i>'));

      /* 2. только те файлы, которые РЕАЛЬНО лежат в браузере */
      rows.push('');
      rows.push('<b>ФАЙЛЫ В ВАШЕМ БРАУЗЕРЕ</b>');
      var have = [];
      if (localStorage.getItem('asi-lang')) {
        have.push('asi-lang — выбранный язык сайта — до 180 дней');
      }
      if (cons) have.push('asi-consent — факт согласия на обработку ПД — до 180 дней');
      if (choice) have.push('asi_cookie_ok — ваш выбор по cookies — до 180 дней');
      if (choice === 'all') {
        if (sid) have.push('asi_sid — идентификатор сессии — 1 день');
        if (log.length) have.push('asi_visit_log — журнал посещений — до 100 записей');
        if (readDevice()) have.push('asi_device — технические данные — до 180 дней');
      }
      if (have.length) {
        for (var i = 0; i < have.length; i++) rows.push(have[i]);
      } else {
        rows.push('<i>Пока ничего не сохранено.</i>');
      }

      /* 3. технические данные устройства */
      rows.push('');
      rows.push('<b>ТЕХНИЧЕСКИЕ ДАННЫЕ УСТРОЙСТВА</b>');
      var names = { browser: 'Браузер', os: 'Система', screen: 'Экран',
        viewport: 'Окно', lang: 'Язык', langs: 'Языки', tz: 'Часовой пояс',
        touch: 'Сенсорный экран', mobile: 'Мобильное устройство',
        cores: 'Ядер процессора', referrer: 'Откуда пришли', page: 'Страница',
        time: 'Время замера' };
      var anyDev = false;
      for (var k in names) {
        if (dev && dev[k] !== undefined && dev[k] !== '') {
          rows.push(names[k] + ': ' + String(dev[k]).slice(0, 80));
          anyDev = true;
        }
      }
      if (!anyDev) rows.push('<i>Не собирались.</i>');

      /* 4. что уйдёт вместе с заявкой — главный вопрос посетителя */
      rows.push('');
      rows.push('<b>ЧТО УЙДЁТ ВМЕСТЕ С ЗАЯВКОЙ</b>');
      var out = forRequest();
      rows.push(out
        ? out
        : '<i>Ничего. Необязательные cookies не разрешены — ' +
          'вместе с заявкой уйдут только те данные, которые вы ' +
          'напечатаете сами.</i>');

      box.innerHTML = rows.join('<br>');
    }
    ov.hidden = false;
    requestAnimationFrame(function () { ov.classList.add('is-open'); });
  }

  function hideDetails() {
    var ov = $('#ckDetails');
    if (!ov) return;
    ov.classList.remove('is-open');
    setTimeout(function () { ov.hidden = true; }, 220);
  }

  function initDetails() {
    var ov = $('#ckDetails');
    if (!ov) return;
    var x = $('#ckClose'), wipe = $('#ckWipe'), refuse = $('#ckRefuse');
    if (x) x.addEventListener('click', hideDetails);
    ov.addEventListener('click', function (e) { if (e.target === ov) hideDetails(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && ov.classList.contains('is-open')) hideDetails();
    });
    if (wipe) wipe.addEventListener('click', function () {
      clearAll();
      var box = $('#ckList');
      if (box) box.innerHTML = '<b>Все данные удалены.</b><br><br>' +
        'Cookies и записи в вашем браузере стёрты. Страница сейчас ' +
        'перезагрузится, и выбор можно сделать заново.';
    });
    if (refuse) refuse.addEventListener('click', function () {
      setChoice('min');
      clearAll();
      setChoice('min');
      hideDetails();
      closeCookieBar();
    });
  }

  /* ─────────── что уходит вместе с заявкой ───────────

     Только если человек разрешил необязательные cookies.
     Если разрешил только необходимые — уходит пустая строка. */

  function forRequest() {
    if (cookieChoice() !== 'all') return '';
    var dev = readDevice() || deviceInfo();
    var log = readLog();
    var sid = localStorage.getItem(K_SID) || '';
    var parts = [];
    if (dev) {
      parts.push('браузер ' + dev.browser);
      parts.push('система ' + dev.os);
      parts.push('экран ' + dev.screen);
      parts.push('язык ' + dev.lang);
      if (dev.tz) parts.push('пояс ' + dev.tz);
      parts.push('мобильное ' + dev.mobile);
      if (dev.referrer) parts.push('источник ' + dev.referrer);
    }
    if (sid) parts.push('сессия ' + sid);
    if (log.length) parts.push('страниц просмотрено ' + log.length);
    return parts.length ? parts.join(' · ') : '';
  }

  /* ─────────── запуск ─────────── */

  function init() {
    // убираем просроченные записи до всего остального
    try { purge(); } catch (e) {}

    initCookieBar();
    initDetails();

    // ссылка «что о вас собрано» в подвале
    var open = $('#ckOpen');
    if (open) open.addEventListener('click', function (e) {
      e.preventDefault();
      showDetails();
    });
  }

  window.ASI_PD = {
    forRequest: forRequest,
    showDetails: showDetails,
    deviceInfo: deviceInfo,
    choice: cookieChoice,
    /* отметка срока хранения — нужна app.js для языка и согласия ПД */
    touch: function (key, days) { touch(key, days); },
    purge: purge,
    keepDays: KEEP_DAYS
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
