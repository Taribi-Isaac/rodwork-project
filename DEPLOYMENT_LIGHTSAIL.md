# AWS Lightsail Deployment Playbook (Rodwork API)

**Scope:** Match the current Lightsail / Cloudflare / Go54 console flow for production API.  
**Do not** provision until the PO starts the live deploy window. Cursor / agents must not call AWS APIs, SSH, or write secrets.

> **Deployment order:** `project_docs/DEPLOYMENT_SEQUENCE.md` (backend before website/admin).  
> **Canonical domain:** `rodworkapp.com` → API host `api.rodworkapp.com`.  
> **Related:** `project_docs/LIGHTSAIL_PROVISIONING_GUIDE.md`, `project_docs/DEPLOY_USER_SETUP.md`, `rodwork-backend` `.github/workflows/backend-deploy.yml`.

**Placeholders (never commit real values):**
- `<PO-REGION>` — Stockholm (`eu-north-1`) | Ireland (`eu-west-1`) | Cape Town (if available) — **PO to confirm**
- `<STATIC_IP>` — Lightsail static IPv4
- `<DB_PRIVATE_ENDPOINT>` — managed MySQL private endpoint (F1 only)
- `<BACKEND_REPO_URL>` — e.g. `https://github.com/Taribi-Isaac/rodwork-backend.git`

**PO decisions (fill before / during provision):**
- **Region:** `<PO-REGION>` (Stockholm already created *or* switching to Ireland *or* Cape Town if available)
- **Database:** choose **F1** (managed Lightsail MySQL ~$15/mo) **or** **F2** (MySQL on instance) — **PO to confirm**
- **SSH keys:** import existing `id_ed25519.pub` for `ubuntu`; separate `rodwork-deploy` ed25519 for GitHub Actions `deploy` user

---

## Section A — Create Instance (AWS Console)

1. Lightsail → set region to **`<PO-REGION>`** (e.g. Stockholm `eu-north-1` / AZ `eu-north-1a`, or Ireland `eu-west-1` / AZ `eu-west-1a`).
2. **Create instance**.
3. Platform: **Linux/Unix** → Blueprint: **Ubuntu 24.04 LTS**.
4. Plan: **$12/mo (2 GB RAM, 2 vCPU, 60 GB SSD)** — minimum for Laravel + PHP-FPM (+ on-instance MySQL if F2).
5. Instance name: **`rodwork-api`**.
6. SSH key: **Upload key** → upload your existing **`~/.ssh/id_ed25519.pub`** (or **Create custom key** if you prefer a fresh ubuntu key). This key is for **`ubuntu`** interactive access only — not the GitHub Actions deploy key.
7. Click **Create instance**. Wait until running.

---

## Section B — Static IP

1. Lightsail → **Networking** → **Create static IP**.
2. Attach to **`rodwork-api`**.
3. Record as `<STATIC_IP>` (offline notes only).  
4. **Do this before DNS** (Section J).

---

## Section C — Firewall

On the instance networking tab, allow:

| Port | Purpose |
|------|---------|
| **22** | SSH |
| **80** | HTTP (Certbot / redirect) |
| **443** | HTTPS |

**Do NOT open 3306.** MySQL is managed/private (F1) or localhost-only (F2).

---

## Section D — SSH in

```bash
ssh -i ~/.ssh/id_ed25519 ubuntu@<STATIC_IP>
```

Confirm sudo works as `ubuntu` before continuing.

---

## Section E — Install Stack (Ubuntu 24.04)

> **PHP 8.4 is required** because the local lock file resolves Symfony 8.1.x and `lcobucci/jwt` 5.7, which require PHP 8.4.1+. Do not install PHP 8.3 for production.

**Preferred (auditable):** copy `scripts/server-setup.sh` from this repo to the instance and run as `ubuntu` (see Section G for clone/env overlap). The script installs Nginx, PHP 8.4-FPM + extensions, Composer, `mysql-client`, Certbot packages, git/unzip — and configures the Nginx site. It does **not** migrate, seed, or run Certbot.

```bash
# On your Mac: scp the script, then on the server:
export BACKEND_REPO_URL='<BACKEND_REPO_URL>'
bash server-setup.sh
```

**Manual equivalent** (if you prefer step-by-step):

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y software-properties-common curl git unzip nginx certbot python3-certbot-nginx
```

**If F1 (managed MySQL):** install client only (`server-setup.sh` already does this):

```bash
sudo apt install -y mysql-client
```

**If F2 (MySQL on instance):** install server (also covered in Section F2) — **not** in `server-setup.sh`:

```bash
sudo apt install -y mysql-server
```

PHP 8.4 + extensions (Ondřej PPA if distro packages lag):

```bash
sudo add-apt-repository -y ppa:ondrej/php
sudo apt update
sudo apt install -y \
  php8.4-fpm php8.4-cli php8.4-mbstring php8.4-xml php8.4-curl \
  php8.4-zip php8.4-bcmath php8.4-mysql php8.4-gd php8.4-redis

curl -sS https://getcomposer.org/installer | php
sudo mv composer.phar /usr/local/bin/composer
php -v && composer --version && nginx -v
```

---

## Section F — Database (choose one)

### F1 — Managed Lightsail MySQL (~$15/mo)

1. Lightsail Console → **Databases** → **Create database**.
2. Engine: **MySQL 8.4** (or latest MySQL 8.x offered).
3. Plan: **Standard ~$15/mo (1 GB RAM)**.
4. Name: **`rodwork-db`**.
5. Specify login: username **`rodwork`**, strong password (password manager — never git).
6. Master database name: **`rodwork`**.
7. Create. Then open the database **Networking** tab → enable **private network** connection to **`rodwork-api`**.
8. Copy the **private endpoint** → `<DB_PRIVATE_ENDPOINT>` for `.env` (`DB_HOST`).

### F2 — MySQL on the instance

```bash
sudo apt install -y mysql-server   # if not already in Section E
sudo mysql_secure_installation
```

```sql
CREATE DATABASE rodwork CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'rodwork'@'localhost' IDENTIFIED BY '<DB_PASSWORD_OFFLINE>';
GRANT ALL PRIVILEGES ON rodwork.* TO 'rodwork'@'localhost';
FLUSH PRIVILEGES;
```

Use `DB_HOST=127.0.0.1` and `DB_PORT=3306` in `.env`. Keep 3306 closed on the Lightsail firewall.

---

## Section G — Clone Backend (+ env / Composer)

**Covered by `scripts/server-setup.sh`** when `BACKEND_REPO_URL` is set: creates `/var/www/backend`, clones, `cp .env.production.example .env`, `composer install --no-dev`, `php artisan key:generate`, storage link, Nginx site, `deploy:www-data` permissions.

**Manual follow-up after the script** (script intentionally skips these):

1. Edit `/var/www/backend/.env` — fill secrets offline (never commit):
   - F1: `DB_HOST=<DB_PRIVATE_ENDPOINT>` (or `<DB_HOST>` placeholder until filled)
   - `DB_PASSWORD=<DB_PASSWORD>`, username, Redis, Termii, Resend, Paystack, Firebase
   - Confirm `APP_URL=https://api.rodworkapp.com`
2. Run migrations / seed **only after** `.env` is filled:

```bash
cd /var/www/backend
php artisan migrate --force
php artisan db:seed --class=PermissionSeeder --force
# First deploy only — change Super Admin password immediately after:
# php artisan db:seed --class=AdminUserSeeder --force
```

3. After DNS points `api.rodworkapp.com` → `<STATIC_IP>` (Section J), run Certbot (Section I):

```bash
sudo certbot --nginx -d api.rodworkapp.com
```

**Manual clone path** (if not using the script):

```bash
sudo mkdir -p /var/www/backend
sudo chown ubuntu:ubuntu /var/www/backend
git clone <BACKEND_REPO_URL> /var/www/backend
cd /var/www/backend
cp .env.production.example .env
# Fill secrets, then composer + key:generate + migrate as above
```

---

## Section H — Nginx

If you already ran `scripts/server-setup.sh`, the site file is installed and the default site disabled — skip to `sudo nginx -t` only if you changed the config.

Otherwise create `/etc/nginx/sites-available/api.rodworkapp.com`:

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
        fastcgi_pass unix:/run/php/php8.4-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
        fastcgi_hide_header X-Powered-By;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}
```

```bash
sudo ln -sf /etc/nginx/sites-available/api.rodworkapp.com /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

---

## Section I — TLS

> **Do Section J (DNS) first** so `api.rodworkapp.com` resolves to `<STATIC_IP>` before Certbot HTTP validation.

```bash
sudo certbot --nginx -d api.rodworkapp.com
```

Prefer redirect HTTP → HTTPS.

---

## Section J — DNS (Cloudflare + Go54)

1. **Cloudflare:** Add site **`rodworkapp.com`** → copy the Cloudflare **nameservers**.
2. **Go54:** Domains → **`rodworkapp.com`** → **Nameservers** → replace with the Cloudflare nameservers → Save. Wait for propagation (often 1–2h; up to 24h).
3. **Cloudflare DNS** (only after nameservers are active): create **A** record:
   - **Name:** `api`
   - **Value:** `<STATIC_IP>`
   - **Proxy:** DNS only (grey cloud) is simpler for Certbot; Proxied is optional later.
4. **Do NOT** create the `api` A record at Go54 directly.
5. Verify:

```bash
dig api.rodworkapp.com +short
# expect: <STATIC_IP>
```

Then return to **Section I** for Certbot if not done yet.

---

## Section K — Deploy User

Follow **`project_docs/DEPLOY_USER_SETUP.md`** (updated):

- Separate **`rodwork-deploy`** ed25519 key for GitHub Actions (not `id_ed25519`).
- `ubuntu` key remains for interactive admin SSH.
- GitHub Secrets on **`rodwork-backend`**: `LIGHTSAIL_SSH_KEY`, `LIGHTSAIL_HOST`, `LIGHTSAIL_USER`.

---

## Workflow review (read-only)

`backend-deploy.yml` has **no region-specific assumptions**. It only depends on:

- path `/var/www/backend`
- PHP / `php artisan`
- `php8.4-fpm` reload via limited sudo

No workflow changes expected for region or DB hosting choice (`.env` absorbs DB host).

---

## Failure / ops pointers

See Living Doc → **CI/CD & Deployment Plan** (deploy failure recovery, destructive migration policy, optional rollback).

---

## Operational Hardening

Apply after the API is healthy (`GET /api/health` → 200). Scripts live in repo root `scripts/` and are mirrored under `backend/scripts/` so they are available on the instance after `git pull` at `/var/www/backend`.

### 1. Queue worker (systemd)

`scripts/server-setup.sh` installs and enables the unit. Manual install (existing boxes):

```bash
sudo cp /var/www/backend/scripts/queue-worker.service /etc/systemd/system/rodwork-queue.service
sudo systemctl daemon-reload
sudo systemctl enable --now rodwork-queue.service
sudo systemctl status rodwork-queue.service --no-pager
```

Unit runs `php8.4 artisan queue:work --sleep=3 --tries=3` as `deploy:www-data` with `Restart=always`. Deploys run `php artisan queue:restart` **and** `sudo systemctl restart rodwork-queue` (see `backend/scripts/deploy.sh`).

**After applying deploy.sh changes, update the deploy user's sudoers to allow `systemctl restart rodwork-queue`.** Exact line (PO on server via `visudo` — see `project_docs/DEPLOY_USER_SETUP.md`):

```
deploy ALL=(ALL) NOPASSWD: /bin/systemctl reload php8.4-fpm, /bin/systemctl restart rodwork-queue
```

### 2. Cron scheduler

Exact crontab line (also installed idempotently by `server-setup.sh`):

```
* * * * * cd /var/www/backend && php8.4 artisan schedule:run >> /dev/null 2>&1
```

Manual install as `deploy` (or root installing deploy’s crontab):

```bash
sudo crontab -u deploy -e
```

Add the exact line above.
### 3. Log rotation

`scripts/server-setup.sh` installs `/etc/logrotate.d/rodwork-backend` for `/var/www/backend/storage/logs/*.log` (daily, 14 rotations, compress, `copytruncate`, `su deploy www-data`).

Manual install if the box was provisioned before that change:

```bash
sudo tee /etc/logrotate.d/rodwork-backend >/dev/null <<'EOF'
/var/www/backend/storage/logs/*.log {
    daily
    missingok
    rotate 14
    compress
    delaycompress
    notifempty
    copytruncate
    su deploy www-data
}
EOF
sudo logrotate -d /etc/logrotate.d/rodwork-backend
```

### 4. App-server backup (`.env` + `storage/app`)

Script: `/var/www/backend/scripts/backup.sh` → timestamped tarball under `/var/backups/rodwork/` with **7-day** retention. Does **not** dump MySQL (use Lightsail DB snapshots / separate `mysqldump`).

```bash
sudo mkdir -p /var/backups/rodwork
sudo chown deploy:www-data /var/backups/rodwork
sudo chmod +x /var/www/backend/scripts/backup.sh
# Dry run once:
sudo -u deploy /var/www/backend/scripts/backup.sh
```

Schedule (example — 02:15 UTC daily):

```bash
sudo crontab -u deploy -e
# add:
15 2 * * * /var/www/backend/scripts/backup.sh >> /var/www/backend/storage/logs/backup.log 2>&1
```

### 5. Uptime monitoring

Create an UptimeRobot (or equivalent) **HTTPS** monitor:

- URL: `https://api.rodworkapp.com/api/health`
- Expect HTTP 200
- Alert to PO email / Slack

### 6. PHP-FPM `intl` / `conf.d` include (incident hardening)

FPM must load `/etc/php/8.4/fpm/conf.d/*.ini`. `server-setup.sh` now:

1. Installs `php8.4-intl`
2. Appends `include = /etc/php/8.4/fpm/conf.d/*.ini` to `/etc/php/8.4/fpm/php.ini` if missing
3. Reloads `php8.4-fpm`

Verify: `curl -s https://api.rodworkapp.com/api/__intl_check` → `{"intl":true}`

### 7. Storage permissions (incident hardening)

After `chown -R deploy:www-data /var/www/backend`, always:

```bash
sudo chmod -R 775 /var/www/backend/storage
sudo find /var/www/backend/storage -type f -exec chmod 664 {} \;
sudo chmod -R 775 /var/www/backend/bootstrap/cache
```

`server-setup.sh` applies this automatically.
