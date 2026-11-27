#!/usr/bin/env bash
# Activate a release uploaded by CI. Runs on the VPS as the `deploy` user.
#
#   activate.sh <release-id>     expects $APP_DIR/incoming/<release-id>.tar.gz
#
# 1. unpack into releases/<id>
# 2. boot it on a scratch port and health-check it  (broken build never goes live)
# 3. swap the `current` symlink, restart pm2, health-check the live port
# 4. on any live failure, roll back to the previous release
# 5. keep the last $KEEP releases
set -Eeuo pipefail

APP_DIR="/home/deploy/apps/macnestt.com"
APP_NAME="macnestt"
LIVE_PORT=3010
CANARY_PORT=3011
KEEP=5
ENV_FILE="$APP_DIR/shared/.env.production"

ID="${1:?usage: activate.sh <release-id>}"
[[ "$ID" =~ ^[A-Za-z0-9._-]+$ ]] || { echo "bad release id"; exit 1; }
TARBALL="$APP_DIR/incoming/$ID.tar.gz"
RELEASE="$APP_DIR/releases/$ID"

log() { echo "[$(date -u +%H:%M:%S)] $*"; }

health() { # port, tries
  local port=$1 tries=${2:-30}
  for _ in $(seq "$tries"); do
    code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 "http://127.0.0.1:$port/" || true)
    [[ "$code" == "200" ]] && return 0
    sleep 1
  done
  echo "health check on :$port failed (last status: ${code:-none})"
  return 1
}

[[ -f "$ENV_FILE" ]] || { echo "missing $ENV_FILE"; exit 1; }
[[ -f "$TARBALL" ]] || { echo "missing $TARBALL"; exit 1; }

log "unpacking $ID"
rm -rf "$RELEASE"
mkdir -p "$RELEASE"
tar -xzf "$TARBALL" -C "$RELEASE"
rm -f "$TARBALL"
[[ -f "$RELEASE/server.js" ]] || { echo "release has no server.js"; rm -rf "$RELEASE"; exit 1; }

# ---- canary: boot new release on a side port before touching live traffic ----
log "canary boot on :$CANARY_PORT"
(
  cd "$RELEASE"
  NODE_ENV=production PORT=$CANARY_PORT HOSTNAME=127.0.0.1 \
    exec node --env-file="$ENV_FILE" server.js
) >"$APP_DIR/shared/canary.log" 2>&1 &
CANARY_PID=$!
trap 'kill $CANARY_PID 2>/dev/null || true' EXIT

if ! health $CANARY_PORT 40; then
  echo "---- canary log ----"; tail -n 50 "$APP_DIR/shared/canary.log"
  rm -rf "$RELEASE"
  log "ABORTED: new release is unhealthy, live site untouched"
  exit 1
fi
kill $CANARY_PID 2>/dev/null || true
wait $CANARY_PID 2>/dev/null || true
trap - EXIT
log "canary healthy"

# ---- go live ----
PREVIOUS=""
[[ -L "$APP_DIR/current" ]] && PREVIOUS="$(readlink -f "$APP_DIR/current")"

ln -sfn "$RELEASE" "$APP_DIR/current.tmp"
mv -Tf "$APP_DIR/current.tmp" "$APP_DIR/current"

restart() {
  if pm2 describe "$APP_NAME" >/dev/null 2>&1; then pm2 delete "$APP_NAME" >/dev/null; fi
  pm2 start "$APP_DIR/ecosystem.config.cjs" --update-env >/dev/null
}

log "restarting pm2 app $APP_NAME"
restart

if ! health $LIVE_PORT 40; then
  pm2 logs "$APP_NAME" --lines 50 --nostream || true
  if [[ -n "$PREVIOUS" && -d "$PREVIOUS" ]]; then
    log "ROLLING BACK to $(basename "$PREVIOUS")"
    ln -sfn "$PREVIOUS" "$APP_DIR/current.tmp"
    mv -Tf "$APP_DIR/current.tmp" "$APP_DIR/current"
    restart
    health $LIVE_PORT 40 && log "rollback healthy"
  fi
  rm -rf "$RELEASE"
  exit 1
fi

pm2 save >/dev/null
echo "$ID" >"$APP_DIR/shared/REVISION"
log "live: $ID"

# ---- prune old releases (never the active one) ----
ACTIVE="$(readlink -f "$APP_DIR/current")"
ls -1dt "$APP_DIR"/releases/*/ 2>/dev/null | sed 's#/$##' | tail -n +$((KEEP + 1)) | while read -r old; do
  [[ "$old" == "$ACTIVE" ]] || rm -rf "$old"
done
log "done"
