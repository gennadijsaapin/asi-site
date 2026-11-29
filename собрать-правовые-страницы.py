#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Сборка правовых страниц сайта из документов агента ЗАКОН.

Источник текста — ОДИН: SHTAB/out/ЗАКОН/приложения/генератор/build.py
Тот же файл, из которого собраны .docx и .pdf. Значит текст на сайте
и текст в подписанном документе не могут разойтись.

Что делает:
  build.py (блоки)  →  HTML в стиле сайта  →  asi-site/*.html

Запуск:  python3 собрать-правовые-страницы.py
"""
import os
import sys
import html
import importlib.util
from datetime import date

HERE = os.path.dirname(os.path.abspath(__file__))
WS = os.path.dirname(HERE)                      # рабочая папка проекта
BUILD_PY = os.path.join(
    WS, "SHTAB", "out", "ЗАКОН", "приложения", "генератор", "build.py")

# какие документы становятся страницами сайта
# (функция в build.py, имя файла, заголовок вкладки, описание)
PAGES = [
    ("doc_politika", "politika-konfidencialnosti.html",
     "Политика конфиденциальности и обработки персональных данных",
     "Политика ООО «ГЛД ИМПЕРИУМ КОРПОРЕЙШН» в отношении обработки "
     "персональных данных: какие данные собираем, зачем, сколько храним, "
     "права субъекта."),
    ("doc_soglasie", "soglasie-na-obrabotku-pd.html",
     "Согласие на обработку персональных данных",
     "Текст согласия на обработку и хранение персональных данных, "
     "которое даёт клиент при оформлении заявки."),
    ("doc_oferta", "usloviya-okazaniya-uslug.html",
     "Условия предоставления услуг (публичная оферта)",
     "Публичная оферта на оказание компьютерной помощи: предмет, цены, "
     "порядок оплаты, гарантия 90 дней, ответственность сторон."),
]

DATE_RU = date.today().strftime("%d.%m.%Y")


def esc(s):
    return html.escape(str(s), quote=False)


# ────────────────────────────────────────────────────────────
# БЛОКИ → HTML
# ────────────────────────────────────────────────────────────

def render_blocks(blocks):
    """Превращает список блоков build.py в HTML."""
    out = []
    open_ul = False

    def close_ul():
        nonlocal open_ul
        if open_ul:
            out.append("</ul>")
            open_ul = False

    for kind, data in blocks:
        if kind == "pagebreak":
            continue                      # на сайте страницы не режем
        if kind == "internal":
            continue                      # внутренние пометки Штаба — не публикуем
        if kind != "li":
            close_ul()

        if kind == "h1":
            out.append('<h1 class="doc-h1">%s</h1>' % esc(data))
        elif kind == "h2":
            out.append('<h2 class="doc-h2">%s</h2>' % esc(data))
        elif kind == "h3":
            out.append('<h3 class="doc-h3">%s</h3>' % esc(data))
        elif kind == "p":
            out.append('<p class="doc-p">%s</p>' % esc(data))
        elif kind == "note":
            out.append('<div class="doc-note">%s</div>' % esc(data))
        elif kind == "sig":
            out.append('<p class="doc-sig">%s</p>' % esc(data))
        elif kind == "li":
            text, lvl = data if isinstance(data, tuple) else (data, 1)
            if not open_ul:
                out.append('<ul class="doc-ul%s">' % (" doc-ul-2" if lvl > 1 else ""))
                open_ul = True
            out.append("<li>%s</li>" % esc(text))
        elif kind == "table":
            rows = data["rows"]
            header = data.get("header", True)
            t = ['<div class="doc-tbl-wrap"><table class="doc-tbl">']
            for i, row in enumerate(rows):
                tag = "th" if (header and i == 0) else "td"
                if tag == "th":
                    t.append("<thead><tr>")
                elif header and i == 1:
                    t.append("</thead><tbody><tr>")
                else:
                    t.append("<tr>")
                for cell in row:
                    t.append("<%s>%s</%s>" % (tag, esc(cell), tag))
                t.append("</tr>")
            t.append("</tbody></table></div>" if header else "</table></div>")
            out.append("".join(t))

    close_ul()
    return "\n".join(out)


# ────────────────────────────────────────────────────────────
# ОБОЛОЧКА СТРАНИЦЫ
# ────────────────────────────────────────────────────────────

SHELL = """<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#050810">
<title>{title} — ASI AI CYBERSECURITY</title>
<meta name="description" content="{desc}">
<meta name="robots" content="index, follow">
<link rel="canonical" href="./{fname}">
<link rel="icon" type="image/svg+xml" href="assets/img/icon.svg">
<link rel="icon" type="image/png" sizes="32x32" href="assets/img/favicon-32.png">
<link rel="apple-touch-icon" href="assets/img/icon.png">
<link rel="stylesheet" href="assets/css/style.css">
<link rel="stylesheet" href="assets/css/legal.css">
</head>
<body>

<div class="bg-grid" aria-hidden="true"></div>
<div class="bg-glow" aria-hidden="true"></div>
<div class="scanlines" aria-hidden="true"></div>

<a class="skip-link" href="#main">Перейти к содержимому</a>

<header class="hdr" id="hdr">
  <div class="wrap hdr-in">
    <a class="logo" href="index.html" aria-label="ASI AI CYBERSECURITY">
      <span class="logo-mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" width="30" height="30">
          <path d="M16 2 L28 7 v10 c0 7-5.2 11.6-12 13.9C9.2 28.6 4 24 4 17V7z"
                fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
          <path d="M11 16.5 l3.4 3.4 L21.5 12" fill="none" stroke="currentColor"
                stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
      <span class="logo-txt">
        <b>ASI AI</b>
        <i>CYBERSECURITY</i>
      </span>
    </a>
    <div class="hdr-right">
      <a class="hdr-tel" href="tel:+375292259171">
        <span class="hdr-tel-ico" aria-hidden="true">☎</span>
        <span class="hdr-tel-num">+375 (29) 225-91-71</span>
      </a>
    </div>
  </div>
</header>

<main id="main">
  <section class="sec doc-sec">
    <div class="wrap wrap-narrow">
      <p class="doc-back"><a href="index.html">← На главную</a></p>
      <article class="doc">
{body}
      </article>
      <p class="doc-foot">
        Документ действует с {date}. Актуальная версия всегда на этой странице.
      </p>
    </div>
  </section>
</main>

<footer class="ftr">
  <div class="wrap ftr-in">
    <div class="ftr-col">
      <p class="ftr-logo"><b>ASI AI</b> <i>CYBERSECURITY</i></p>
      <p class="ftr-org">ООО «ГЛД ИМПЕРИУМ КОРПОРЕЙШН»</p>
      <p class="ftr-unp">УНП 491732156</p>
    </div>
    <div class="ftr-col">
      <p>Республика Беларусь, г. Гомель, ул. Чапаева, д. 12</p>
      <p><a href="tel:+375292259171">+375 (29) 225-91-71</a></p>
      <p><a href="mailto:gennadijsaapin11@gmail.com">gennadijsaapin11@gmail.com</a></p>
    </div>
    <div class="ftr-col">
      <p class="ftr-links">
        <a href="politika-konfidencialnosti.html">Политика конфиденциальности</a> ·
        <a href="soglasie-na-obrabotku-pd.html">Согласие на обработку ПД</a> ·
        <a href="usloviya-okazaniya-uslug.html">Условия услуг</a>
      </p>
    </div>
  </div>
  <div class="wrap ftr-bottom">
    <p>© <span id="year">2026</span> ООО «ГЛД ИМПЕРИУМ КОРПОРЕЙШН». Все права защищены.</p>
  </div>
</footer>

<a class="fab" href="tel:+375292259171" aria-label="Позвонить">
  <span aria-hidden="true">☎</span>
</a>

</body>
</html>
"""


def main():
    if not os.path.exists(BUILD_PY):
        print("НЕ НАЙДЕН источник текстов: %s" % BUILD_PY)
        sys.exit(1)

    spec = importlib.util.spec_from_file_location("zakon_build", BUILD_PY)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)

    print("источник: %s" % BUILD_PY)
    print()

    for fn_name, fname, title, desc in PAGES:
        if not hasattr(mod, fn_name):
            print("  ✗ в build.py нет функции %s" % fn_name)
            continue
        blocks = getattr(mod, fn_name)()
        body = render_blocks(blocks)
        page = SHELL.format(title=esc(title), desc=esc(desc),
                            fname=fname, body=body, date=DATE_RU)
        path = os.path.join(HERE, fname)
        with open(path, "w", encoding="utf-8") as f:
            f.write(page)
        print("  ✓ %-38s %6d байт  (%d блоков)"
              % (fname, len(page.encode("utf-8")), len(blocks)))

    print()
    print("готово. страницы лежат в %s" % HERE)


if __name__ == "__main__":
    main()
