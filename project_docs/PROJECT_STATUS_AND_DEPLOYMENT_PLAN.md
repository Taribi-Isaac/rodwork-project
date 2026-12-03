# Rodwork — Project Status & Deployment Plan

> ⚠️ **LIVING DOCUMENT — DO NOT LET THIS DRIFT**
>
> This document must be updated IMMEDIATELY whenever:
> - A new feature ships
> - Architecture or infrastructure changes
> - Deployment steps evolve
> - A new team member joins (update contacts)
> - A known issue is fixed or discovered
>
> **Any AI coding agent (Cursor, Claude, Copilot, etc.) MUST update
> this document as part of any milestone that changes feature
> status, architecture, or deployment.**
>
> Last updated: 1 December 2026 | Milestone: M29

## 1. Project Overview
- **Product:** Rodwork — discovery and direct-connection marketplace for Nigerian artisans.
- **Company:** Raslordeck Limited
- **Domain:** rodworkapp.com (via Go54)
- **Status:** Pre-deployment, UAT in progress.

## Recent milestones

| Milestone | Summary | Evidence |
|-----------|---------|----------|
| **M29** | Remove intrusive post-call review/location prompts; verify background FCM handler | `app` commit `cf46ce0` (2026-12-01 13:10). PO decision **D1** ACCEPT M29 as latest shipped. Audit: [Readiness audit report](8e6982fb-f677-4fdf-a908-2112acd2da9e) |
| Legal | Legal Pages approved by PO, 1 Dec 2026 — content frozen; do not modify | PO decision (this commit); website Privacy/Terms untouched |
| M28.3b | Master continuity plan, UX amendment, UAT updates, archive stale docs | root `1b707d8` (2026-12-01 12:53) |
| M28.3a | Android 13+ permission flow, iOS entitlements, FCM token refresh / background handler | `app` `a49d765` |
| M28.2 | Recovery email Account tab + `/api/user/recovery-email`; call confirmation bottom sheet | `backend` `75c283c`, `app` `afdbf4d` |

**PO decisions recorded this update (docs/UAT artefacts only):**
- **D1** — ACCEPT M29 as latest shipped milestone (`app` `cf46ce0`, 1 Dec 2026 13:10).
- **D6** — AUTHORISE regeneration of `UAT_RESULTS_*` and stale `UAT_FINAL.md` lines to match current code (post-call prompts removed per UX-AMD-002; email countdown removed per Recovery AMD-002).

## 2. Current Status — Feature Matrix

### Core Marketplace (Initial Release — MVP)
| Feature | Status | Notes |
|---------|--------|-------|
| Guest discovery (text/voice/category) | ✅ | |
| Voice search (English + Pidgin) | ✅ | Device-native STT |
| Phone OTP login | ✅ | Termii (UAT pending) |
| Direct calling (Bottom sheet flow) | ✅ | OS dialer |
| Provider onboarding & multi-service | ✅ | Optional recovery email |
| Provider coverage & GPS | ✅ | Foreground only |
| Reviews & Reporting | ✅ | |
| Push notifications (Android/iOS) | ⚠️ | Killed-state OS limitation (see Known Issues). **iOS Push Entitlements manual Xcode steps still OPEN (IOS-PUSH)**. |
| Live-location sharing | ✅ | Manual from Recent |
| Account closure (30-day grace) | ✅ | |

### Monetization
| Feature | Status | Notes |
|---------|--------|-------|
| Paystack integration | ✅ | Test mode — live keys pending |
| Premium & Featured Ads | ✅ | Dynamic admin plans |
| Contextual Advertising | ❌ | Deferred (schema only) |

### Admin Panel & Website
| Feature | Status | Notes |
|---------|--------|-------|
| Admin Moderation, RBAC, Plans | ✅ | |
| Public Website | ✅ | Premium, conversion-focused |
| Legal Pages | ✅ | Legal Pages: APPROVED (PO, 1 Dec 2026) — do not modify |

## Admin Implementation Status

**Audit date:** 2026-12-02
**Scope:** admin/src + admin API group (read-only audit)

| ID | Feature | Classification | Status |
|---|---|---|---|
| P-01 | Settings / admin password change | LAUNCH-BLOCKER | ✅ Backend done (208ae3d), frontend done but build fix pending |
| P-02 | settings.manage permission seeded | BUG | ✅ Fixed (208ae3d) |
| P-03 | Role create/edit/delete + permission matrix | LAUNCH-BLOCKER | ✅ Backend done (835f39c), frontend pending |
| P-04 | Step-up re-authentication | UNCLEAR | ⏸ Deferred to Phase 6 hardening |
| P-05 | Audit history UI | UNCLEAR | ⏸ Deferred UI; audit writes verified in P-03 |
| P-06 | Settings breadth (privacy thresholds, feature flags) | UNCLEAR | ⏸ Post-launch; MVP = password only |
| P-07 | Contextual Ads admin | POST-LAUNCH | ⏸ Already deferred per AMD-002 |

**Process note:** Cloudflare Pages builds run `tsc -b` and will fail on TypeScript type errors even if Vitest passes. Always run `npm run typecheck` in `admin/` before pushing. Cursor must report the Cloudflare build result (pass/fail), not just the push.

## 3. Known Issues & Deferred Work
1. **Killed-State Push Notifications:** If a user force-quits the app (swipes away from recents), standard OS behavior blocks FCM push notifications. To bypass this post-launch, we must implement high-priority data-only payloads or VoIP services (Twilio/Agora). For MVP, notifications only deliver if the app is in the foreground or background (not force-quit). **No VoIP/CallKit work in MVP (explicit PO rule).**
2. **Contextual Ads:** Deferred for post-launch.
3. **iOS Build / IOS-PUSH:** Xcode manual steps for Push Entitlements required before TestFlight — still **OPEN**.
4. **Legal:** Legal Pages APPROVED (PO, 1 Dec 2026) — content frozen; do not modify.

## Known P2
1. **DL-CALL** — `rodwork://call/{id}` deep-link to CallGate is not wired (missing iOS URL scheme + React Navigation Linking map). CallGate remains fallback-only per UX-AMD-001; deferred post-launch.
2. **PendingReviewHost inert** — host still mounted but no callers enqueue reviews after M29; clean up before next release.

## Verification blockers (from audit)

P0/P1 items from readiness audit A7 (2026-12-01). Status remains OPEN until evidenced or PO-waived in writing.

| ID | Description | Evidence required | Status | Severity |
|----|-------------|-------------------|--------|----------|
| TP-TERMII | Prod Termii key + sender ID + 1 OTP to PO phone | Delivery log / SMS received | OPEN | P0 |
| TP-RESEND | SPF/DKIM/DMARC + 1 test email | DNS + inbox proof | OPEN | P0 |
| TP-PAYSTACK | Live keys or written test-mode waiver + 1 charge | Keys/waiver + charge | OPEN | P0 |
| TP-FCM | Prod/promoted Firebase + APNs .p8 + `diagnose-fcm.sh` | Script output + console | OPEN | P0 |
| TP-AWS | Lightsail account + SSH keys + instance | Provisioning | OPEN | P0 |
| TP-CF | Cloudflare account + `rodworkapp.com` + nameservers | Provisioning | OPEN | P0 |
| G1 | Eligibility | Device/staging proof | OPEN | P0 |
| G2 | Concurrency/replay | Device/staging proof | OPEN | P0 |
| G3 | Native dialler | Device/staging proof | OPEN | P0 |
| G4 | OTP context return | Device/staging proof | OPEN | P0 |
| G5 | Location consistency | Device/staging proof | OPEN | P0 |
| G6 | Events/privacy | Device/staging proof | OPEN | P1 |
| EO-05 | Server↔dialler race | Mobile evidence | OPEN | P1 |
| UAT-ALL | `UAT_FINAL.md` execution | Checked dated `UAT_RESULTS_*.md` | OPEN | P0 |
| SCR-DEP | `scripts/deployment-ready.sh` | Present; no PASS artifact against prod env | OPEN | P1 |
| SCR-FCM | `backend/scripts/diagnose-fcm.sh` | Present; no evidenced successful prod run | OPEN | P0 |
| IOS-PUSH | Xcode Push Entitlements manual steps | Build/TestFlight proof | OPEN | P1 |

**Note:** R35/R36 synthetic checks do **not** close any production gate.

**Doc drift (recorded here only; amendments remain authority — do not edit PRD/SOT/Arch to “fix” them):**
- Arch/PRD still say live-location deferred in places → superseded by Revenue AMD-001 + matrix ✅.
- SOT RD-26 provider email required → superseded by Recovery AMD-002 (optional).
- Living Doc previously said M28.3b → reconciled to M29 (D1).

## Domain alignment (M29)

- **Approved production domain:** `rodworkapp.com` only (`api.` / `admin.` / apex).
- **Commit A (P0/P1 shipped + config) fixed:**
  1. `app/src/config/production.ts` — `PRODUCTION_API_FALLBACK` → `https://api.rodworkapp.com`
  2. `app/src/lib/locationShare.ts` — tracking links → `https://rodworkapp.com/track/...`
  3. `app/.env.production` — `API_BASE_URL` → `https://api.rodworkapp.com` (file is **gitignored**; tracked `app/.env.production.example` already used `rodworkapp.com`)
  4. `backend/config/mail.php` — default from-address → `noreply@rodworkapp.com`
- **Commit B (this change set):** seeder + test fixtures + idempotent admin/staff email migration (`@rodwork.com` → `@rodworkapp.com`). Migration file only — **not** run in this task.
- **`rodwork://` deep-link scheme:** intentionally retained (not a DNS domain); do not rename without PO decision.

## Production incidents (ops)

### laravel.log permission incident (2026-12-03)

- **Symptom:** Admin SPA saw CORS failures on `/api/admin/login` and `/api/admin/staff/{id}/reset-password`; underlying responses were **HTTP 500** with generic `server_error` (`APP_DEBUG=false`).
- **Root cause:** `storage/logs/laravel.log` (or parent dirs) not writable by `www-data` / PHP-FPM after ownership changes — logging/exception handling failed mid-request.
- **Fix (manual on server):** restore writable storage — `chown deploy:www-data`, `chmod -R 775 storage`, files `664` via `find … -type f -exec chmod 664`.
- **Diagnostic lesson:** Browser CORS errors can be a **symptom** of a 500 with missing CORS headers on the error path. Always `curl -i` the API directly; if the body is a generic envelope, read `sudo tail` of `storage/logs/laravel.log`. Do not treat CORS config as the first fix. `__intl_check` / FPM extension probes are separate from permission failures.

### PHP-FPM `intl` / conf.d include

- **Requirement:** `/etc/php/8.4/fpm/php.ini` must contain `include = /etc/php/8.4/fpm/conf.d/*.ini` so packaged extensions (including **intl**) load under FPM (CLI can succeed while FPM fails).
- **Hardening:** `scripts/server-setup.sh` installs `php8.4-intl` and appends the include line if missing, then reloads FPM. Verify with `GET /api/__intl_check` → `{"intl":true}`.

## Production Readiness checklist (app server)

| Item | Status | Notes |
|------|--------|-------|
| Queue worker systemd unit | ⏸ PO manual | `scripts/queue-worker.service` → `rodwork-queue.service`; enable after review |
| Cron scheduler | ⏸ PO manual | `* * * * * cd /var/www/backend && php8.4 artisan schedule:run` |
| Logrotate (`storage/logs`) | 📄 Scripted | daily / 14 days / compress via `server-setup.sh` |
| App backup (`.env` + `storage/app`) | ⏸ PO manual | `scripts/backup.sh`; 7-day retention; cron documented |
| Uptime monitor | ⏸ PO manual | UptimeRobot on `https://api.rodworkapp.com/api/health` |
| FPM conf.d include + intl | 📄 Scripted | server-setup hardening |
| Storage perms after chown | 📄 Scripted | 775 dirs / 664 files under `storage/` |

See `../DEPLOYMENT_LIGHTSAIL.md` → **Operational Hardening**.

## Deployment caveats

- **Build reproducibility:** `app/.env.production` is gitignored; the production AAB build machine must have `API_BASE_URL=https://api.rodworkapp.com`. Phase 4 mobile build checklist must verify this before building.
- **Nested-repo rollback:** Domain fix Commit A landed as 3 commits across `app`, `backend`, and root (`d34e4a2`, `e07556a`, `085d980`). A rollback of “the domain fix” must revert **all three**. Commit B similarly spans `backend`, `admin`, and root Living Doc — revert all related commits together.
- **Migration `down()`:** Admin/staff email alignment migration (`2026_12_01_150000_update_admin_staff_emails_to_rodworkapp`) `down()` is intentionally a **no-op**; manual SQL is required to revert.
- **`google-services.json`:** provided at build time via secure channel; not committed.
- **Firebase API key restrictions** must be verified before Phase 6 public launch (see Known Security Items + `FIREBASE_KEY_RESTRICTION_GUIDE.md`).
- **PHP 8.4 is required** (lock file depends on Symfony 8.1 + `lcobucci/jwt` 5.7). Do not downgrade to 8.3 without regenerating the lock file.

## Known Security Items

1. **`google-services.json` in git history**
   - Committed in `app` `735886d` (2026-11-28); removed from tree in `9b064bd` (2026-12-01); **still present in git history**.
   - **Mitigation:** API key restricted in Google Cloud Console (Android package name + SHA-1 + Firebase APIs only). Key **not** rotated to avoid breaking the current UAT-passed build.
   - **Repo visibility:** **public** (keep for now). Repos go private after CI/CD is established and secrets are rotated (PO decision, deferred). Firebase restriction + security rules audit: **PO applies in parallel** in Google Cloud Console (Cursor documents only — see `FIREBASE_KEY_RESTRICTION_GUIDE.md`). Restriction/audit completion dates: **`<PO TO APPLY>`**.
   - If still public at Phase 6 prep: **key rotation + rebuild + re-UAT** before public launch.

## Deferred: Repo visibility

Repos remain **public** until CI/CD is established; Firebase restriction applied in parallel; secrets rotated before Phase 6. Making repos private is deferred until after the first successful GitHub Actions deploy path is stable.

## Lightsail Provisioning (actual console)

- **Runbook (rewritten to match console):** `../DEPLOYMENT_LIGHTSAIL.md` (Sections A–K). Companion: `LIGHTSAIL_PROVISIONING_GUIDE.md`, `DEPLOY_USER_SETUP.md`.
- **Region:** Stockholm (`eu-north-1` / `eu-north-1a`) — instance live.
- **Database:** **F1** managed Lightsail MySQL (private mode) — live; endpoint reachable only from the instance.
- **SSH key strategy:** import existing `id_ed25519.pub` for **`ubuntu`**; generate separate `rodwork-deploy` ed25519 for GitHub Actions **`deploy`** user.
- **DNS sequence:** Cloudflare add site → Go54 nameservers → Cloudflare `api` A → `13.48.73.224` → then Certbot.
- **Workflow:** `backend-deploy.yml` has no region-specific assumptions (path `/var/www/backend`, PHP 8.4-FPM reload only).

## CI/CD & Deployment Plan

- **Backend live** at `https://api.rodworkapp.com` (HTTP currently; TLS pending DNS). PHP 8.4 + FPM. Managed Lightsail MySQL (private mode). Health check green (`GET /api/health` → 200). Instance `13.48.73.224` (Stockholm).
- **Runtime:** Native Nginx + PHP 8.4-FPM (+ managed MySQL) on AWS Lightsail (Decision 1a) — not Docker-in-prod for API.
- **Deploy path:** GitHub Actions on **`rodwork-backend`** (`.github/workflows/backend-deploy.yml`) → SSH → `git pull` + `composer install` + `php artisan migrate --force` + `optimize` + `queue:restart` + `systemctl reload php8.4-fpm` + `up`.
- **Auth:** Deploy user + SSH key in GitHub Secrets (`LIGHTSAIL_SSH_KEY`, `LIGHTSAIL_HOST`, `LIGHTSAIL_USER`). Cursor never sees the private key (Decision 2b).
- **PO runbooks:** `LIGHTSAIL_PROVISIONING_GUIDE.md`, `DEPLOY_USER_SETUP.md`, `../DEPLOYMENT_LIGHTSAIL.md`.
- **Secrets rotation** and **private repos** deferred until CI/CD is stable.
- **Phase 6 checklist (if still public):** Rotate Firebase API key + rebuild AAB + re-run push UAT before public launch.
- **Deploy failure recovery:** if the GitHub Actions job fails after `php artisan down`, run `php artisan up` on the server, fix the issue, then re-run the workflow.
- **Destructive migration policy:** any migration that drops columns/tables or rewrites data requires PO review before merge to `main`. The auto-pipeline runs `migrate --force`; branch protection must enforce review for migration commits.
- **Rollback note (optional, post-MVP):** a failed deploy may require `git reset --hard HEAD~1` + re-run workflow; not automated in MVP.

## Next steps for Phase 2

1. Cloudflare DNS: `api.rodworkapp.com` → `13.48.73.224`
2. Certbot TLS for `api.rodworkapp.com`
3. First GitHub Actions deploy (push or `workflow_dispatch` when PO ready — **do not push workflow-only commits until secrets + sudoers are ready**)
4. Third-party verification (Termii / Resend / Paystack / FCM)

## Deploy window & waivers

| Date | Waiver | Scope | Authorised by | Recorded by |
|------|--------|-------|---------------|-------------|
| 1 December 2026 | Paystack test-mode granted for Phase 2/UAT; live keys required before Phase 6 public launch | Phase 2 third-party verification + Phase 5 UAT | Product Owner, Raslordeck Limited | Cursor |

## 4. Architecture & Tech Stack
### Backend
- Laravel 13 (PHP 8.4), MySQL 8.0, Redis (Queues/Cache).
- Hosted on AWS Lightsail (Stockholm; API live, TLS pending DNS).
- APIs: Paystack, Termii, Resend, Firebase (FCM).

### Mobile
- React Native 0.88.1 (Bare Workflow), TypeScript.
- State: React Context (Auth, Theme, Location).

### Domains & DNS
| Record | Type | Value |
|--------|------|-------|
| rodworkapp.com | CNAME | Cloudflare Pages |
| api.rodworkapp.com | A | Lightsail IP |
| admin.rodworkapp.com | CNAME | Cloudflare Pages |

## 5. Production Deployment Plan
**Correct Sequence:** Backend -> Third-Party -> Frontends -> Mobile -> UAT -> Launch.
*(See DEPLOYMENT_SEQUENCE.md for the full 23-step process.)*

## 6. Onboarding Quick-Start
### Key Entry Points to Read First
1. `PROJECT_STATUS_AND_DEPLOYMENT_PLAN.md` (this file)
2. `PRODUCT REQUIREMENTS DOCUMENT _ REVISED DRAFT VERSION 1.1.md`
3. `RODWORK _ BUSINESS SOURCE OF TRUTH _ REVIEW DRAFT v1.md`
4. All `ROD-PO-*-AMD-*.md` files (amendments override original docs).

### Local Setup
- Run `npm run android:device` for mobile.
- Requires `adb reverse tcp:8000 tcp:8000` for physical devices.
- MAMP MySQL runs on port 8889 locally, port 3306 in production.

## 7. Critical Business Rules (Do Not Break)
1. **Artisan-First:** Plain language, ≥48dp touch targets, no raw server errors.
2. **Security:** No raw phone numbers to customers. Tokens only in Keychain. Rate limits on OTP/Calls. Stripped EXIF on photos.
3. **Marketplace Fairness:** Premium does NOT boost organic rank. Sponsored items must be labelled. Reviews require a valid contact reference.
4. **Privacy:** 30-day account closure grace. Location sharing is opt-in and expires.

## 8. Documentation Maintenance
- Always update this file if you change architecture, features, or deployment steps.
- UAT checklist: `../UAT_FINAL.md` (repo root). Fresh results baseline: `UAT_RESULTS_2026-12-01.md` (this folder). Prior `../UAT_RESULTS_2026-11-30.md` is historical only.
