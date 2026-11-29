#!/usr/bin/env bash
# ═══════════════════════════════════════════════════════════════
# Публикация сайта ASI AI CYBERSECURITY на GitHub Pages
#
# Использование:
#   ./опубликовать-на-github.sh <логин-github> <токен>
#
# Токен нужен с правом «repo» (или «public_repo» для публичного репо).
# Скрипт создаёт репозиторий, заливает сайт и включает GitHub Pages.
# ═══════════════════════════════════════════════════════════════

set -euo pipefail

SITE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_NAME="${REPO_NAME:-asi-site}"

GH_USER="${1:-}"
GH_TOKEN="${2:-}"

if [[ -z "$GH_USER" || -z "$GH_TOKEN" ]]; then
  cat >&2 <<'USAGE'
Использование:
  ./опубликовать-на-github.sh <логин-github> <токен>

Например:
  ./опубликовать-на-github.sh sayapin ghp_xxxxxxxxxxxxxxxx

Где взять токен:
  github.com → Settings → Developer settings → Personal access tokens
  → Tokens (classic) → Generate new token → отметить «repo» → скопировать.
USAGE
  exit 1
fi

API="https://api.github.com"
AUTH=(-H "Authorization: Bearer ${GH_TOKEN}" -H "Accept: application/vnd.github+json")

say() { printf '\n\033[1;32m▸ %s\033[0m\n' "$*"; }
err() { printf '\n\033[1;31m✗ %s\033[0m\n' "$*" >&2; }

# ── 1. проверяем токен ──
say "Проверяю токен…"
ME="$(curl -sS "${AUTH[@]}" "$API/user" | python3 -c 'import sys,json; d=json.load(sys.stdin); print(d.get("login") or "")')"
if [[ -z "$ME" ]]; then
  err "Токен не принят. Проверьте, что он скопирован целиком и не истёк."
  exit 1
fi
echo "  вошли как: $ME"
[[ "$ME" != "$GH_USER" ]] && echo "  (внимание: логин в токене — $ME, а не $GH_USER)"

# ── 2. создаём репозиторий ──
say "Создаю репозиторий $ME/$REPO_NAME…"
CODE="$(curl -sS -o /tmp/gh_repo.json -w '%{http_code}' "${AUTH[@]}" -X POST "$API/user/repos" \
  -d "{\"name\":\"$REPO_NAME\",\"description\":\"Сайт услуг ASI AI CYBERSECURITY — ООО «ГЛД ИМПЕРИУМ КОРПОРЕЙШН»\",\"homepage\":\"https://$ME.github.io/$REPO_NAME/\",\"private\":false,\"has_issues\":false,\"has_wiki\":false}")"
if [[ "$CODE" == "201" ]]; then
  echo "  репозиторий создан"
elif [[ "$CODE" == "422" ]]; then
  echo "  репозиторий уже существует — обновляю его"
else
  err "Не удалось создать репозиторий (HTTP $CODE):"
  cat /tmp/gh_repo.json >&2; exit 1
fi

# ── 3. собираем чистую папку (без README с локальными путями) ──
say "Собираю файлы сайта…"

# ── обязательные правовые страницы: без них публиковать нельзя ──
LEGAL=(politika-konfidencialnosti.html soglasie-na-obrabotku-pd.html usloviya-okazaniya-uslug.html)
MISSING=0
for f in "${LEGAL[@]}"; do
  if [[ ! -s "$SITE_DIR/$f" ]]; then
    err "Не найден обязательный правовой документ: $f"
    MISSING=1
  fi
done
if [[ "$MISSING" == "1" ]]; then
  err "Соберите страницы: python3 собрать-правовые-страницы.py"
  exit 1
fi

BUILD="$(mktemp -d)"
trap 'rm -rf "$BUILD"' EXIT

cd "$SITE_DIR"
# копируем только то, что должно быть на сайте; бэкапы и черновики — НЕ публикуем
# правовые страницы обязательны: на них ведут ссылки в подвале сайта
for item in index.html 404.html .nojekyll robots.txt assets \
            politika-konfidencialnosti.html soglasie-na-obrabotku-pd.html \
            usloviya-okazaniya-uslug.html; do
  [[ -e "$item" ]] || { echo "  ! нет файла: $item" >&2; continue; }
  cp -r "$item" "$BUILD/"
done

# страховка: вычищаем из сборки всё, что не должно попасть в интернет
find "$BUILD" -type f \( -name '*.bak' -o -name '*.old' -o -name '*~' \
  -o -name '*.tmp' -o -name '*.orig' -o -name '*.log' \) -delete 2>/dev/null || true
find "$BUILD" -type d -name '.git' -prune -exec rm -rf {} + 2>/dev/null || true

# иконки и скриншоты нужны, README и служебные скрипты — нет
mkdir -p "$BUILD/скриншоты"
[[ -d скриншоты ]] && cp скриншоты/*.png "$BUILD/скриншоты/" 2>/dev/null || true

cd "$BUILD"
git init -q
git config user.name "$ME"
git config user.email "$ME@users.noreply.github.com"
git add -A
git -c commit.gpgsign=false commit -qm "Сайт ASI AI CYBERSECURITY"

# ── 4. заливаем ──
say "Заливаю на GitHub…"
git branch -M main
git remote add origin "https://${GH_USER}:${GH_TOKEN}@github.com/${ME}/${REPO_NAME}.git"
git push -q -u origin main --force

# ── 5. включаем Pages ──
say "Включаю GitHub Pages…"
# POST создаёт настройку; если она уже есть, придёт 409 — тогда обновляем через PUT
PC="$(curl -sS -o /tmp/gh_pages.json -w '%{http_code}' "${AUTH[@]}" -X POST \
  "$API/repos/$ME/$REPO_NAME/pages" \
  -d '{"source":{"branch":"main","path":"/"}}')"
if [[ "$PC" == "201" || "$PC" == "200" ]]; then
  echo "  Pages включены"
elif [[ "$PC" == "409" ]]; then
  curl -sS "${AUTH[@]}" -X PUT "$API/repos/$ME/$REPO_NAME/pages" \
    -d '{"source":{"branch":"main","path":"/"}}' >/dev/null 2>&1 || true
  echo "  Pages уже были включены — настройки обновлены"
else
  echo "  Автоматически включить не удалось (HTTP $PC)."
  echo "  Включите вручную: Settings → Pages → Source: main / (root)"
fi

URL="https://${ME}.github.io/${REPO_NAME}/"
cat <<EOF

═══════════════════════════════════════════════════
  ГОТОВО
═══════════════════════════════════════════════════
  Сайт:  $URL
  Репо:  https://github.com/$ME/$REPO_NAME

  Первая публикация занимает 1–3 минуты.
  Если откроется 404 — подождите и обновите страницу.

  Проверка готовности:
    curl -sS -o /dev/null -w '%{http_code}\n' "$URL"
═══════════════════════════════════════════════════
EOF

# ── 6. ждём, пока сайт оживёт ──
say "Жду публикации (до 5 минут)…"
for i in $(seq 1 60); do
  C="$(curl -sS -o /dev/null -w '%{http_code}' --max-time 8 "$URL" 2>/dev/null || echo 000)"
  if [[ "$C" == "200" ]]; then
    echo "  ✓ сайт доступен: $URL"
    exit 0
  fi
  sleep 5
done

echo "  Пока не отвечает (это нормально для первой публикации)."
echo "  Откройте вручную через пару минут: $URL"
