#!/bin/sh
set -e

BACKEND_URL="${VITE_API_URL:-http://localhost:8080}"

sed -i "s|BACKEND_URL_PLACEHOLDER|${BACKEND_URL}|g" /etc/nginx/conf.d/default.conf

exec nginx -g 'daemon off;'
