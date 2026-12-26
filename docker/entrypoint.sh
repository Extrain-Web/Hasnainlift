#!/bin/sh
# Runs every time the container starts, before the web server.
set -e
cd /var/www/html

mkdir -p /data/uploads
[ -f "$DB_DATABASE" ] || touch "$DB_DATABASE"

# No APP_KEY given: create one once and keep it in the permanent folder
if [ -z "$APP_KEY" ]; then
    [ -s /data/app.key ] || (umask 077; php -r 'echo "base64:".base64_encode(random_bytes(32));' > /data/app.key)
    APP_KEY=$(cat /data/app.key)
    export APP_KEY
fi

php artisan migrate --force
# First start only: makes the admin account from ADMIN_EMAIL + ADMIN_PASSWORD
php artisan admin:first
php artisan config:cache
php artisan route:cache
php artisan view:cache

chown -R www-data:www-data /data storage bootstrap/cache
exec "$@"
