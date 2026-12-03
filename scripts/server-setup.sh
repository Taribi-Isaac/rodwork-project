#!/bin/bash
# =============================================================================
# Rodwork Lightsail — server stack setup (auditable, non-secret)
#
# MUST be run as the `ubuntu` user on the Lightsail instance (interactive SSH).
# Do NOT run from CI/Cursor. Do NOT paste production secrets into this script.
#
# Usage (on the server):
#   export BACKEND_REPO_URL='https://github.com/Taribi-Isaac/rodwork-backend.git'
#   bash server-setup.sh
#
# This script does NOT: migrate, db:seed, certbot, or write real DB/API secrets.
# =============================================================================
set -euo pipefail

if [[ "$(id -un)" != "ubuntu" ]]; then
  echo "ERROR: run as ubuntu on the Lightsail box (got: $(id -un))" >&2
  exit 1
fi

BACKEND_REPO_URL="${BACKEND_REPO_URL:-}"
if [[ -z "${BACKEND_REPO_URL}" || "${BACKEND_REPO_URL}" == *"<BACKEND_REPO_URL>"* ]]; then
  echo "ERROR: set BACKEND_REPO_URL to the real git URL before running." >&2
  echo "  export BACKEND_REPO_URL='https://github.com/<org>/rodwork-backend.git'" >&2
  exit 1
fi

APP_ROOT="/var/www/backend"
SITE_NAME="api.rodworkapp.com"

echo "==> System update"
sudo apt update
sudo DEBIAN_FRONTEND=noninteractive apt upgrade -y

echo "==> Base packages + Nginx + Certbot client + mysql-client"
sudo apt install -y \
  software-properties-common curl unzip git \
  nginx mysql-client \
  certbot python3-certbot-nginx

echo "==> PHP 8.4 + extensions (Ondřej PPA)"
sudo add-apt-repository -y ppa:ondrej/php
sudo apt update
sudo apt install -y \
  php8.4-fpm php8.4-cli php8.4-mysql php8.4-mbstring php8.4-xml \
  php8.4-curl php8.4-zip php8.4-gd php8.4-bcmath php8.4-redis \
  php8.4-intl logrotate

# FPM must load conf.d drop-ins (intl, opcache, etc.). Some php.ini builds omit this.
PHP_FPM_INI="/etc/php/8.4/fpm/php.ini"
INCLUDE_LINE='include = /etc/php/8.4/fpm/conf.d/*.ini'
if [[ -f "${PHP_FPM_INI}" ]] && ! grep -qE '^\s*include\s*=\s*/etc/php/8\.4/fpm/conf\.d/\*\.ini' "${PHP_FPM_INI}"; then
  echo "==> Appending FPM conf.d include to ${PHP_FPM_INI}"
  echo "" | sudo tee -a "${PHP_FPM_INI}" >/dev/null
  echo "; Rodwork: load packaged extension INIs (intl, etc.)" | sudo tee -a "${PHP_FPM_INI}" >/dev/null
  echo "${INCLUDE_LINE}" | sudo tee -a "${PHP_FPM_INI}" >/dev/null
else
  echo "==> FPM conf.d include already present (or php.ini missing)"
fi

echo "==> Composer"
if ! command -v composer >/dev/null 2>&1; then
  curl -sS https://getcomposer.org/installer | php
  sudo mv composer.phar /usr/local/bin/composer
fi
composer --version
php -v

echo "==> Ensure deploy user exists (full SSH/sudo setup is still DEPLOY_USER_SETUP.md)"
if ! id deploy >/dev/null 2>&1; then
  sudo adduser --disabled-password --gecos "" deploy
  sudo usermod -aG www-data deploy
fi

echo "==> App directory"
sudo mkdir -p "${APP_ROOT}"
sudo chown ubuntu:ubuntu "${APP_ROOT}"

if [[ -d "${APP_ROOT}/.git" ]]; then
  echo "NOTE: ${APP_ROOT} already has a git repo — skipping clone."
else
  if [[ -n "$(ls -A "${APP_ROOT}" 2>/dev/null || true)" ]]; then
    echo "ERROR: ${APP_ROOT} is not empty and has no .git — aborting clone." >&2
    exit 1
  fi
  echo "==> Clone backend"
  git clone "${BACKEND_REPO_URL}" "${APP_ROOT}"
fi

cd "${APP_ROOT}"

echo "==> .env from production example (secrets remain empty / placeholders — fill manually)"
if [[ ! -f .env.production.example ]]; then
  echo "ERROR: missing .env.production.example in repo" >&2
  exit 1
fi
if [[ ! -f .env ]]; then
  cp .env.production.example .env
else
  echo "NOTE: .env already exists — leaving it untouched."
fi
# Do not write real DB_HOST / DB_PASSWORD / API keys here.
# Expect PO to set values such as DB_HOST=<DB_HOST>, DB_PASSWORD=<DB_PASSWORD> offline.

echo "==> Composer install (no-dev)"
composer install --no-dev --optimize-autoloader --no-interaction

echo "==> APP_KEY (generated on server; not a third-party secret)"
php artisan key:generate --force
php artisan storage:link || true

echo "==> Nginx site ${SITE_NAME}"
sudo tee "/etc/nginx/sites-available/${SITE_NAME}" >/dev/null <<'NGINX'
server {
    listen 80;
    listen [::]:80;
    server_name api.rodworkapp.com;
    root /var/www/backend/public;

    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";

    index index.php;
    charset utf-8;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }

    error_page 404 /index.php;

    location ~ \.php$ {
        fastcgi_pass unix:/run/php/php8.4-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
        fastcgi_hide_header X-Powered-By;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}
NGINX

sudo ln -sf "/etc/nginx/sites-available/${SITE_NAME}" "/etc/nginx/sites-enabled/${SITE_NAME}"
if [[ -L /etc/nginx/sites-enabled/default || -f /etc/nginx/sites-enabled/default ]]; then
  sudo rm -f /etc/nginx/sites-enabled/default
fi
sudo nginx -t
sudo systemctl reload nginx
sudo systemctl enable --now php8.4-fpm

echo "==> Permissions for deploy:www-data"
sudo chown -R deploy:www-data "${APP_ROOT}"
sudo chmod -R 775 "${APP_ROOT}/storage" "${APP_ROOT}/bootstrap/cache"
# Harden storage after chown: dirs 775, files 664 (avoids www-data write failures on laravel.log)
sudo chmod -R 775 "${APP_ROOT}/storage"
sudo find "${APP_ROOT}/storage" -type f -exec chmod 664 {} \;

echo "==> Install queue worker systemd unit"
QUEUE_UNIT_SRC="${APP_ROOT}/scripts/queue-worker.service"
if [[ ! -f "${QUEUE_UNIT_SRC}" ]]; then
  # Fallback when running from a root-repo checkout that still has scripts/ next to this file
  SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
  QUEUE_UNIT_SRC="${SCRIPT_DIR}/queue-worker.service"
fi
if [[ ! -f "${QUEUE_UNIT_SRC}" ]]; then
  echo "ERROR: queue-worker.service not found at ${APP_ROOT}/scripts/ or next to server-setup.sh" >&2
  exit 1
fi
sudo cp "${QUEUE_UNIT_SRC}" /etc/systemd/system/rodwork-queue.service
sudo systemctl daemon-reload
sudo systemctl enable --now rodwork-queue
sudo systemctl status rodwork-queue --no-pager | head -5 || true

echo "==> Install Laravel scheduler cron"
(
  sudo -u deploy crontab -l 2>/dev/null | grep -v "artisan schedule:run" || true
  echo "* * * * * cd /var/www/backend && php8.4 artisan schedule:run >> /dev/null 2>&1"
) | sudo -u deploy crontab -

echo "==> Install logrotate for Laravel logs"
sudo tee /etc/logrotate.d/rodwork-backend >/dev/null <<'LOGROTATE'
/var/www/backend/storage/logs/*.log {
    daily
    missingok
    rotate 14
    compress
    delaycompress
    notifempty
    create 0664 deploy www-data
    sharedscripts
    postrotate
        systemctl reload php8.4-fpm >/dev/null 2>&1 || true
    endscript
}
LOGROTATE

echo "==> Reload PHP-FPM so conf.d / intl changes take effect"
sudo systemctl reload php8.4-fpm || sudo systemctl restart php8.4-fpm

cat <<'NEXT'

=============================================================================
server-setup.sh finished.

NEXT STEPS (manual — not run by this script):
1. Edit /var/www/backend/.env — fill real secrets (never commit them):
   - DB_HOST=<DB_HOST>   (managed MySQL private endpoint)
   - DB_USERNAME / DB_PASSWORD=<DB_PASSWORD>
   - REDIS_* if used
   - Termii, Resend, Paystack, Firebase credentials
   - Confirm APP_URL=https://api.rodworkapp.com
2. As a user that can run artisan against the filled .env:
     cd /var/www/backend
     php8.4 artisan migrate --force
     php8.4 artisan db:seed --class=PermissionSeeder --force
     # Optional first-time only: AdminUserSeeder — change password immediately
3. After DNS: api.rodworkapp.com → this instance static IP:
     sudo certbot --nginx -d api.rodworkapp.com
4. Complete deploy user SSH + GitHub Secrets: project_docs/DEPLOY_USER_SETUP.md
5. Smoke: curl -I http://127.0.0.1/  (Host header / local) then https://api.rodworkapp.com/api/health
6. Remaining ops (see DEPLOYMENT_LIGHTSAIL.md → Operational Hardening):
     # Sudoers (required before Actions deploy can restart queue) — PO on server:
     #   deploy ALL=(ALL) NOPASSWD: /bin/systemctl reload php8.4-fpm, /bin/systemctl restart rodwork-queue
     # App backup
     sudo mkdir -p /var/backups/rodwork && sudo chown deploy:www-data /var/backups/rodwork
     sudo chmod +x /var/www/backend/scripts/backup.sh
     # cron: 15 2 * * * /var/www/backend/scripts/backup.sh
     # Uptime: UptimeRobot HTTP(S) monitor → https://api.rodworkapp.com/api/health

NOT run by this script: migrate, db:seed, certbot, DNS, sudoers edit, backup cron, uptime monitor.
(Queue worker + schedule:run cron are installed by this script.)
=============================================================================
NEXT
