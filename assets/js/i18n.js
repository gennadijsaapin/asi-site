/* ═══════════════════════════════════════════════════════════════
   ASI AI CYBERSECURITY — локализация RU / BE / EN
   Юридические данные (наименование, УНП) не переводятся —
   они должны совпадать с регистрационными документами.
   ═══════════════════════════════════════════════════════════════ */

const LEGAL_ORG = 'ООО «ГЛД ИМПЕРИУМ КОРПОРЕЙШН»';
const LEGAL_UNP = 'УНП 491732156';

const I18N = {

/* ─────────────────────────── РУССКИЙ ─────────────────────────── */
ru: {
  'meta.title': 'ASI AI CYBERSECURITY — компьютерная помощь в Гомеле | ООО «ГЛД ИМПЕРИУМ КОРПОРЕЙШН»',
  'meta.desc': 'Установка Windows, чистка ноутбуков, установка SSD, настройка Wi-Fi роутеров, серверы и VPN, абонентское обслуживание офисов. Гомель, ул. Чапаева, 12. Тел. +375 (29) 225-91-71.',

  'a11y.skip': 'Перейти к содержимому',
  'nav.services': 'Услуги', 'nav.process': 'Как работаем', 'nav.why': 'Почему мы',
  'nav.faq': 'Вопросы', 'nav.contacts': 'Контакты', 'nav.cta': 'Оставить заявку',

  'hero.badge': 'Гомель · выезд в день обращения',
  'hero.title1': 'Компьютерная помощь',
  'hero.title2': 'ASI AI CYBERSECURITY',
  'hero.sub': 'Windows, чистка ноутбуков, SSD, Wi-Fi, серверы и VPN, обслуживание офисов. Работаем на своём оборудовании, цену говорим до начала работ.',
  'hero.btn1': 'Оставить заявку', 'hero.btn2': 'Позвонить сейчас',
  'hero.stat1v': 'от 0 руб.', 'hero.stat1': 'диагностика при ремонте',
  'hero.stat2v': '1 день', 'hero.stat2': 'типовой ремонт',
  'hero.stat3v': '90 дней', 'hero.stat3': 'гарантия на работы',

  'services.kicker': '// услуги',
  'services.title': 'Что мы делаем и сколько это стоит',
  'services.sub': 'Цены указаны «от» — итоговая зависит от модели и состояния устройства. Точную сумму называем после диагностики, до начала работ.',
  'price.from': 'от', 'price.cur': 'руб.', 'price.per': '/мес.',

  'svc.win.t': 'Установка Windows 10/11 + драйверы',
  'svc.win.d': 'Чистая установка системы, все драйверы, базовый набор программ, настройка под вас.',
  'svc.diag.tag': 'крючок',
  'svc.diag.t': 'Диагностика',
  'svc.diag.d': 'Не включается, тормозит, шумит, перегревается — найдём причину. При последующем ремонте бесплатно.',
  'svc.diag.p': 'бесплатно', 'svc.diag.pnote': 'при ремонте',
  'svc.clean.t': 'Чистка от пыли + термопаста',
  'svc.clean.d': 'Полная разборка, чистка радиатора и вентилятора, замена термопасты. Минус 10–20 °C.',
  'svc.ssd.t': 'Установка SSD + перенос системы',
  'svc.ssd.d': 'Переносим Windows и все данные без переустановки. Ноутбук загружается за секунды.',
  'svc.ssd.note': '+ стоимость диска',
  'svc.wifi.t': 'Настройка Wi-Fi роутера',
  'svc.wifi.d': 'Подключение и настройка, надёжный пароль, гостевая сеть, проброс портов, усиление сигнала.',
  'svc.b2b.tag': 'для офиса',
  'svc.b2b.t': 'Абонентское обслуживание офиса',
  'svc.b2b.d': '1–5 компьютеров: удалённая поддержка и один выезд в месяц. Реакция в течение рабочего дня.',
  'svc.server.t': 'Настройка сервера / VPN',
  'svc.server.d': 'Файловый сервер, резервное копирование, VPN для безопасного удалённого доступа к офису.',
  'svc.repair.t': 'Ремонт телефонов и ТВ',
  'svc.repair.d': 'Смотрим по факту поломки. Берём в работу только то, в чём уверены — репутация дороже.',
  'svc.repair.p': 'договорная',
  'services.more': 'Нужно что-то другое? Позвоните — скажем честно, делаем мы это или подскажем, к кому обратиться.',

  'process.kicker': '// процесс', 'process.title': 'Как проходит работа',
  'process.sub': 'Никаких сюрпризов в счёте: цену согласуем до того, как возьмём инструмент.',
  'step1.t': 'Заявка', 'step1.d': 'Звонок, Telegram или Viber. Опишите проблему — сразу назовём ориентир по цене.',
  'step2.t': 'Диагностика', 'step2.d': 'Приезжаем или принимаем устройство. Находим причину, а не симптом.',
  'step3.t': 'Согласование', 'step3.d': 'Называем точную стоимость и срок. Работы начинаем только после вашего «да».',
  'step4.t': 'Работа', 'step4.d': 'Большинство задач закрываем в день обращения. Сложные — согласуем срок отдельно.',
  'step5.t': 'Проверка и гарантия', 'step5.d': 'Оплата после того, как вы проверили работу. Гарантия на выполненные работы — 90 календарных дней. Что покрывается и что нет — в разделе «Гарантия».',

  'why.kicker': '// почему мы', 'why.title': 'Почему нам можно отдать технику',
  'why.sub': 'Мы инженеры, а не продавцы. Наша задача — чтобы работало, а не чтобы вы купили лишнее.',
  'why1.t': 'Выезд по Гомелю', 'why1.d': 'Приедем на дом или в офис. Можно привезти устройство к нам — как удобнее.',
  'why2.t': 'Работаем в день обращения', 'why2.d': 'Пн–пт с 08:00 до 20:00. Типовые задачи делаем в тот же день.',
  'why3.t': 'Цена до начала работ', 'why3.d': 'Согласовали сумму — она не изменится. Никаких «нашлось ещё».',
  'why4.t': 'Данные остаются вашими', 'why4.d': 'Фото, документы и пароли не копируем и не просматриваем без необходимости.',
  'why5.t': 'Работаем с организациями', 'why5.d': 'Безналичный расчёт, договор, акты. Обслуживание офисов от 100 руб. в месяц.',
  'why6.t': 'Честно про «не сможем»', 'why6.d': 'Если ремонт нерентабелен или бессмыслен — скажем прямо, денег не возьмём.',

  'req.kicker': '// заявка', 'req.title': 'Соберите заявку за 10 секунд',
  'req.sub': 'Отметьте нужное — сайт составит текст. Отправьте его в мессенджер или просто позвоните.',
  'req.pick': 'Что нужно сделать:',
  'req.name': 'Ваше имя', 'req.namePh': 'Как к вам обращаться',
  'req.phone': 'Ваш телефон', 'req.phonePh': '+375 29 123-45-67',
  'req.comment': 'Комментарий (необязательно)', 'req.commentPh': 'Модель ноутбука, что именно не работает…',
  'req.total': 'Предварительно, от:', 'req.ready': 'Готовый текст заявки:',
  'req.copy': 'Скопировать текст', 'req.copied': 'Скопировано ✓',
  'req.send': 'Отправить заявку', 'req.sendNeedPhone': 'Укажите телефон',
  'req.viber': 'Отправить в Viber', 'req.call': 'Позвонить',
  'req.hint': 'Кнопки открывают мессенджер с уже подставленным номером. Если текст не подставился — нажмите «Скопировать» и вставьте в чат.',

  'req.tplHeader': 'ЗАЯВКА С САЙТА ASI AI CYBERSECURITY',
  'req.tplServices': 'Услуги:', 'req.tplComment': 'Комментарий:',
  'req.tplSum': 'Предварительно, от:', 'req.tplName': 'Имя:',
  'req.tplPhone': 'Телефон:',
  'req.tplNone': '— не выбрано —', 'req.tplRepair': 'договорная',

  'faq.kicker': '// вопросы', 'faq.title': 'Частые вопросы',
  'faq1.q': 'Сколько занимает установка Windows?', 'faq1.a': 'Обычно 1–2 часа вместе с драйверами и базовыми программами. Если нужно сохранить данные со старой системы — до полудня.',
  'faq2.q': 'Даёте ли гарантию?',
  'faq2.a': 'Да. На выполненные работы мы даём гарантию 90 календарных дней с даты приёмки работы.\n\n'
    + 'Если в течение этого срока дефект повторится и его причина — наша работа (неверная настройка, ошибка при установке или монтаже, некачественно выполненная замена), мы устраним его бесплатно и в приоритетном порядке.\n\n'
    + 'Гарантия не покрывает:\n'
    + '— повреждения и сбои из-за действий пользователя, а также попытки самостоятельного ремонта или ремонта в другом месте;\n'
    + '— внешние воздействия: падение, удары, попадание влаги, перегрев из-за условий эксплуатации, скачки и отключения питания, грозовые разряды;\n'
    + '— неисправности оборудования, которое мы не поставляли и не меняли;\n'
    + '— сторонние программы, обновления, вирусы и сбои, появившиеся после сдачи работы;\n'
    + '— расходные материалы и естественный износ (термопаста, кулеры, аккумуляторы);\n'
    + '— сохранность данных: перед любыми работами делайте резервную копию, сохранность файлов гарантией не покрывается.\n\n'
    + 'На заменённые нами комплектующие действует гарантия производителя или поставщика — это отдельная гарантия, она не совпадает с 90 днями на работы.\n\n'
    + 'Условия гарантии не ограничивают права потребителя, установленные законодательством Республики Беларусь.\n\n'
    + 'Как обратиться: телефон +375 (29) 225-91-71 или e-mail gennadijsaapin11@gmail.com. Диагностика по гарантийному обращению — бесплатно.',
  'faq3.q': 'Выезжаете на дом или в офис?', 'faq3.a': 'Да, по Гомелю. Выезд входит в стоимость работ; для абонентского обслуживания офисов — один выезд в месяц включён.',
  'faq4.q': 'Сохранятся ли данные при переносе на SSD?', 'faq4.a': 'Да. Переносим систему и файлы как есть, без переустановки. Перед началом делаем резервную копию важных данных.',
  'faq5.q': 'Работаете с организациями?', 'faq5.a': 'Да. Безналичный расчёт, договор и закрывающие документы. Абонентское обслуживание 1–5 ПК — от 100 руб. в месяц.',
  'faq6.q': 'Что, если починить не получится?', 'faq6.a': 'Диагностика при последующем ремонте бесплатна. Если ремонт невозможен или нерентабелен — скажем об этом прямо и денег за диагностику не возьмём.',

  'contact.kicker': '// контакты', 'contact.title': 'Свяжитесь с нами',
  'contact.sub': 'Отвечаем в рабочее время. Если не взяли трубку — перезвоним.',
  'contact.phone': 'Телефон', 'contact.hours.v': 'Пн–пт 08:00–20:00 · Сб, Вс — выходной',
  'contact.email': 'E-mail', 'contact.emailNote': 'Ответим в течение рабочего дня',
  'contact.address': 'Адрес', 'contact.addressV': 'Республика Беларусь, г. Гомель, ул. Чапаева, д. 12',
  'contact.addressNote': 'Приём устройств по договорённости',
  'contact.hours': 'Режим работы', 'contact.hoursV': 'Пн–пт: 08:00–20:00', 'contact.hoursV2': 'Сб, Вс: выходной',
  'contact.call': 'Позвонить',
  'contact.bot': 'Telegram-бот: заявка за минуту',
  'contact.botNote': 'В Telegram-боте — услуги, цены и заявка в 4 шага. Ответим в рабочее время.',
  'req.botHint': 'Удобнее в боте? Открыть Telegram-бота — там заявка оформляется в 4 шага и сразу попадает к нам.',
  'footer.bot': 'Telegram-бот',

  /* ── правовые документы ── */
  'legal.title': 'Правовая информация',
  'legal.privacy': 'Политика конфиденциальности и обработки персональных данных',
  'legal.consent': 'Согласие на обработку персональных данных',
  'legal.terms': 'Условия предоставления услуг (публичная оферта)',
  'legal.privacyShort': 'Политика конфиденциальности',
  'legal.consentShort': 'текст согласия',

  /* ── панель согласия ── */
  'pd.title': 'Согласие на обработку персональных данных',
  'pd.text1': 'Чтобы оставить заявку, нужно ваше согласие на обработку персональных данных: имя (если укажете), телефон, адрес выезда и описание проблемы.',
  'pd.text2': 'Данные нужны только для рассмотрения заявки и оказания услуг. Срок хранения — 3 года. Согласие можно отозвать в любое время.',
  'pd.agree': 'Даю согласие на обработку данных',
  'pd.decline': 'Не даю согласие',
  'pd.hint': 'Подробнее:',
  'pd.statusYes': 'Согласие получено',
  'pd.statusNo': 'Без согласия заявку оставить нельзя. Вы можете позвонить нам или написать в Telegram — тогда согласие вы дадите в переписке.',

  /* ── отметка о согласии в тексте заявки ── */
  'req.tplConsent': 'Согласие на обработку персональных данных дано:',

  /* ── cookies ── */
  'ck.title': 'Файлы cookie',
  'ck.text': 'Мы используем свои cookie: обязательные — чтобы сайт работал и помнил ваш выбор языка, и необязательные — чтобы понимать, какие страницы полезны. Сторонних сервисов и рекламных трекеров у нас нет.',
  'ck.all': 'Принять все',
  'ck.min': 'Только необходимые',
  'ck.more': 'Что именно собирается',
  'ck.open': 'Что о вас собрано',
  'ck.dTitle': 'Что о вас собрано',
  'ck.refuse': 'Запретить необязательные',
  'ck.wipe': 'Удалить все мои данные',
  'req.tplTech': 'Технические данные:',
  'req.tplConsentVer': 'редакция документов от',

  'footer.org': LEGAL_ORG, 'footer.unp': LEGAL_UNP,
  'footer.addr': 'Республика Беларусь, г. Гомель, ул. Чапаева, д. 12',
  'footer.hours': 'Пн–пт 08:00–20:00 · Сб, Вс — выходной',
  'footer.rights': 'ООО «ГЛД ИМПЕРИУМ КОРПОРЕЙШН». Все права защищены.',

  chips: [
    { id: 'win',    label: 'Windows + драйверы',      price: 40 },
    { id: 'diag',   label: 'Диагностика',             price: 0, free: true },
    { id: 'clean',  label: 'Чистка + термопаста',     price: 30 },
    { id: 'ssd',    label: 'SSD + перенос системы',   price: 30 },
    { id: 'wifi',   label: 'Настройка Wi-Fi',         price: 20 },
    { id: 'b2b',    label: 'Обслуживание офиса',      price: 100, per: true },
    { id: 'server', label: 'Сервер / VPN',            price: 150 },
    { id: 'repair', label: 'Телефон / ТВ',            price: null }
  ],

  term: [
    ['c-p', '$ asi --status'],
    ['c-ok', '[ok] ASI AI CYBERSECURITY — сервисный центр'],
    ['c-i', '[i] Гомель · ул. Чапаева, 12'],
    ['c-i', '[i] Пн–пт 08:00–20:00'],
    ['c-p', '$ asi --services'],
    ['c-ok', '[ok] Windows 10/11 + драйверы ..... от 40 руб.'],
    ['c-ok', '[ok] Диагностика ................. бесплатно*'],
    ['c-ok', '[ok] Чистка + термопаста ......... от 30 руб.'],
    ['c-ok', '[ok] SSD + перенос системы ....... от 30 руб.'],
    ['c-ok', '[ok] Wi-Fi роутер ................ от 20 руб.'],
    ['c-ok', '[ok] Офис (1–5 ПК) ............... от 100 руб./мес.'],
    ['c-ok', '[ok] Сервер / VPN ................ от 150 руб.'],
    ['c-w', '[warn] * бесплатно при последующем ремонте'],
    ['c-p', '$ asi --call +375292259171'],
    ['c-ok', '[ok] Соединение установлено. Ждём вашу заявку']
  ]
},

/* ─────────────────────────── БЕЛАРУСКАЯ ──────────────────────── */
be: {
  'meta.title': 'ASI AI CYBERSECURITY — камп\'ютарная дапамога ў Гомелі | ТАА «ГЛД ІМПЕРЫУМ КАРПАРЭЙШН»',
  'meta.desc': 'Усталяванне Windows, чыстка ноўтбукаў, усталяванне SSD, наладка Wi-Fi роўтараў, серверы і VPN, абаненцкае абслугоўванне офісаў. Гомель, вул. Чапаева, 12. Тэл. +375 (29) 225-91-71.',

  'a11y.skip': 'Перайсці да змесціва',
  'nav.services': 'Паслугі', 'nav.process': 'Як працуем', 'nav.why': 'Чаму мы',
  'nav.faq': 'Пытанні', 'nav.contacts': 'Кантакты', 'nav.cta': 'Пакінуць заяўку',

  'hero.badge': 'Гомель · выезд у дзень звароту',
  'hero.title1': 'Камп\'ютарная дапамога',
  'hero.title2': 'ASI AI CYBERSECURITY',
  'hero.sub': 'Windows, чыстка ноўтбукаў, SSD, Wi-Fi, серверы і VPN, абслугоўванне офісаў. Працуем на сваім абсталяванні, цану называем да пачатку работ.',
  'hero.btn1': 'Пакінуць заяўку', 'hero.btn2': 'Патэлефанаваць зараз',
  'hero.stat1v': 'ад 0 руб.', 'hero.stat1': 'дыягностыка пры рамонце',
  'hero.stat2v': '1 дзень', 'hero.stat2': 'тыповы рамонт',
  'hero.stat3v': '90 дзён', 'hero.stat3': 'гарантыя на работы',

  'services.kicker': '// паслугі',
  'services.title': 'Што мы робім і колькі гэта каштуе',
  'services.sub': 'Цэны пазначаны «ад» — выніковая залежыць ад мадэлі і стану прылады. Дакладную суму называем пасля дыягностыкі, да пачатку работ.',
  'price.from': 'ад', 'price.cur': 'руб.', 'price.per': '/мес.',

  'svc.win.t': 'Усталяванне Windows 10/11 + драйверы',
  'svc.win.d': 'Чыстае ўсталяванне сістэмы, усе драйверы, базавы набор праграм, наладка пад вас.',
  'svc.diag.tag': 'прыманка',
  'svc.diag.t': 'Дыягностыка',
  'svc.diag.d': 'Не ўключаецца, тармозіць, шуміць, пераграваецца — знойдзем прычыну. Пры наступным рамонце бясплатна.',
  'svc.diag.p': 'бясплатна', 'svc.diag.pnote': 'пры рамонце',
  'svc.clean.t': 'Чыстка ад пылу + тэрмапаста',
  'svc.clean.d': 'Поўная разборка, чыстка радыятара і вентылятара, замена тэрмапасты. Мінус 10–20 °C.',
  'svc.ssd.t': 'Усталяванне SSD + перанос сістэмы',
  'svc.ssd.d': 'Пераносім Windows і ўсе даныя без пераўсталёўкі. Ноўтбук загружаецца за секунды.',
  'svc.ssd.note': '+ кошт дыска',
  'svc.wifi.t': 'Наладка Wi-Fi роўтара',
  'svc.wifi.d': 'Падключэнне і наладка, надзейны пароль, гасцявая сетка, пробрас портаў, узмацненне сігналу.',
  'svc.b2b.tag': 'для офіса',
  'svc.b2b.t': 'Абаненцкае абслугоўванне офіса',
  'svc.b2b.d': '1–5 камп\'ютараў: аддаленая падтрымка і адзін выезд у месяц. Рэакцыя на працягу рабочага дня.',
  'svc.server.t': 'Наладка сервера / VPN',
  'svc.server.d': 'Файлавы сервер, рэзервовае капіраванне, VPN для бяспечнага аддаленага доступу да офіса.',
  'svc.repair.t': 'Рамонт тэлефонаў і ТБ',
  'svc.repair.d': 'Глядзім па факце паломкі. Бярэм у працу толькі тое, у чым упэўнены — рэпутацыя даражэй.',
  'svc.repair.p': 'дагаворная',
  'services.more': 'Патрэбна нешта іншае? Патэлефануйце — скажам сумленна, робім мы гэта ці падкажам, да каго звярнуцца.',

  'process.kicker': '// працэс', 'process.title': 'Як праходзіць праца',
  'process.sub': 'Ніякіх сюрпрызаў у рахунку: цану ўзгадняем да таго, як возьмем інструмент.',
  'step1.t': 'Заяўка', 'step1.d': 'Званок, Telegram або Viber. Апішыце праблему — адразу назавём арыенцір па цане.',
  'step2.t': 'Дыягностыка', 'step2.d': 'Прыязджаем або прымаем прыладу. Знаходзім прычыну, а не сімптом.',
  'step3.t': 'Узгадненне', 'step3.d': 'Называем дакладны кошт і тэрмін. Работы пачынаем толькі пасля вашага «так».',
  'step4.t': 'Праца', 'step4.d': 'Большасць задач закрываем у дзень звароту. Складаныя — узгадняем тэрмін асобна.',
  'step5.t': 'Праверка і гарантыя', 'step5.d': 'Аплата пасля таго, як вы праверылі работу. Гарантыя на выкананыя работы — 90 каляндарных дзён. Што пакрываецца і што не — у раздзеле «Гарантыя».',

  'why.kicker': '// чаму мы', 'why.title': 'Чаму нам можна аддаць тэхніку',
  'why.sub': 'Мы інжынеры, а не прадаўцы. Наша задача — каб працавала, а не каб вы купілі лішняе.',
  'why1.t': 'Выезд па Гомелі', 'why1.d': 'Прыедзем дадому або ў офіс. Можна прывезці прыладу да нас — як зручней.',
  'why2.t': 'Працуем у дзень звароту', 'why2.d': 'Пн–пт з 08:00 да 20:00. Тыповыя задачы робім у той жа дзень.',
  'why3.t': 'Цана да пачатку работ', 'why3.d': 'Узгаднілі суму — яна не зменіцца. Ніякіх «знайшлося яшчэ».',
  'why4.t': 'Даныя застаюцца вашымі', 'why4.d': 'Фота, дакументы і паролі не капіруем і не праглядаем без неабходнасці.',
  'why5.t': 'Працуем з арганізацыямі', 'why5.d': 'Безнаяўны разлік, дагавор, акты. Абслугоўванне офісаў ад 100 руб. у месяц.',
  'why6.t': 'Сумленна пра «не зможам»', 'why6.d': 'Калі рамонт нерэнтабельны або бессэнсоўны — скажам прама, грошай не возьмем.',

  'req.kicker': '// заяўка', 'req.title': 'Сабярыце заяўку за 10 секунд',
  'req.sub': 'Адзначце патрэбнае — сайт складзе тэкст. Адпраўце яго ў месенджар або проста патэлефануйце.',
  'req.pick': 'Што трэба зрабіць:',
  'req.name': 'Ваша імя', 'req.namePh': 'Як да вас звяртацца',
  'req.phone': 'Ваш тэлефон', 'req.phonePh': '+375 29 123-45-67',
  'req.comment': 'Каментар (неабавязкова)', 'req.commentPh': 'Мадэль ноўтбука, што менавіта не працуе…',
  'req.total': 'Папярэдне, ад:', 'req.ready': 'Гатовы тэкст заяўкі:',
  'req.copy': 'Скапіраваць тэкст', 'req.copied': 'Скапіравана ✓',
  'req.send': 'Адправіць заяўку', 'req.sendNeedPhone': 'Укажыце тэлефон',
  'req.viber': 'Адправіць у Viber', 'req.call': 'Патэлефанаваць',
  'req.hint': 'Кнопкі адкрываюць месенджар з ужо падстаўленым нумарам. Калі тэкст не падставіўся — націсніце «Скапіраваць» і ўстаўце ў чат.',

  'req.tplHeader': 'ЗАЯЎКА З САЙТА ASI AI CYBERSECURITY',
  'req.tplServices': 'Паслугі:', 'req.tplComment': 'Каментар:',
  'req.tplSum': 'Папярэдне, ад:', 'req.tplName': 'Імя:',
  'req.tplPhone': 'Тэлефон:',
  'req.tplNone': '— не выбрана —', 'req.tplRepair': 'дагаворная',

  'faq.kicker': '// пытанні', 'faq.title': 'Частыя пытанні',
  'faq1.q': 'Колькі займае ўсталяванне Windows?', 'faq1.a': 'Звычайна 1–2 гадзіны разам з драйверамі і базавымі праграмамі. Калі трэба захаваць даныя са старой сістэмы — да паўдня.',
  'faq2.q': 'Ці даяце гарантыю?',
  'faq2.a': 'Так. На выкананыя работы мы даём гарантыю 90 каляндарных дзён з даты прыёмкі работы.\n\n'
    + 'Калі на працягу гэтага тэрміну дэфект паўторыцца і яго прычына — наша работа (няправільная наладка, памылка пры ўсталёўцы або мантажы, няякасна выкананая замена), мы ліквідуем яго бясплатна і ў прыярытэтным парадку.\n\n'
    + 'Гарантыя не пакрывае:\n'
    + '— пашкоджанні і збоі з-за дзеянняў карыстальніка, а таксама спробы самастойнага рамонту або рамонту ў іншым месцы;\n'
    + '— вонкавыя ўздзеянні: падзенне, удары, трапленне вільгаці, перагрэў з-за ўмоў эксплуатацыі, скачкі і адключэнні сілкавання, грозавыя разрады;\n'
    + '— няспраўнасці абсталявання, якое мы не пастаўлялі і не мянялі;\n'
    + '— староннія праграмы, абнаўленні, вірусы і збоі, што з\'явіліся пасля здачы работы;\n'
    + '— расходныя матэрыялы і натуральны знос (тэрмапаста, кулеры, акумулятары);\n'
    + '— захаванне даных: перад любымі работамі рабіце рэзервовую копію, захаванне файлаў гарантыяй не пакрываецца.\n\n'
    + 'На замененыя намі камплектуючыя дзейнічае гарантыя вытворцы або пастаўшчыка — гэта асобная гарантыя, яна не супадае з 90 днямі на работы.\n\n'
    + 'Умовы гарантыі не абмяжоўваюць правы спажыўца, устаноўленыя заканадаўствам Рэспублікі Беларусь.\n\n'
    + 'Як звярнуцца: тэлефон +375 (29) 225-91-71 або e-mail gennadijsaapin11@gmail.com. Дыягностыка па гарантыйным звароце — бясплатна.',
  'faq3.q': 'Ці выязджаеце дадому або ў офіс?', 'faq3.a': 'Так, па Гомелі. Выезд уваходзіць у кошт работ; для абаненцкага абслугоўвання офісаў — адзін выезд у месяц уключаны.',
  'faq4.q': 'Ці захаваюцца даныя пры пераносе на SSD?', 'faq4.a': 'Так. Пераносім сістэму і файлы як ёсць, без пераўсталёўкі. Перад пачаткам робім рэзервовую копію важных даных.',
  'faq5.q': 'Ці працуеце з арганізацыямі?', 'faq5.a': 'Так. Безнаяўны разлік, дагавор і закрывальныя дакументы. Абаненцкае абслугоўванне 1–5 ПК — ад 100 руб. у месяц.',
  'faq6.q': 'Што, калі адрамантаваць не атрымаецца?', 'faq6.a': 'Дыягностыка пры наступным рамонце бясплатная. Калі рамонт немагчымы або нерэнтабельны — скажам пра гэта прама і грошай за дыягностыку не возьмем.',

  'contact.kicker': '// кантакты', 'contact.title': 'Звяжыцеся з намі',
  'contact.sub': 'Адказваем у рабочы час. Калі не ўзялі трубку — ператэлефануем.',
  'contact.phone': 'Тэлефон', 'contact.hours.v': 'Пн–пт 08:00–20:00 · Сб, Нд — выходны',
  'contact.email': 'E-mail', 'contact.emailNote': 'Адказваем на працягу рабочага дня',
  'contact.address': 'Адрас', 'contact.addressV': 'Рэспубліка Беларусь, г. Гомель, вул. Чапаева, д. 12',
  'contact.addressNote': 'Прыём прылад па дамоўленасці',
  'contact.hours': 'Рэжым працы', 'contact.hoursV': 'Пн–пт: 08:00–20:00', 'contact.hoursV2': 'Сб, Нд: выходны',
  'contact.call': 'Патэлефанаваць',
  'contact.bot': 'Telegram-бот: заяўка за хвіліну',
  'contact.botNote': 'У Telegram-боце — паслугі, цэны і заяўка ў 4 крокі. Адказваем у працоўны час.',
  'req.botHint': 'Зручней у боце? Адкрыць Telegram-бота — там заяўка афармляецца ў 4 крокі і адразу трапляе да нас.',
  'footer.bot': 'Telegram-бот',

  /* ── прававыя дакументы ── */
  'legal.title': 'Прававая інфармацыя',
  'legal.privacy': 'Палітыка канфідэнцыяльнасці і апрацоўкі персанальных даных',
  'legal.consent': 'Згода на апрацоўку персанальных даных',
  'legal.terms': 'Умовы прадастаўлення паслуг (публічная аферта)',
  'legal.privacyShort': 'Палітыка канфідэнцыяльнасці',
  'legal.consentShort': 'тэкст згоды',

  /* ── панэль згоды ── */
  'pd.title': 'Згода на апрацоўку персанальных даных',
  'pd.text1': 'Каб пакінуць заяўку, патрэбна ваша згода на апрацоўку персанальных даных: імя (калі ўкажаце), тэлефон, адрас выезду і апісанне праблемы.',
  'pd.text2': 'Даныя патрэбны толькі для разгляду заяўкі і аказання паслуг. Тэрмін захавання — 3 гады. Згоду можна адклікаць у любы час.',
  'pd.agree': 'Даю згоду на апрацоўку даных',
  'pd.decline': 'Не даю згоду',
  'pd.hint': 'Падрабязней:',
  'pd.statusYes': 'Згода атрымана',
  'pd.statusNo': 'Без згоды пакінуць заяўку нельга. Вы можаце патэлефанаваць нам або напісаць у Telegram — тады згоду вы дасце ў перапісцы.',

  /* ── адзнака пра згоду ў тэксце заяўкі ── */
  'req.tplConsent': 'Згода на апрацоўку персанальных даных дадзена:',

  /* ── cookies ── */
  'ck.title': 'Файлы cookie',
  'ck.text': 'Мы выкарыстоўваем свае cookie: абавязковыя — каб сайт працаваў і памятаў ваш выбар мовы, і неабавязковыя — каб разумець, якія старонкі карысныя. Старонніх сэрвісаў і рэкламных трэкераў у нас няма.',
  'ck.all': 'Прыняць усе',
  'ck.min': 'Толькі неабходныя',
  'ck.more': 'Што менавіта збіраецца',
  'ck.open': 'Што пра вас сабрана',
  'ck.dTitle': 'Што пра вас сабрана',
  'ck.refuse': 'Забараніць неабавязковыя',
  'ck.wipe': 'Выдаліць усе мае даныя',
  'req.tplTech': 'Тэхнічныя даныя:',
  'req.tplConsentVer': 'рэдакцыя дакументаў ад',

  'footer.org': LEGAL_ORG, 'footer.unp': LEGAL_UNP,
  'footer.addr': 'Рэспубліка Беларусь, г. Гомель, вул. Чапаева, д. 12',
  'footer.hours': 'Пн–пт 08:00–20:00 · Сб, Нд — выходны',
  'footer.rights': 'ТАА «ГЛД ІМПЕРЫУМ КАРПАРЭЙШН». Усе правы абаронены.',

  chips: [
    { id: 'win',    label: 'Windows + драйверы',      price: 40 },
    { id: 'diag',   label: 'Дыягностыка',             price: 0, free: true },
    { id: 'clean',  label: 'Чыстка + тэрмапаста',     price: 30 },
    { id: 'ssd',    label: 'SSD + перанос сістэмы',   price: 30 },
    { id: 'wifi',   label: 'Наладка Wi-Fi',           price: 20 },
    { id: 'b2b',    label: 'Абслугоўванне офіса',     price: 100, per: true },
    { id: 'server', label: 'Сервер / VPN',            price: 150 },
    { id: 'repair', label: 'Тэлефон / ТБ',            price: null }
  ],

  term: [
    ['c-p', '$ asi --status'],
    ['c-ok', '[ok] ASI AI CYBERSECURITY — сэрвісны цэнтр'],
    ['c-i', '[i] Гомель · вул. Чапаева, 12'],
    ['c-i', '[i] Пн–пт 08:00–20:00'],
    ['c-p', '$ asi --services'],
    ['c-ok', '[ok] Windows 10/11 + драйверы ..... ад 40 руб.'],
    ['c-ok', '[ok] Дыягностыка ................. бясплатна*'],
    ['c-ok', '[ok] Чыстка + тэрмапаста ......... ад 30 руб.'],
    ['c-ok', '[ok] SSD + перанос сістэмы ....... ад 30 руб.'],
    ['c-ok', '[ok] Wi-Fi роўтар ................ ад 20 руб.'],
    ['c-ok', '[ok] Офіс (1–5 ПК) ............... ад 100 руб./мес.'],
    ['c-ok', '[ok] Сервер / VPN ................ ад 150 руб.'],
    ['c-w', '[warn] * бясплатна пры наступным рамонце'],
    ['c-p', '$ asi --call +375292259171'],
    ['c-ok', '[ok] Злучэнне ўсталявана. Чакаем вашу заяўку']
  ]
},

/* ─────────────────────────── ENGLISH ─────────────────────────── */
en: {
  'meta.title': 'ASI AI CYBERSECURITY — computer help in Gomel | GLD IMPERIUM CORPORATION LLC',
  'meta.desc': 'Windows installation, laptop cleaning, SSD upgrades, Wi-Fi router setup, servers and VPN, monthly office support. Gomel, Chapaeva St. 12. Tel. +375 (29) 225-91-71.',

  'a11y.skip': 'Skip to content',
  'nav.services': 'Services', 'nav.process': 'How we work', 'nav.why': 'Why us',
  'nav.faq': 'FAQ', 'nav.contacts': 'Contacts', 'nav.cta': 'Request a quote',

  'hero.badge': 'Gomel · same-day visit',
  'hero.title1': 'Computer help',
  'hero.title2': 'ASI AI CYBERSECURITY',
  'hero.sub': 'Windows, laptop cleaning, SSD upgrades, Wi-Fi, servers and VPN, office support. We use our own tools and quote the price before any work starts.',
  'hero.btn1': 'Request a quote', 'hero.btn2': 'Call now',
  'hero.stat1v': 'from 0 BYN', 'hero.stat1': 'diagnostics with repair',
  'hero.stat2v': '1 day', 'hero.stat2': 'typical repair',
  'hero.stat3v': '90 days', 'hero.stat3': 'warranty on work',

  'services.kicker': '// services',
  'services.title': 'What we do and what it costs',
  'services.sub': 'Prices are shown as “from” — the final amount depends on the model and condition of the device. We quote the exact price after diagnostics, before any work begins.',
  'price.from': 'from', 'price.cur': 'BYN', 'price.per': '/mo',

  'svc.win.t': 'Windows 10/11 install + drivers',
  'svc.win.d': 'Clean system installation, all drivers, essential software, configured for you.',
  'svc.diag.tag': 'free first',
  'svc.diag.t': 'Diagnostics',
  'svc.diag.d': 'Won’t turn on, slow, noisy, overheating — we find the cause. Free if you proceed with the repair.',
  'svc.diag.p': 'free', 'svc.diag.pnote': 'with repair',
  'svc.clean.t': 'Dust cleaning + thermal paste',
  'svc.clean.d': 'Full teardown, heatsink and fan cleaning, thermal paste replacement. 10–20 °C cooler.',
  'svc.ssd.t': 'SSD install + system migration',
  'svc.ssd.d': 'We migrate Windows and all your data with no reinstall. The laptop boots in seconds.',
  'svc.ssd.note': '+ cost of the drive',
  'svc.wifi.t': 'Wi-Fi router setup',
  'svc.wifi.d': 'Installation and configuration, strong password, guest network, port forwarding, better coverage.',
  'svc.b2b.tag': 'for business',
  'svc.b2b.t': 'Monthly office support',
  'svc.b2b.d': '1–5 computers: remote support and one on-site visit per month. Response within the business day.',
  'svc.server.t': 'Server / VPN setup',
  'svc.server.d': 'File server, backups and a VPN for secure remote access to your office.',
  'svc.repair.t': 'Phone and TV repair',
  'svc.repair.d': 'Assessed case by case. We only take on what we are sure about — reputation matters more.',
  'svc.repair.p': 'on request',
  'services.more': 'Need something else? Call us — we will tell you honestly whether we handle it or who can help.',

  'process.kicker': '// process', 'process.title': 'How the work goes',
  'process.sub': 'No surprises on the invoice: we agree the price before we pick up a tool.',
  'step1.t': 'Request', 'step1.d': 'Call, Telegram or Viber. Describe the problem — we will give you a price estimate right away.',
  'step2.t': 'Diagnostics', 'step2.d': 'We come to you or take the device in. We find the cause, not the symptom.',
  'step3.t': 'Approval', 'step3.d': 'We give you the exact price and timeline. Work starts only after your go-ahead.',
  'step4.t': 'Work', 'step4.d': 'Most jobs are done the same day. Complex ones — we agree a timeline separately.',
  'step5.t': 'Check and warranty', 'step5.d': 'You pay once you have checked the work. Warranty on the work performed — 90 calendar days. What is and is not covered — see the Warranty section.',

  'why.kicker': '// why us', 'why.title': 'Why you can trust us with your hardware',
  'why.sub': 'We are engineers, not salespeople. Our job is to make it work, not to sell you extras.',
  'why1.t': 'On-site across Gomel', 'why1.d': 'We come to your home or office. Or you can drop the device off with us — whichever suits you.',
  'why2.t': 'Same-day service', 'why2.d': 'Mon–Fri, 08:00 to 20:00. Typical jobs are done the same day.',
  'why3.t': 'Price before we start', 'why3.d': 'Once agreed, the price does not change. No “we found something else”.',
  'why4.t': 'Your data stays yours', 'why4.d': 'We do not copy or browse your photos, documents or passwords unless the job requires it.',
  'why5.t': 'We work with businesses', 'why5.d': 'Bank transfer, contract, invoices. Office support from 100 BYN per month.',
  'why6.t': 'Honest about “we can’t”', 'why6.d': 'If a repair is not viable or makes no sense, we say so and charge nothing.',

  'req.kicker': '// request', 'req.title': 'Build your request in 10 seconds',
  'req.sub': 'Tick what you need — the site writes the message. Send it to a messenger or just call.',
  'req.pick': 'What needs doing:',
  'req.name': 'Your name', 'req.namePh': 'What should we call you',
  'req.phone': 'Your phone', 'req.phonePh': '+375 29 123-45-67',
  'req.comment': 'Comment (optional)', 'req.commentPh': 'Laptop model, what exactly is wrong…',
  'req.total': 'Estimate, from:', 'req.ready': 'Ready-to-send message:',
  'req.copy': 'Copy text', 'req.copied': 'Copied ✓',
  'req.send': 'Send request', 'req.sendNeedPhone': 'Enter your phone',
  'req.viber': 'Send to Viber', 'req.call': 'Call',
  'req.hint': 'The buttons open a messenger with the number filled in. If the text is not pre-filled, press “Copy” and paste it into the chat.',

  'req.tplHeader': 'REQUEST FROM THE ASI AI CYBERSECURITY WEBSITE',
  'req.tplServices': 'Services:', 'req.tplComment': 'Comment:',
  'req.tplSum': 'Estimate, from:', 'req.tplName': 'Name:',
  'req.tplPhone': 'Phone:',
  'req.tplNone': '— nothing selected —', 'req.tplRepair': 'on request',

  'faq.kicker': '// faq', 'faq.title': 'Frequently asked questions',
  'faq1.q': 'How long does a Windows installation take?', 'faq1.a': 'Usually 1–2 hours including drivers and essential software. If data from the old system must be preserved — up to half a day.',
  'faq2.q': 'Do you provide a warranty?',
  'faq2.a': 'Yes. We provide a 90-calendar-day warranty on the work performed, counted from the date of acceptance.\n\n'
    + 'If a defect recurs within this period and its cause is our work (incorrect configuration, an installation or assembly error, poor-quality replacement), we will fix it free of charge and on a priority basis.\n\n'
    + 'The warranty does not cover:\n'
    + '— damage or failures caused by user actions, or attempts to repair the device yourself or elsewhere;\n'
    + '— external impacts: drops, knocks, moisture, overheating due to operating conditions, power surges or outages, lightning;\n'
    + '— faults in hardware that we did not supply and did not replace;\n'
    + '— third-party software, updates, viruses and failures that appeared after the work was handed over;\n'
    + '— consumables and normal wear (thermal paste, coolers, batteries);\n'
    + '— data safety: back up your files before any work; file safety is not covered by the warranty.\n\n'
    + 'Replaced components are covered by the manufacturer or supplier warranty — a separate warranty that does not coincide with the 90 days on work.\n\n'
    + 'These warranty terms do not limit consumer rights established by the legislation of the Republic of Belarus.\n\n'
    + 'To make a claim: +375 (29) 225-91-71 or gennadijsaapin11@gmail.com. Diagnostics for a warranty claim are free of charge.',
  'faq3.q': 'Do you come to homes and offices?', 'faq3.a': 'Yes, across Gomel. The visit is included in the price; monthly office support includes one visit per month.',
  'faq4.q': 'Will my data survive an SSD migration?', 'faq4.a': 'Yes. We migrate the system and files as they are, with no reinstall. We back up important data before we start.',
  'faq5.q': 'Do you work with companies?', 'faq5.a': 'Yes. Bank transfer, contract and closing documents. Monthly support for 1–5 PCs — from 100 BYN per month.',
  'faq6.q': 'What if it cannot be fixed?', 'faq6.a': 'Diagnostics are free if you proceed with the repair. If a repair is impossible or not worthwhile, we say so plainly and charge nothing for the diagnostics.',

  'contact.kicker': '// contacts', 'contact.title': 'Get in touch',
  'contact.sub': 'We answer during business hours. If we miss your call, we will call back.',
  'contact.phone': 'Phone', 'contact.hours.v': 'Mon–Fri 08:00–20:00 · Sat, Sun — closed',
  'contact.email': 'E-mail', 'contact.emailNote': 'We reply within one business day',
  'contact.address': 'Address', 'contact.addressV': 'Republic of Belarus, Gomel, Chapaeva St. 12',
  'contact.addressNote': 'Device drop-off by arrangement',
  'contact.hours': 'Business hours', 'contact.hoursV': 'Mon–Fri: 08:00–20:00', 'contact.hoursV2': 'Sat, Sun: closed',
  'contact.call': 'Call',
  'contact.bot': 'Telegram bot: request in a minute',
  'contact.botNote': 'In the Telegram bot: services, prices and a 4-step request form. We reply during working hours.',
  'req.botHint': 'Prefer the bot? Open the Telegram bot — the request takes 4 steps and reaches us right away.',
  'footer.bot': 'Telegram bot',

  /* ── legal documents ── */
  'legal.title': 'Legal information',
  'legal.privacy': 'Privacy and Personal Data Processing Policy',
  'legal.consent': 'Consent to Personal Data Processing',
  'legal.terms': 'Terms of Service (public offer)',
  'legal.privacyShort': 'Privacy Policy',
  'legal.consentShort': 'consent text',

  /* ── consent panel ── */
  'pd.title': 'Consent to Personal Data Processing',
  'pd.text1': 'To submit a request, we need your consent to process personal data: your name (if provided), phone number, service address and a description of the problem.',
  'pd.text2': 'The data is used only to review your request and provide the service. It is stored for 3 years. You may withdraw consent at any time.',
  'pd.agree': 'I consent to data processing',
  'pd.decline': 'I do not consent',
  'pd.hint': 'Details:',
  'pd.statusYes': 'Consent received',
  'pd.statusNo': 'A request cannot be submitted without consent. You can call us or write on Telegram — consent will be given in the chat.',

  /* ── consent mark inside the request text ── */
  'req.tplConsent': 'Consent to personal data processing given:',

  /* ── cookies ── */
  'ck.title': 'Cookies',
  'ck.text': 'We use our own cookies: essential ones so the site works and remembers your language, and optional ones to understand which pages are useful. We have no third-party services or ad trackers.',
  'ck.all': 'Accept all',
  'ck.min': 'Essential only',
  'ck.more': 'What exactly is collected',
  'ck.open': 'What we collected about you',
  'ck.dTitle': 'What we collected about you',
  'ck.refuse': 'Block optional cookies',
  'ck.wipe': 'Delete all my data',
  'req.tplTech': 'Technical data:',
  'req.tplConsentVer': 'document revision of',
  'footer.org': LEGAL_ORG, 'footer.unp': LEGAL_UNP,
  'footer.addr': 'Republic of Belarus, Gomel, Chapaeva St. 12',
  'footer.hours': 'Mon–Fri 08:00–20:00 · Sat, Sun — closed',
  'footer.rights': 'GLD IMPERIUM CORPORATION LLC. All rights reserved.',

  chips: [
    { id: 'win',    label: 'Windows + drivers',     price: 40 },
    { id: 'diag',   label: 'Diagnostics',           price: 0, free: true },
    { id: 'clean',  label: 'Cleaning + paste',      price: 30 },
    { id: 'ssd',    label: 'SSD + migration',       price: 30 },
    { id: 'wifi',   label: 'Wi-Fi setup',           price: 20 },
    { id: 'b2b',    label: 'Office support',        price: 100, per: true },
    { id: 'server', label: 'Server / VPN',          price: 150 },
    { id: 'repair', label: 'Phone / TV',            price: null }
  ],

  term: [
    ['c-p', '$ asi --status'],
    ['c-ok', '[ok] ASI AI CYBERSECURITY — service centre'],
    ['c-i', '[i] Gomel · Chapaeva St. 12'],
    ['c-i', '[i] Mon–Fri 08:00–20:00'],
    ['c-p', '$ asi --services'],
    ['c-ok', '[ok] Windows 10/11 + drivers ..... from 40 BYN'],
    ['c-ok', '[ok] Diagnostics ................. free*'],
    ['c-ok', '[ok] Cleaning + thermal paste ... from 30 BYN'],
    ['c-ok', '[ok] SSD + system migration ..... from 30 BYN'],
    ['c-ok', '[ok] Wi-Fi router ............... from 20 BYN'],
    ['c-ok', '[ok] Office (1–5 PCs) ........... from 100 BYN/mo'],
    ['c-ok', '[ok] Server / VPN ............... from 150 BYN'],
    ['c-w', '[warn] * free with a follow-up repair'],
    ['c-p', '$ asi --call +375292259171'],
    ['c-ok', '[ok] Connection established. Waiting for your request']
  ]
}

};

/* доступ к строке с откатом на русский */
function t(key) {
  const lang = (window.ASI_LANG && I18N[window.ASI_LANG]) ? window.ASI_LANG : 'ru';
  const v = I18N[lang][key];
  if (v !== undefined) return v;
  return I18N.ru[key] !== undefined ? I18N.ru[key] : key;
}
