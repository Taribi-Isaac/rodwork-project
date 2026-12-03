# Deploy User Setup (Lightsail — one-time)

**Audience:** Product Owner. Run after `DEPLOYMENT_LIGHTSAIL.md` Section G (code under `/var/www/backend`).  
**Cursor never sees the private key.** Store it only in GitHub Actions secrets on **`rodwork-backend`**.

**Key strategy (PO decision):**
- **`~/.ssh/id_ed25519`** — interactive **`ubuntu`** access (uploaded to Lightsail at instance create).
- **`~/.ssh/rodwork-deploy`** — separate ed25519 key for GitHub Actions **`deploy`** user only.

Placeholders:
- `<STATIC_IP>` — Lightsail static IPv4 (same as `<LIGHTSAIL_STATIC_IP>`)

---

## 1. Generate the deploy key locally (not on the server)

```bash
ssh-keygen -t ed25519 -f ~/.ssh/rodwork-deploy -C "deploy@github-actions"
```

Do **not** commit `~/.ssh/rodwork-deploy` or paste the private key into any repo file.  
This is **separate** from `id_ed25519`.

---

## 2. Copy the public key to the server (via `ubuntu` first)

```bash
ssh-copy-id -i ~/.ssh/rodwork-deploy.pub ubuntu@<STATIC_IP>
```

This temporarily places the public key in **`ubuntu`’s** `authorized_keys`. Next steps move it to the **`deploy`** user.

---

## 3. Create `deploy` and move the authorized key

On the server (SSH as `ubuntu` with `id_ed25519`):

```bash
sudo adduser deploy
sudo usermod -aG www-data deploy

sudo mkdir -p /home/deploy/.ssh
sudo chown deploy:deploy /home/deploy/.ssh
sudo chmod 700 /home/deploy/.ssh
```

Copy the **`rodwork-deploy.pub`** line from ubuntu’s `authorized_keys` into deploy’s (do not leave the Actions key as the only ubuntu login if you prefer; you may remove that line from ubuntu afterward):

```bash
# Example: append the same public key line you uploaded
sudo tee -a /home/deploy/.ssh/authorized_keys < /home/ubuntu/.ssh/authorized_keys
# Prefer editing so ONLY the rodwork-deploy.pub line is in deploy's file:
# sudo nano /home/deploy/.ssh/authorized_keys

sudo chown deploy:deploy /home/deploy/.ssh/authorized_keys
sudo chmod 600 /home/deploy/.ssh/authorized_keys
```

Verify as the Actions user:

```bash
ssh -i ~/.ssh/rodwork-deploy deploy@<STATIC_IP>
```

---

## 4. GitHub Actions secrets (`rodwork-backend` repository)

GitHub → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**:

| Secret name | Value |
|-------------|--------|
| `LIGHTSAIL_SSH_KEY` | Full contents of **private** key `~/.ssh/rodwork-deploy` (**never** the `.pub`) |
| `LIGHTSAIL_HOST` | `<STATIC_IP>` |
| `LIGHTSAIL_USER` | `deploy` |

Workflow: `.github/workflows/backend-deploy.yml` in **rodwork-backend**.

---

## 5. Limited sudo for PHP-FPM reload + queue worker restart

**PO must apply on the server** (system-level; Cursor does not SSH). Required so `scripts/deploy.sh` can reload FPM and restart the queue worker after each GitHub Actions deploy.

```bash
sudo visudo
```

Add **exactly** (replace any older FPM-only line):

```
deploy ALL=(ALL) NOPASSWD: /bin/systemctl reload php8.4-fpm, /bin/systemctl restart rodwork-queue
```

Save and exit. Verify (as `deploy`):

```bash
sudo -n systemctl reload php8.4-fpm
sudo -n systemctl restart rodwork-queue
```

---

## 6. Ownership and writable paths

```bash
sudo chown -R deploy:www-data /var/www/backend
sudo chmod -R 775 /var/www/backend/storage /var/www/backend/bootstrap/cache
```

Ensure `deploy` can `git pull` (HTTPS fine-scoped token or GitHub deploy key — never commit tokens).

---

## 7. Smoke check before first Actions deploy

As `deploy`:

```bash
cd /var/www/backend
php artisan --version
git status
git pull origin main
```

Then **Actions → backend-deploy → Run workflow** (or push to `main`).
