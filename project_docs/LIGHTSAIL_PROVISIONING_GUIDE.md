# Lightsail Provisioning Guide (Rodwork API)

**Audience:** Product Owner (manual AWS Console + SSH).  
**Cursor / agents must not** call AWS APIs, SSH, or write secrets.  
**Stack:** Native Nginx + PHP 8.3-FPM + MySQL 8 on one Lightsail instance (Decision 1a).  
**Deploy:** GitHub Actions on `rodwork-backend` → SSH as `deploy` (see `DEPLOY_USER_SETUP.md`).

Placeholders (fill yourself — never commit real values):
- `<LIGHTSAIL_STATIC_IP>`
- `<BACKEND_REPO_URL>` (e.g. `https://github.com/Taribi-Isaac/rodwork-backend.git`)
- `<your-lightsail-key.pem>` — initial AWS/Lightsail key for `ubuntu`

Also see: `../DEPLOYMENT_LIGHTSAIL.md`, `DEPLOYMENT_SEQUENCE.md`, `DEPLOY_USER_SETUP.md`.

---

## Section A: Create Lightsail instance

1. AWS Console → **Lightsail** → **Create instance**.
2. Platform: **Linux/Unix**.
3. Blueprint: **Ubuntu 24.04 LTS** (or 22.04 if 24.04 unavailable; PHP 8.3 via Ondřej PPA works on both).
4. Plan: **≥ 2 GB RAM** (minimum for Laravel + MySQL on one box).
5. Name: `rodwork-api`.
6. Create the instance and wait until it is running.

---

## Section B: Static IP

1. Lightsail → **Networking** → **Create static IP**.
2. Attach it to `rodwork-api`.
3. Record the IPv4 as `<LIGHTSAIL_STATIC_IP>` (private notes only — not in git).

---

## Section C: Firewall

On the instance networking tab, allow:

| Port | Purpose |
|------|---------|
| **22** | SSH |
| **80** | HTTP (Certbot / redirect) |
| **443** | HTTPS |

**Do not** open **3306** publicly. MySQL listens on localhost only.

---

## Section D: SSH in

```bash
ssh -i <your-lightsail-key.pem> ubuntu@<LIGHTSAIL_STATIC_IP>
```

Confirm you have sudo as `ubuntu` before continuing.

---

## Section E: Install stack

On the instance (order matters). Aligns with `DEPLOYMENT_LIGHTSAIL.md` Step 4:

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y software-properties-common curl git unzip nginx redis-tools certbot python3-certbot-nginx
sudo add-apt-repository -y ppa:ondrej/php
sudo apt update
sudo apt install -y \
  php8.3-fpm php8.3-cli php8.3-mbstring php8.3-xml php8.3-curl \
  php8.3-zip php8.3-bcmath php8.3-mysql php8.3-redis php8.3-gd \
  mysql-server

curl -sS https://getcomposer.org/installer | php
sudo mv composer.phar /usr/local/bin/composer
composer --version
php -v
mysql --version
nginx -v
```

---

## Section F: MySQL

```bash
sudo mysql_secure_installation
```

Then create the app database and a limited user (run as root MySQL; **choose a strong password offline — do not paste into git**):

```sql
CREATE DATABASE rodwork CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'rodwork'@'localhost' IDENTIFIED BY '<DB_PASSWORD_OFFLINE>';
GRANT ALL PRIVILEGES ON rodwork.* TO 'rodwork'@'localhost';
FLUSH PRIVILEGES;
```

Bind MySQL to localhost only (default on Ubuntu). Confirm `3306` is not in the Lightsail firewall.

---

## Section G: Clone backend

```bash
sudo mkdir -p /var/www/backend
sudo chown ubuntu:ubuntu /var/www/backend
git clone <BACKEND_REPO_URL> /var/www/backend
cd /var/www/backend

cp .env.production.example .env
# Edit .env offline-safe: paste secrets from your password manager (Termii, Resend, Paystack, Firebase, DB)
nano .env

composer install --no-dev --optimize-autoloader --no-interaction
php artisan key:generate
php artisan storage:link
php artisan migrate --force
php artisan db:seed --class=PermissionSeeder --force
# First deploy only — change Super Admin password immediately after:
# php artisan db:seed --class=AdminUserSeeder --force
```

Ensure `.env` uses `DB_HOST=127.0.0.1`, `DB_PORT=3306`, and production `APP_URL=https://api.rodworkapp.com`.

---

## Section H: Nginx config

Create `/etc/nginx/sites-available/api.rodworkapp.com` (example):

```nginx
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
        fastcgi_pass unix:/run/php/php8.3-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
        fastcgi_hide_header X-Powered-By;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}
```

Enable and reload:

```bash
sudo ln -sf /etc/nginx/sites-available/api.rodworkapp.com /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

---

## Section I: TLS

```bash
sudo certbot --nginx -d api.rodworkapp.com
```

Follow prompts. Prefer redirect HTTP → HTTPS.

---

## Section J: DNS

In Cloudflare (or DNS host for `rodworkapp.com`):

| Type | Name | Value |
|------|------|-------|
| **A** | `api` | `<LIGHTSAIL_STATIC_IP>` |

Proxy status: follow your Cloudflare TLS strategy (often DNS-only / grey cloud until origin cert is stable, or Full/Strict after Certbot).  
Do this after Section I so Certbot can validate (or use DNS challenge if proxied).

---

## Section K: Queue / scheduler (optional for MVP)

**Supervisor** (queue workers):

```bash
sudo apt install -y supervisor
```

Example program `/etc/supervisor/conf.d/rodwork-worker.conf`:

```ini
[program:rodwork-worker]
process_name=%(program_name)s_%(process_num)02d
command=php /var/www/backend/artisan queue:work --sleep=3 --tries=3 --max-time=3600
autostart=true
autorestart=true
user=deploy
numprocs=1
redirect_stderr=true
stdout_logfile=/var/www/backend/storage/logs/worker.log
```

```bash
sudo supervisorctl reread && sudo supervisorctl update
```

**Cron** (scheduler):

```bash
sudo crontab -u deploy -e
```

Add:

```
* * * * * cd /var/www/backend && php artisan schedule:run >> /dev/null 2>&1
```

---

## Section L: Deploy user

Complete **`DEPLOY_USER_SETUP.md`** next (create `deploy`, SSH key for GitHub Actions, limited sudo for `php8.3-fpm` reload, ownership of `/var/www/backend`).

Then add GitHub Secrets on **`rodwork-backend`**:

- `LIGHTSAIL_SSH_KEY`
- `LIGHTSAIL_HOST` = `<LIGHTSAIL_STATIC_IP>`
- `LIGHTSAIL_USER` = `deploy`

First production deploy: push to `main` or run **Actions → backend-deploy → Run workflow**.

---

## Parallel (PO): Firebase key restriction

While provisioning, apply API key restrictions per `FIREBASE_KEY_RESTRICTION_GUIDE.md` (Google Cloud Console). Cursor does not execute this.
