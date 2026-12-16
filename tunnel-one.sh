#!/bin/sh
# Opens one public tunnel to the local storefront. Argument: serveo | lhr | pinggy
case "$1" in
  serveo)
    exec ssh -o StrictHostKeyChecking=no -o ServerAliveInterval=20 -o ServerAliveCountMax=6 \
      -R 80:localhost:3010 serveo.net
    ;;
  lhr)
    exec ssh -o StrictHostKeyChecking=no -o ServerAliveInterval=20 -o ServerAliveCountMax=6 \
      -R 80:localhost:3010 nokey@localhost.run
    ;;
  pinggy)
    exec ssh -p 443 -o StrictHostKeyChecking=no -o ServerAliveInterval=20 -o ServerAliveCountMax=6 \
      -R0:localhost:3010 a.pinggy.io
    ;;
  *)
    echo "unknown provider: $1" >&2
    exit 1
    ;;
esac
