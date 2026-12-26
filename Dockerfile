# 1) Build the React files
FROM node:22-slim AS assets
WORKDIR /src
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

# 2) PHP packages
FROM composer:2 AS vendor
WORKDIR /src
COPY composer.json composer.lock ./
RUN composer install --no-dev --no-scripts --no-autoloader --prefer-dist --no-interaction --ignore-platform-reqs
COPY . .
RUN composer dump-autoload --no-dev --optimize --no-scripts --ignore-platform-reqs

# 3) The website itself (Apache + PHP)
FROM php:8.3-apache
RUN docker-php-ext-install opcache && a2enmod rewrite headers expires
COPY docker/php.ini /usr/local/etc/php/conf.d/zz-app.ini
COPY docker/apache.conf /etc/apache2/sites-available/000-default.conf
WORKDIR /var/www/html
COPY . .
COPY --from=vendor /src/vendor ./vendor
COPY --from=assets /src/public/build ./public/build
COPY docker/entrypoint.sh /usr/local/bin/app-entrypoint
# /data is the one permanent folder: database + uploaded files
RUN sed -i 's/\r$//' /usr/local/bin/app-entrypoint \
    && chmod +x /usr/local/bin/app-entrypoint \
    && rm -rf public/uploads && ln -s /data/uploads public/uploads \
    && mkdir -p /data/uploads bootstrap/cache storage/logs storage/framework/cache/data storage/framework/sessions storage/framework/views \
    && php artisan package:discover \
    && chown -R www-data:www-data /data storage bootstrap/cache
EXPOSE 80
HEALTHCHECK --interval=15s --timeout=5s --start-period=40s --retries=5 CMD curl -fsS http://127.0.0.1/up >/dev/null || exit 1
ENTRYPOINT ["app-entrypoint"]
CMD ["apache2-foreground"]
