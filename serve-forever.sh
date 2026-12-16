#!/bin/sh
# Keeps the storefront and a public tunnel alive on this server.
# If a tunnel drops or changes address, LIVE_URL.txt in the GitHub repo is
# updated so the permanent entry page always points at the live site.

APP=/root/.buddy/work/chats/hi-cc8f75/orezy-accessories
SERVER_PID=/tmp/opencode/orezy-server.pid
TUNNEL_PID=/tmp/opencode/orezy-tunnel.pid
TUNNEL_LOG=/tmp/opencode/orezy-tunnel.log
URL_FILE=$APP/LIVE_URL.txt

cd "$APP" || exit 1

update_github_url() {
  python3 - "$1" <<'PY'
import base64, subprocess, sys
url = sys.argv[1].strip()
repo = "bigopeforce-bit/orezy-accessories"
path = "LIVE_URL.txt"
get = subprocess.run(["gh", "api", f"repos/{repo}/contents/{path}", "-q", ".sha"],
                     capture_output=True, text=True)
sha = get.stdout.strip() if get.returncode == 0 else ""
content = base64.b64encode((url + "\n").encode()).decode()
args = ["gh", "api", "-X", "PUT", f"repos/{repo}/contents/{path}",
        "-f", "message=Auto-update live URL", "-f", "content=" + content]
if sha:
    args += ["-f", "sha=" + sha]
subprocess.run(args, capture_output=True, text=True)
PY
}

find_url() {
  clean=$(sed -r 's/\x1B\[[0-9;?]*[a-zA-Z]//g' "$TUNNEL_LOG" 2>/dev/null | tr -d '\r')
  case "$1" in
    serveo) printf '%s\n' "$clean" | grep -oE 'https://[^ ]+serveousercontent\.com' | head -n 1 ;;
    lhr)    printf '%s\n' "$clean" | grep -oE 'https://[a-z0-9]+\.app\.lhr\.life' | head -n 1 ;;
    pinggy) printf '%s\n' "$clean" | grep -oE 'https://[a-z0-9-]+\.free\.pinggy\.net' | head -n 1 ;;
  esac
}

url_ok() {
  body=$(curl -sL --max-time 25 "$1" 2>/dev/null)
  printf '%s\n' "$body" | grep -q 'Discover Your Signature Style'
}

while true; do
  # 1. Keep the app running.
  if ! curl -sf --max-time 6 http://127.0.0.1:3010/api/health >/dev/null 2>&1; then
    if [ -f "$SERVER_PID" ]; then kill -9 "$(cat "$SERVER_PID")" 2>/dev/null; fi
    nohup env PORT=3010 node node_modules/next/dist/bin/next start --hostname 0.0.0.0 -p 3010 \
      >> /tmp/opencode/orezy-server.log 2>&1 < /dev/null &
    echo $! > "$SERVER_PID"
    sleep 7
  fi

  # 2. Keep a working tunnel; publish its address when it changes.
  current=$(head -n 1 "$URL_FILE" 2>/dev/null)
  if ! url_ok "$current"; then
    for provider in serveo lhr pinggy; do
      if [ -f "$TUNNEL_PID" ]; then kill -9 "$(cat "$TUNNEL_PID")" 2>/dev/null; fi
      : > "$TUNNEL_LOG"
      nohup sh tunnel-one.sh "$provider" > "$TUNNEL_LOG" 2>&1 < /dev/null &
      echo $! > "$TUNNEL_PID"
      found=""
      i=0
      while [ "$i" -lt 12 ]; do
        sleep 5
        found=$(find_url "$provider")
        [ -n "$found" ] && break
        i=$((i + 1))
      done
      [ -z "$found" ] && continue
      final=$found
      [ "$provider" = "serveo" ] && final="$found/?serveo-skip-browser-warning=true"
      if url_ok "$final"; then
        echo "$final" > "$URL_FILE"
        update_github_url "$final"
        break
      fi
    done
  fi

  sleep 30
done
