/* ═══════════════════════════════════════════════════════════════════════════
   МГНОВЕННАЯ ПЕРЕДАЧА ЗАЯВКИ В РЕЕСТР ПЕРСОНАЛЬНЫХ ДАННЫХ

   ЗАЧЕМ
   Сайт лежит на GitHub Pages — это статические файлы, своего сервера у нас
   нет. Браузер посетителя не может дописаться до Реестра напрямую. Нужна
   точка в интернете, куда он отправит данные.

   ЧТО ПРОИСХОДИТ ПРИ НАЖАТИИ «ОТПРАВИТЬ ЗАЯВКУ»
   1. Данные (имя, телефон, услуга, cookies, техданные) шифруются прямо
      в браузере: AES-256-GCM, ключ случайный на каждое сообщение.
   2. Сам ключ заворачивается в RSA-2048-OAEP нашим публичным ключом.
   3. Зашифрованный блок уходит на ntfy.sh.
   4. Наш приёмник (SHTAB/core/pdlive.py) забирает его, расшифровывает
      приватным ключом и записывает заявку в Реестр.
   5. Параллельно заявка открывается в Telegram — как и раньше.

   ЧТО ВИДИТ ПОСТОРОННИЙ СЕРВЕР
   Только нечитаемый набор байт. Приватный ключ лежит на нашей машине
   и в браузер не попадает никогда.

   ЕСЛИ ЧТО-ТО НЕ СРААБОТАЛО
   Отправка в Реестр не должна ломать обычный путь через Telegram.
   Любая ошибка здесь молча игнорируется — кнопка продолжает работать.
   ═══════════════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* Публичный ключ. Приватного здесь нет и быть не может — иначе
     шифрование теряет смысл. Меняется вместе с ключом на сервере:
     SHTAB/core/pdlive.py --pubkey */
  var PUB_B64 = 'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAvXsyBhQP5+U+j4iWJ3agztBUbbB+qH+6pa1D2ZMyvfvJg4Kj+lz8k1eLic1VhLhDa3kPyneIOB0fkB/xl11Pg3lPMBrmLG9jFcd3y0hv8kibVlDujnghwD01CWaqYE3vm8Nc8FhvEWXhViR0e0f8jDNphJybsVHLp87dQqQs7EtoIPPdMJqPYCNV48hQ68SJC5ho6HfI2I7kr+o5GbMDUPUJV+Q9MooMvVyxkNfL12l1CxIJsiWkjd/b1IqzucqL04pq0wknVgI28/Qy0MTLzw6RIPpI9Qk3IfZApqyUhTfyU+Vj0BWeJorhq2OijbXB3uG1hJmaasVS3sBDaIz7lQIDAQAB';

  /* Топик ntfy — это и есть секрет: кто знает имя, тот может читать
     (но не расшифровать). Символы случайные, топик неугадываем.
     Меняется вместе с SHTAB/data/pd/keys/ntfy.txt */
  var TOPIC = 'asi-pd-k7x2m9q4';

  var VERSION = '1';

  /* Читаем поле по селектору. Своя функция, а не $ из app.js:
     app.js обёрнут в IIFE, его помощники снаружи не видны. */
  function val(sel) {
    var el = document.querySelector(sel);
    return (el && el.value) || '';
  }

  function b64ToBuf(b64) {
    var bin = atob(b64);
    var buf = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
    return buf.buffer;
  }

  function bufToB64u(buf) {
    var bytes = new Uint8Array(buf);
    var s = '';
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  /* Собирает всё, что нужно Реестру. Отдельная функция — чтобы её можно
     было проверить в тестах, не отправляя ничего наружу. */
  function payload(extra) {
    var dev = (window.ASI_PD && window.ASI_PD.deviceInfo)
      ? window.ASI_PD.deviceInfo() : {};
    var choice = (window.ASI_PD && window.ASI_PD.choice)
      ? window.ASI_PD.choice() : 'min';

    var visits = 0;
    try {
      var log = JSON.parse(localStorage.getItem('asi_visit_log') || '[]');
      visits = Array.isArray(log) ? log.length : 0;
    } catch (e) {}

    var sid = '';
    try {
      sid = (localStorage.getItem('asi_sid') || '').toLowerCase()
        .replace(/[^0-9a-z]/g, '').slice(-6);
    } catch (e) {}

    var tzMin = 0;
    try { tzMin = -new Date().getTimezoneOffset(); } catch (e) {}

    var name = (val('#reqName')).trim();
    var phone = val('#reqPhone').replace(/\D/g, '');

    var d = {
      kind: 'lead',
      name: name,
      phone: phone,
      services: (extra && extra.services) || '',
      consent: !!(extra && extra.consent),
      values: choice,
      sid: sid,
      visits: visits,
      browser: dev.browser || '',
      os: dev.os || '',
      screen: dev.screen || '',
      lang: (dev.lang || '').slice(0, 2),
      tz_min: tzMin,
      tz_text: tzText(tzMin),
      referrer: dev.referrer || '',
      mobile: dev.mobile === 'да',
      page: dev.page || location.pathname,
      ts: new Date().toISOString()
    };

    /* Технические данные собираем только при согласии на необязательные
       cookies. Если человек выбрал «только необходимые» — этих полей
       просто нет, и это правильное поведение. */
    if (choice !== 'all') {
      d.screen = '';
      d.lang = '';
      d.sid = '';
      d.visits = 0;
      d.referrer = '';
      d.tz_min = 0;
      d.tz_text = '';
    }

    d.tech = [d.browser, d.os, d.screen, d.lang, d.tz_text]
      .filter(Boolean).join(' · ');

    return d;
  }

  function tzText(min) {
    if (min === 0) return 'UTC+0';
    var sign = min > 0 ? '+' : '−';
    var a = Math.abs(min);
    var h = Math.floor(a / 60);
    var m = a % 60;
    return 'UTC' + sign + h + (m ? ':' + (m < 10 ? '0' + m : m) : '');
  }

  /* Шифрует и отправляет. Возвращает промис, который НИКОГДА не отклоняется:
     сбой передачи не должен мешать человеку отправить заявку. */
  function send(extra) {
    try {
      if (!window.crypto || !window.crypto.subtle) {
        return Promise.resolve(false);
      }
      var data = payload(extra);
      if (!data.name || !data.phone) return Promise.resolve(false);

      var json = new TextEncoder().encode(JSON.stringify(data));
      var aesKey = crypto.getRandomValues(new Uint8Array(32));
      var iv = crypto.getRandomValues(new Uint8Array(12));

      return crypto.subtle.importKey(
        'spki', b64ToBuf(PUB_B64),
        { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['encrypt']
      ).then(function (pubKey) {
        return crypto.subtle.encrypt({ name: 'RSA-OAEP' }, pubKey, aesKey)
          .then(function (wrapped) {
            return crypto.subtle.importKey('raw', aesKey, 'AES-GCM', false, ['encrypt'])
              .then(function (k) {
                return crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, k, json);
              })
              .then(function (ct) {
                /* AES-GCM в WebCrypto отдаёт «шифротекст + метка(16)» одним
                   куском. Приёмник ждёт «метка | шифротекст» — разводим. */
                var all = new Uint8Array(ct);
                var body = all.slice(0, all.length - 16);
                var tag = all.slice(all.length - 16);
                var out = new Uint8Array(12 + wrapped.byteLength + 16 + body.length);
                out.set(iv, 0);
                out.set(new Uint8Array(wrapped), 12);
                out.set(tag, 12 + wrapped.byteLength);
                out.set(body, 12 + wrapped.byteLength + 16);
                return VERSION + '.' + bufToB64u(out.buffer);
              });
          });
      }).then(function (msg) {
        return fetch('https://ntfy.sh/' + TOPIC, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain' },
          body: msg
        }).then(function (r) { return r.ok; });
      }).catch(function () {
        return false;   // молча: Telegram-путь всё равно сработает
      });
    } catch (e) {
      return Promise.resolve(false);
    }
  }

  window.ASI_LIVE = {
    send: send,
    payload: payload,
    tzText: tzText,
    topic: TOPIC
  };
})();