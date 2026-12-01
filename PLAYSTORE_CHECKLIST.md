# Google Play Store Upload Checklist (Rodwork)

Start on the **Internal testing** track. Do not promote to production until UAT (`UAT_FINAL.md`) is signed off.

---

## 1. Google Play Developer Account

- [ ] Create / access Google Play Console account
- [ ] Pay the **$25 one-time** registration fee
- [ ] Complete identity / organization verification if prompted
- [ ] Accept Play Developer Distribution Agreement

---

## 2. App identity

| Field | Value |
|-------|--------|
| App name | Rodwork |
| Package name | `com.rodworkapp` |
| Default language | English (Nigeria) or English (US) |
| App / game | App |
| Free / paid | Free |

---

## 3. Android App Bundle (.aab)

Release keystore is **local only** (gitignored):

- `app/android/app/rodwork-release.keystore`
- `app/android/keystore.properties` (from `keystore.properties.example`)

Build:

```bash
cd app/android
./gradlew bundleRelease
```

Artifact:

```
app/android/app/build/outputs/bundle/release/app-release.aab
```

- [ ] Bundle builds without errors
- [ ] Version code incremented for this upload
- [ ] Version name matches release notes (e.g. `1.0.0`)

---

## 4. Store listing

### Short description (≤ 80 characters)

Draft:

> Find trusted artisans near you. Call, review, and hire with confidence.

- [ ] Short description entered (≤ 80 chars)

### Full description (≤ 4000 characters)

Draft outline to paste and polish:

```
Rodwork connects customers with nearby artisans and service providers —
electricians, plumbers, and more — without managing jobs or payments for you.

For customers
• Search by service or speak naturally (voice search)
• See availability, coverage, ratings, and portfolio photos
• Call providers directly from the app
• Leave reviews and report issues
• Optionally share a temporary location pin after a call

For providers
• Go live with phone verification
• Set coverage radius and accepting-calls status
• Upload profile and portfolio photos
• Get notified when a customer calls
• Optional Premium and Boost visibility

Rodwork does not take job payments or mediate disputes. You talk and work
directly with the other party.

Privacy policy: https://rodworkapp.com/privacy
```

- [ ] Full description entered

### Graphics

- [ ] App icon **512×512** PNG
- [ ] Feature graphic **1024×500**
- [ ] At least **2** phone screenshots (capture from a real device during UAT)
- [ ] Optional: 7" / 10" tablet screenshots if you declare tablet support

### Privacy

- [ ] Privacy policy URL: `https://rodworkapp.com/privacy`
- [ ] Terms URL (if field available): `https://rodworkapp.com/terms`

---

## 5. Content rating

- [ ] Complete IARC questionnaire in Play Console
- [ ] Expect rating suitable for general audiences (no targetting children)
- [ ] Save rating certificate

---

## 6. Target audience & news apps

- [ ] Target age group: **18+** (or per legal advice)
- [ ] Confirm app is **not** primarily designed for children
- [ ] News app declaration: **No** (unless that changes)

---

## 7. Data safety form

Declare accurately based on product behavior:

| Data | Collected? | Shared? | Purpose |
|------|------------|---------|---------|
| Phone number | Yes | No (providers called get tel URI only via OS dialer flow) | Account / OTP |
| Approximate / precise location | Yes (with permission) | Temporary share tokens to chosen provider | Search, coverage, optional share |
| Photos (profile / portfolio) | Yes | Public profile URLs | Provider profile |
| App interactions / crash (if Sentry later) | Optional | Vendor | Stability |
| Payment info | Handled by Paystack; Rodwork stores references | Paystack | Premium / Boost |

- [ ] Data safety form completed
- [ ] Encryption in transit declared (HTTPS)
- [ ] Account deletion path described (in-app closure + support)

---

## 8. Internal testing track (start here)

1. Play Console → Rodwork → **Testing → Internal testing**
2. Create release → upload `.aab`
3. Add release notes (what changed)
4. Create email list of testers (PO + engineering)
5. Roll out to internal track
6. Testers join via opt-in link

- [ ] Internal release published
- [ ] At least one device installs from the track
- [ ] Smoke: login, search, call gate, provider go-live

**Do not** enable Production until:

- [ ] `UAT_FINAL.md` signed off
- [ ] Production API + Firebase + Paystack live keys verified
- [ ] Privacy/Terms live on `rodworkapp.com`

---

## 9. Pre-production blockers

- [ ] Production `API_BASE_URL=https://api.rodworkapp.com` baked into release build
- [ ] Firebase `google-services.json` / `GoogleService-Info.plist` for **production** project
- [ ] No debug logging of tokens/PII in release
- [ ] Paystack **live** keys only on server; app uses public key only if required client-side

---

## 10. After first internal install

Record:

- Build version / versionCode: __________
- Tester device: __________
- Issues found: __________
