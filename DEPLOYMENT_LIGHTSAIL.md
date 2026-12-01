# AWS Lightsail Deployment Playbook (Rodwork API)

**Scope:** Prepare and run production API on Lightsail.  
**Do not** provision resources until the PO starts the live deploy window. This document is the 1-hour checklist.

> **Deployment order:** Follow `project_docs/DEPLOYMENT_SEQUENCE.md` (backend before website/admin). Canonical production domain is **`rodworkapp.com`** (`api.rodworkapp.com`).

---

## Prerequisites

- AWS account with Lightsail enabled
- Domain registered at Go54 (or registrar of record) for `rodworkapp.com`
- SSH key pair on the Mac:

```bash
ssh-keygen -t ed25519 -C "rodwork-deploy" -f ~/.ssh/rodwork_lightsail
```

- Production secrets ready offline (Termii, Resend, Paystack live keys, Firebase service account) — never commit them
- Copy of `backend/.env.production.example` filled locally as a private `.env` draft

---

## Step 1: Provision Lightsail Instance

1. Lightsail → **Create instance**
2. OS: **Ubuntu 22.04 LTS**
3. Plan: **$7/month (1GB RAM)** (or next size if queue + PHP-FPM need headroom)
4. Name: `rodwork-api-prod`
5. Attach a **static IP** and note the public IPv4 address
6. Open networking ports: **22** (SSH), **80**, **443**

---

## Step 2: Provision MySQL Database

1. Lightsail → **Databases** → Create MySQL 8
2. Plan: **$15/month (1GB RAM)** (adjust as needed)
3. Note: host, port (`3306`), master username, password
4. Under **Networking**, allow the API instance (or its static IP) as an authorized source
5. Create database schema name: `rodwork` (or use the default DB and rename in `.env`)

---

## Step 3: SSH Setup

1. Download the Lightsail default SSH key (or use your uploaded key)
2. First login:

```bash
chmod 600 ~/Downloads/LightsailDefaultKey-*.pem
ssh -i ~/Downloads/LightsailDefaultKey-*.pem ubuntu@<STATIC_IP>
```

3. Add your personal key for passwordless access:

```bash
mkdir -p ~/.ssh && chmod 700 ~/.ssh
echo "<contents of ~/.ssh/rodwork_lightsail.pub>" >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys
```

4. From your Mac, verify:

```bash
ssh -i ~/.ssh/rodwork_lightsail ubuntu@<STATIC_IP>
```

---

## Step 4: Install PHP 8.3 + Nginx + Composer + Redis client

Run on the instance (order matters):

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y software-properties-common curl git unzip nginx redis-tools
sudo add-apt-repository -y ppa:ondrej/php
sudo apt update
sudo apt install -y \
  php8.3-fpm php8.3-cli php8.3-mbstring php8.3-xml php8.3-curl \
  php8.3-zip php8.3-bcmath php8.3-mysql php8.3-redis php8.3-gd

curl -sS https://getcomposer.org/installer | php
sudo mv composer.phar /usr/local/bin/composer
composer --version
php -v
```

Optional local smoke (after code is present):

```bash
cd /var/www/rodwork/backend
php artisan test
```

---

## Step 5: Clone Repo & Deploy

```bash
sudo mkdir -p /var/www/rodwork
sudo chown ubuntu:ubuntu /var/www/rodwork
cd /var/www/rodwork
git clone <YOUR_BACKEND_GIT_URL> backend
cd backend

cp .env.production.example .env
# Edit .env with real DB/Redis/Termii/Resend/Paystack/Firebase values
nano .env

composer install --no-dev --optimize-autoloader
php artisan key:generate
php artisan storage:link
php artisan migrate --force
php artisan db:seed --class=PermissionSeeder --force
# First deploy only — change password immediately after:
# php artisan db:seed --class=AdminUserSeeder --force

php artisan config:cache
php artisan route:cache
php artisan view:cache
```

Ensure `www-data` can write storage/cache:

```bash
sudo chown -R ubuntu:www-data storage bootstrap/cache
sudo chmod -R ug+rwx storage bootstrap/cache
```

---

## Step 6: Nginx Config

Create `/etc/nginx/sites-available/api.rodworkapp.com`:

```nginx
server {
    listen 80;
    server_name api.rodworkapp.com;
    root /var/www/rodwork/backend/public;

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
        include snippets/fastcgi-php.conf;
        fastcgi_pass unix:/run/php/php8.3-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}
```

Enable and obtain SSL:

```bash
sudo ln -s /etc/nginx/sites-available/api.rodworkapp.com /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d api.rodworkapp.com
```

---

## Step 7: Supervisor for Queue Worker

Install Supervisor and create `/etc/supervisor/conf.d/rodwork-worker.conf`:

```ini
[program:rodwork-worker]
process_name=%(program_name)s_%(process_num)02d
command=php /var/www/rodwork/backend/artisan queue:work redis --sleep=3 --tries=3 --max-time=3600
autostart=true
autorestart=true
stopasgroup=true
killasgroup=true
user=ubuntu
numprocs=1
redirect_stderr=true
stdout_logfile=/var/www/rodwork/backend/storage/logs/worker.log
stopwaitsecs=3600
```

```bash
sudo apt install -y supervisor
sudo supervisorctl reread
sudo supervisorctl update
sudo supervisorctl start rodwork-worker:*
```

After each deploy:

```bash
php artisan queue:restart
sudo supervisorctl restart rodwork-worker:*
```

---

## Step 8: Cron for Scheduled Jobs

```bash
crontab -e
```

Add:

```
* * * * * cd /var/www/rodwork/backend && php artisan schedule:run >> /dev/null 2>&1
```

Covers availability reminders, premium expiry, closure grace, and other scheduled commands.

---

## Step 9: Cloudflare DNS

1. Cloudflare → `rodworkapp.com` DNS
2. **A** record: `api` → `<Lightsail static IP>` (proxy **ON** for SSL/CDN, or DNS-only if you terminate only on Certbot)
3. **A/CNAME** for `admin` → Cloudflare Pages target (see `DEPLOYMENT_CLOUDFLARE.md`)
4. Ensure SSL/TLS mode is **Full (strict)** once origin cert exists

---

## Step 10: Backups

**Option A — Lightsail snapshots**

- Enable automatic snapshots on the instance and the managed DB
- Retention: keep **30 days**

**Option B — Daily mysqldump**

```bash
# Example cron (adjust credentials; store password in a root-only file)
0 2 * * * mysqldump -h "$DB_HOST" -u "$DB_USERNAME" -p"$DB_PASSWORD" rodwork | gzip > /var/backups/rodwork-$(date +\%F).sql.gz
```

Optionally sync dumps to S3 with `aws s3 cp` and lifecycle expiry at 30 days.

---

## Step 11: Monitoring

- **Laravel Telescope** (optional): install only if gated behind admin auth; disable public exposure
- **Sentry**: add Laravel Sentry package and `SENTRY_LARAVEL_DSN` when ready (do not commit DSN to git)
- Tail logs:

```bash
tail -f /var/www/rodwork/backend/storage/logs/laravel.log
tail -f /var/www/rodwork/backend/storage/logs/worker.log
```

---

## Step 12: Verification

```bash
curl -i https://api.rodworkapp.com/api/health
# Expect HTTP 200 and a healthy JSON payload

curl -i https://api.rodworkapp.com/api/taxonomy/categories
```

Checklist:

- [ ] `/api/health` → 200
- [ ] Migrations applied
- [ ] Queue worker running (`supervisorctl status`)
- [ ] Scheduler cron present
- [ ] No secret values in git history
- [ ] `storage/logs` free of boot errors

---

## Rollback (brief)

1. `git checkout <previous-tag>` in `/var/www/rodwork/backend`
2. `composer install --no-dev --optimize-autoloader`
3. `php artisan migrate:rollback` only if a migration is unsafe (prefer forward fixes)
4. `php artisan config:cache && php artisan route:cache`
5. `php artisan queue:restart` + `supervisorctl restart rodwork-worker:*`
