# Google Cloud Console — API Key Restriction Guide

**Purpose:** Restrict the Android API key from Firebase / `google-services.json` without rotating it (rotation would break the current UAT-passed build).

**Related:** Living Doc → Known Security Items (`google-services.json` history in `735886d` / `9b064bd`).

**Rodwork mobile Firebase usage today:** `@react-native-firebase/app` + `@react-native-firebase/messaging` (FCM). Do **not** enable unused product APIs “just in case.”

---

## Steps

1. Open [Google Cloud Console](https://console.cloud.google.com/) and select the Firebase / GCP project that backs Rodwork Android (same project as `google-services.json`).
2. Go to **APIs & Services** → **Credentials**.
3. Under **API keys**, find the Android key auto-created by Firebase (often named like “Android key (auto created by Firebase)” or similar). Open **Edit**.
4. **Application restrictions**
   - Select **Android apps**.
   - **Add an item**:
     - **Package name:** `com.rodworkapp` (must match the app `applicationId` / bundle id used in builds).
     - **SHA-1 certificate fingerprint:** the debug and/or release keystore SHA-1 used for the builds under test (add both if UAT uses debug and production will use release).
5. **API restrictions**
   - Select **Restrict key**.
   - Allow **only** the Firebase / Google APIs this app actually uses. For current Rodwork mobile (FCM messaging), typically include FCM-related APIs Firebase documents for Android messaging (e.g. Firebase Cloud Messaging API / related Firebase Installations as required by the SDK).  
   - Do **not** add Firestore, Firebase Auth, or other unused APIs unless the app later depends on them.
6. **Save**.

---

## Important notes

- **Do not delete the key entry** — Firebase may recreate a key with a different name; prefer restrict-in-place.
- **Do not rotate** the key for this mitigation path (PO decision: avoid breaking current UAT build). Rotation is reserved for “repo becomes public” or a deliberate Phase 6 rebuild + re-UAT.
- **After restriction:** verify push notifications still work on a physical test device. Over-restricting APIs or a wrong package/SHA-1 can silently break FCM.
- **Repo visibility:** assumed private — **PO to confirm**. If public, rotate + rebuild + re-UAT before Phase 6 launch.

---

## Checklist before Phase 6 public launch

- [ ] Application restriction: Android package `com.rodworkapp` + correct release SHA-1
- [ ] API restriction: Firebase/FCM APIs only (no unused products)
- [ ] Device smoke test: background incoming-call push still delivers
- [ ] PO confirmation of repo visibility (private vs public)
- [ ] If public: rotate key, rebuild AAB, re-run critical UAT paths
