#!/usr/bin/env bash
# ═══════════════════════════════════════════════════════════════
# ASI AI CYBERSECURITY — локальный запуск сайта
# Поднимает веб-сервер на свободном порту и открывает браузер.
# При закрытии окна терминала сервер останавливается сам.
# ═══════════════════════════════════════════════════════════════

set -u

SITE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SITE_DIR" || exit 1

if [[ ! -f index.html ]]; then
  echo "ОШИБКА: не найден index.html в $SITE_DIR" >&2
  read -rp "Нажмите Enter для выхода…" _
  exit 1
fi

# ── ищем свободный порт, начиная с 8137 ──
PORT=""
for p in $(seq 8137 8199); do
  if ! (exec 3<>"/dev/tcp/127.0.0.1/$p") 2>/dev/null; then
    PORT="$p"
    break
  fi
  exec 3<&- 2>/dev/null || true
done

if [[ -z "$PORT" ]]; then
  echo "ОШИБКА: не удалось найти свободный порт (8137–8199)" >&2
  read -rp "Нажмите Enter для выхода…" _
  exit 1
fi

URL="http://127.0.0.1:${PORT}/"

echo "═══════════════════════════════════════════════════"
echo "  ASI AI CYBERSECURITY — сайт услуг"
echo "  ООО «ГЛД ИМПЕРИУМ КОРПОРЕЙШН» · УНП 491732156"
echo "═══════════════════════════════════════════════════"
echo "  Адрес:  $URL"
echo "  Папка:  $SITE_DIR"
echo
echo "  Закройте это окно, чтобы остановить сервер."
echo "═══════════════════════════════════════════════════"
echo

# ── гасим сервер при выходе ──
cleanup() {
  if [[ -n "${SRV_PID:-}" ]] && kill -0 "$SRV_PID" 2>/dev/null; then
    kill "$SRV_PID" 2>/dev/null
    wait "$SRV_PID" 2>/dev/null
  fi
}
trap cleanup EXIT INT TERM

# ── запускаем сервер ──
python3 -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1 &
SRV_PID=$!

# ── ждём готовности (до 5 с) ──
for _ in $(seq 1 50); do
  if curl -sS -o /dev/null --max-time 1 "$URL" 2>/dev/null; then break; fi
  if ! kill -0 "$SRV_PID" 2>/dev/null; then
    echo "ОШИБКА: сервер не запустился." >&2
    read -rp "Нажмите Enter для выхода…" _
    exit 1
  fi
  sleep 0.1
done

# ── открываем браузер ──
xdg-open "$URL" >/dev/null 2>&1 &

# ── держим окно, пока пользователь не закроет ──
wait "$SRV_PID"
