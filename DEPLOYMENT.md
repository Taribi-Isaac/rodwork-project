# Rodwork Deployment Guide

## Backend (Laravel API)

### Requirements

- PHP **8.3+** (8.4 OK)
- Extensions: `bcmath`, `ctype`, `curl`, `dom`, `fileinfo`, `json`, `mbstring`, `openssl`, `pdo_mysql`, `redis` (recommended), `tokenizer`, `xml`, `zip`
- MySQL 8+ (or managed equivalent)
- Redis (recommended for `CACHE_STORE=redis`)
- Composer 2.x

### Environment

1. Copy `.env.production.example` → `.env` on the server.
2. Set `APP_KEY` with `php artisan key:generate`.
3. Fill DB, Redis, mail, and S3/Spaces placeholders (never commit real secrets).
4. Set `APP_URL` to the public API URL and `SANCTUM_STATEFUL_DOMAINS` for the admin host if using cookie SPA auth.

### Deploy sequence

```bash
cd backend
composer install --no-dev --optimize-autoloader
php artisan migrate --force
php artisan db:seed --class=PermissionSeeder --force
php artisan db:seed --class=AdminUserSeeder --force   # first deploy only; change admin password immediately
php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan queue:restart   # if using queue workers
```

Serve via PHP-FPM + Nginx (or equivalent). Point the document root at `backend/public`.

---

## Admin Panel (Vite / React)

### Build

```bash
cd admin
npm ci
npm run build
```

- **Build command:** `npm run build`
- **Output directory:** `dist`
- Set API base URL via your host’s env (admin uses `/api` proxy or configure `VITE_` / reverse-proxy to the Laravel API).

### Vercel

1. Import the `admin` directory as the project root (or set Root Directory to `admin`).
2. Build Command: `npm run build`
3. Output Directory: `dist`
4. Add rewrite/proxy so `/api/*` reaches the Laravel API, **or** configure the admin API client for the absolute API origin.

### Netlify

1. Base directory: `admin`
2. Build command: `npm run build`
3. Publish directory: `admin/dist`
4. Add redirects/proxy for `/api/*` to the production API if needed.

---

## Mobile — Android (Google Play Internal Testing)

### Prerequisites (local)

1. Keystore generated at `app/android/app/rodwork-release.keystore` (gitignored).
2. Copy `app/android/keystore.properties.example` → `app/android/keystore.properties` and set passwords (gitignored).
3. Package ID: `com.rodworkapp`

### Build the App Bundle

```bash
cd app/android
./gradlew bundleRelease
```

Artifact:

`app/android/app/build/outputs/bundle/release/app-release.aab`

### Upload to Play Console

1. Open [Google Play Console](https://play.google.com/console) → create/select the Rodwork app (`com.rodworkapp`).
2. **Testing → Internal testing → Create new release**.
3. Upload `app-release.aab`.
4. Add release notes, review, and roll out to internal testers.
5. Keep the keystore + passwords in a secure vault; losing them blocks updates to the same listing.

---

## Mobile — iOS (TestFlight prep)

Bundle ID is configured as `com.rodworkapp` (aligned with Android). Location is **when-in-use only**; do **not** enable background `location` in `UIBackgroundModes` until product explicitly requires it.

### Xcode steps (manual — requires Apple Developer credentials)

1. Open `app/ios/RodworkApp.xcworkspace` in Xcode (not `.xcodeproj` if CocoaPods are used).
2. Select the **RodworkApp** target → **Signing & Capabilities**.
3. Choose your Team; ensure Bundle Identifier is `com.rodworkapp`.
4. Create/select an App Store Connect app with the same bundle ID.
5. Set scheme to **Release**, destination **Any iOS Device (arm64)**.
6. **Product → Archive**.
7. In Organizer: **Distribute App → App Store Connect → Upload**.
8. In App Store Connect → TestFlight, wait for processing, then add internal testers.

Do not run unsigned `xcodebuild` archive/upload without certificates and an App Store Connect API key or interactive Xcode session.

---

## Post-deploy checks

- `GET /api/health` returns OK.
- Admin login works against production API.
- Mobile points at production API base URL (no local MAMP host).
- Confirm discovery, OTP, and call-authorize rate limits behave under load.

---

## Branch Protection

Enable these rules on `main` (GitHub → Settings → Branches → Add rule) before production cutover:

1. **Require a pull request before merging** — at least **1 approving review**.
2. **Require status checks to pass before merging** — select the checks from `.github/workflows/staging-build.yml` (`Backend staging stack + tests`, `Mobile Jest`, `Admin Vitest`).
3. **Require branches to be up to date before merging**.
4. **Do not allow force pushes**.
5. **Do not allow deletions**.

Optional but recommended: require conversation resolution before merge, and restrict who can push to matching branches.

Local staging stack (zero cloud cost):

```bash
cp backend/.env.staging.example backend/.env.staging
./scripts/staging-up.sh
./scripts/staging-down.sh   # preserves MySQL volume
```
