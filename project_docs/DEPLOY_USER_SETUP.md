# Deploy User Setup (Lightsail — one-time)

**Audience:** Product Owner. Run these on the Lightsail host after Section G of `LIGHTSAIL_PROVISIONING_GUIDE.md` (code present under `/var/www/backend`).  
**Cursor never sees the private key.** Store it only in GitHub Actions secrets on **`rodwork-backend`**.

Placeholders:
- `<LIGHTSAIL_STATIC_IP>`
- Local key path examples use `~/.ssh/rodwork-deploy` (do not commit private keys)

---

## 1. Create the `deploy` user

On the server (as `ubuntu`):

```bash
sudo adduser deploy
sudo usermod -aG www-data deploy
```

---

## 2. SSH directory for `deploy`

```bash
sudo mkdir -p /home/deploy/.ssh
sudo chown deploy:deploy /home/deploy/.ssh
sudo chmod 700 /home/deploy/.ssh
```

---

## 3. Generate key pair on your **local** machine (not on the server)

```bash
ssh-keygen -t ed25519 -f ~/.ssh/rodwork-deploy -C "deploy@github-actions"
```

Do **not** commit `~/.ssh/rodwork-deploy` or paste it into any repo file.

---

## 4. Install the public key on the server

Preferred:

```bash
ssh-copy-id -i ~/.ssh/rodwork-deploy.pub deploy@<LIGHTSAIL_STATIC_IP>
```

Or manually append the **public** key contents to `/home/deploy/.ssh/authorized_keys`, then:

```bash
sudo chown deploy:deploy /home/deploy/.ssh/authorized_keys
sudo chmod 600 /home/deploy/.ssh/authorized_keys
```

Verify:

```bash
ssh -i ~/.ssh/rodwork-deploy deploy@<LIGHTSAIL_STATIC_IP>
```

---

## 5. GitHub Actions secrets (`rodwork-backend` repository)

GitHub → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**:

| Secret name | Value |
|-------------|--------|
| `LIGHTSAIL_SSH_KEY` | Full contents of **private** key `~/.ssh/rodwork-deploy` |
| `LIGHTSAIL_HOST` | `<LIGHTSAIL_STATIC_IP>` |
| `LIGHTSAIL_USER` | `deploy` |

Workflow file: `.github/workflows/backend-deploy.yml` in **rodwork-backend**.

---

## 6. Limited sudo for PHP-FPM reload

```bash
sudo visudo
```

Add exactly:

```
deploy ALL=(ALL) NOPASSWD: /bin/systemctl reload php8.3-fpm
```

Save and exit. Verify (as `deploy`):

```bash
sudo -n systemctl reload php8.3-fpm
```

---

## 7. Ownership and writable paths

```bash
sudo chown -R deploy:www-data /var/www/backend
sudo chmod -R 775 /var/www/backend/storage /var/www/backend/bootstrap/cache
```

Ensure `deploy` can `git pull` (repo remote credentials: deploy key, HTTPS with fine-scoped token, or SSH deploy key on the GitHub repo — configure separately; never commit tokens).

---

## 8. Smoke check before first Actions deploy

As `deploy`:

```bash
cd /var/www/backend
php artisan --version
git status
git pull origin main
```

Then trigger **Actions → backend-deploy → Run workflow** (or push to `main`).
