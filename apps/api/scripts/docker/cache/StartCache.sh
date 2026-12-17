#!/bin/sh
# Additional command to start cache engine.
set -e

case "${CACHE_ENGINE_USERNAME}" in
    ""|default|*[!a-zA-Z0-9_-]*)
        echo "Invalid CACHE_ENGINE_USERNAME" >&2; exit 1 ;;
esac
case "${CACHE_ENGINE_NAME}" in
    [0-9]|1[0-5]) ;;
    *) echo "CACHE_ENGINE_NAME must be 0-15" >&2; exit 1 ;;
esac
umask 077
password_hash=$(printf '%s' "${CACHE_ENGINE_PASSWORD}" | sha256sum | cut -d ' ' -f 1)
# The default user can negotiate authentication but cannot run application commands.
printf 'user default off -@all +auth +hello\nuser %s on #%s ~* +@all -@admin -@dangerous -@pubsub $%s\n' \
    "${CACHE_ENGINE_USERNAME}" "$password_hash" "${CACHE_ENGINE_NAME}" > /data/users.acl
exec /usr/local/bin/entrypoint.sh dragonfly --logtostderr \
    --aclfile=/data/users.acl --dbnum=$((CACHE_ENGINE_NAME + 1)) \
    --dir=/data --snapshot_cron='*/5 * * * *' \
    --primary_port_http_enabled=false
