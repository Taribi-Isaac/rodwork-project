# Firebase Production Setup (FCM Push)

Prepare production Firebase credentials **without** committing secrets. Use this when the PO starts the live deploy window.

---

## 1. Firebase Console

1. Open [Firebase Console](https://console.firebase.google.com/)
2. Select the **production** Rodwork project (or create one dedicated to prod)
3. Project settings → **Service accounts**
4. Generate a new private key → downloads a JSON file
5. Keep the JSON offline (password manager / secure vault) — **never commit it**

Also confirm:

- [ ] Android app `com.rodworkapp` registered → download production `google-services.json`
- [ ] iOS app registered (when shipping iOS) → `GoogleService-Info.plist`
- [ ] Cloud Messaging API enabled for the project

---

## 2. Place credentials on the API server

On the Lightsail API host (paths from `DEPLOYMENT_LIGHTSAIL.md`):

```bash
# Example — copy from your laptop over SCP (do this once, privately)
scp -i ~/.ssh/rodwork_lightsail ./rodwork-prod-firebase.json \
  ubuntu@<STATIC_IP>:/var/www/rodwork/backend/storage/firebase-credentials.json

ssh -i ~/.ssh/rodwork_lightsail ubuntu@<STATIC_IP>
chmod 600 /var/www/rodwork/backend/storage/firebase-credentials.json
```

Expected path:

```
backend/storage/firebase-credentials.json
```

---

## 3. Git ignore (already required)

Ensure these patterns exist in `backend/.gitignore`:

```
/storage/firebase-credentials.json
firebase-credentials.json
*-firebase-adminsdk-*.json
```

Never add the service account JSON to git, Slack, or screenshots.

---

## 4. Backend `.env` (production)

Either embed fields from the JSON **or** point at the file (depending on how the app boots Kreait / Firebase):

```bash
FIREBASE_PROJECT_ID=your-prod-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-...@your-prod-project.iam.gserviceaccount.com
# Private key: paste with escaped newlines OR load from file in deploy scripts
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

Optional path helper (if wired in config):

```bash
FIREBASE_CREDENTIALS=/var/www/rodwork/backend/storage/firebase-credentials.json
```

Then:

```bash
cd /var/www/rodwork/backend
php artisan config:cache
php artisan queue:restart
sudo supervisorctl restart rodwork-worker:*
```

---

## 5. Mobile production Firebase files

- Android release builds must ship production `google-services.json`
- Do not commit service-account JSON into the mobile repo
- Client config files (`google-services.json`, `GoogleService-Info.plist`) are OK in private repos if they are **client** configs — still prefer environment-specific files and avoid mixing staging/prod

---

## 6. Verify FCM sends

1. Provider logs into a **release/internal** build and grants notification permission
2. Confirm an FCM device token is stored (`POST /api/user/fcm-token`)
3. From another account, trigger a call to that provider
4. Expect cyan notification: **"A customer is calling you now."** (no PII)
5. Check API logs / queue worker for FCM send success (not `invalid_credentials`)

Optional artisan/tinker smoke (only on server, never log the key):

```bash
php artisan tinker
# Use existing notification/FCM service to send a test to a known token
```

---

## 7. Rotation / incident

- If the private key leaks: revoke the service account key in Firebase Console immediately, generate a new key, update server `.env` / JSON, `config:cache`, restart workers
- Rotate keys on a schedule (e.g. annually) even without incidents

---

## Checklist

- [ ] Prod Firebase project created
- [ ] Service account JSON stored only on server + vault
- [ ] `storage/firebase-credentials.json` gitignored
- [ ] `.env` Firebase vars set on Lightsail
- [ ] Worker restarted
- [ ] End-to-end call → push verified on a physical device
