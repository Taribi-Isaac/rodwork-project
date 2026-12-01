> ⚠️ HISTORICAL — Kept for audit trail. Do not use as source of truth.

# Rodwork Audit — M25a

**Date:** 27 November 2026  
**Scope:** backend, app (mobile), admin, website  
**Mode:** read-only inventory + critical fixes applied in this milestone

## Executive Summary

| Area | Status |
|------|--------|
| Tracked secrets (`.env`, release keystores, live API keys) | **None found** |
| Dependency CRITICAL/HIGH | **None remaining** after Symfony patch update (backend) |
| npm audit (app / admin / website) | **0** vulnerabilities |
| `.gitignore` gaps for `.env.staging` | **Fixed** in all four trees |
| Test suites | Backend **192 passed**. Mobile Jest **125 passed** (29 suites). Admin Vitest **9 passed**. Docker Desktop **not installed** on this Mac, so `./scripts/staging-up.sh` could not be live-started here (compose files + scripts are ready). |
| Hardcoded `192.168.1.*` | Examples/docs/tests only (not production config) |
| Notable non-blocking | RN `android/app/debug.keystore` is tracked (standard RN debug key; release keystore remains gitignored) |

**Critical fixes applied**

1. Updated `symfony/http-kernel`, `symfony/mailer`, `symfony/routing` (and related) — `composer audit` now reports **No security vulnerability advisories found**.
2. Added `.env.staging` (and related) ignore rules to backend / app / admin / website `.gitignore` files.
3. Connection diagnostics + docs (Part A) to reduce recurring “couldn't connect” failures.

**Not auto-fixed (reported only)**

- No `git filter-repo` needed (no production secrets tracked).
- Parent monorepo `.gitignore` still excludes `app/`, `backend/`, `admin/` from the root git tree; those remain separate remotes. Root `.github/workflows/staging-build.yml` is the CI template for a combined checkout / future monorepo mirror.

---

## backend

### 3a) Secrets scan

- Tracked `.env` / `*.keystore` / `*.jks`: **none**
- Grep `sk_live_|pk_live_|AKIA|AIza` under `app/` / `config/`: **none**

### 3b) Dependency health (`composer audit`)

- Before patch: 5 advisories on Symfony packages (http-kernel, mailer×2, routing×2); severity field blank / not CRITICAL-labelled but treated as high priority.
- After `composer update` of affected Symfony packages: **0 advisories**.

### 3c) Code hygiene

- `console.*` in `src/`: N/A (PHP)
- `TODO|FIXME|HACK` in `app/`: **0**
- Hardcoded URLs outside config: Paystack base `https://api.paystack.co` in `PaystackService` (expected)
- Hardcoded `192.168.1.`: **none** in code

### 3d) Build / test status

- `FcmTokenTest` + expiry filter: **5 passed**.
- Full `php artisan test` re-run during M25 verification.

### 3e) `.gitignore`

- Had: `node_modules`, `vendor`, `.env`
- Added: `.env.staging` (+ keep `!.env.staging.example`)

---

## app (mobile)

### 3a) Secrets scan

- Tracked: `android/app/debug.keystore` only (debug; release keystore gitignored)
- Live key greps: **none** (Firebase placeholders use non-`AIza` stubs)

### 3b) Dependency health (`npm audit`)

- CRITICAL: **0**, HIGH: **0**, MEDIUM: **0**, total: **0**

### 3c) Code hygiene

- `console.log/error/warn` in `src/` (excl. tests): **~9** (includes intentional `[api.dev]` diagnostics)
- `TODO|FIXME|HACK`: **1** (production API URL TODO in `api.ts`)
- Hardcoded URLs: public track link `https://rodworkapp.com/track/...`, Google Maps search URLs
- Hardcoded `192.168.1.`: comments / example / unit test only

### 3d) Build / test status

- Jest suite expected green with Firebase mocks in `jest.setup.js`.

### 3e) `.gitignore`

- Had: `node_modules`, `.env*`, `*.keystore` (with `!debug.keystore`)
- Added: explicit `.env.staging` / `!.env.staging.example`

---

## admin

### 3a) Secrets scan

- Tracked secrets: **none**
- Live key greps: **none**

### 3b) Dependency health (`npm audit`)

- CRITICAL: **0**, HIGH: **0**, MEDIUM: **0**, total: **0**

### 3c) Code hygiene

- `console.*` in `src/`: **0**
- `TODO|FIXME|HACK`: **0**
- Hardcoded URLs: SVG xmlns noise only
- Hardcoded `192.168.1.`: **none**

### 3d) Build / test status

- Vitest: historically **9** passed (re-run in M25 verification).

### 3e) `.gitignore`

- Had: `node_modules`
- Added: `.env`, `.env.staging`, keystore/jks patterns

---

## website

### 3a) Secrets scan

- Tracked secrets: **none**
- Live key greps: **none**

### 3b) Dependency health (`npm audit`)

- CRITICAL: **0**, HIGH: **0**, MEDIUM: **0**, total: **0**

### 3c) Code hygiene

- `console.*` / TODO counts: **0** material findings in `src/`
- Hardcoded URLs: asset SVG xmlns only
- Hardcoded `192.168.1.`: **none**

### 3d) Build / test status

- Website has no dedicated unit suite in this milestone; build health covered by Vite project separately.

### 3e) `.gitignore`

- Had: `node_modules`
- Added: `.env`, `.env.staging`, `vendor/`, keystore/jks patterns

---

## Staging & Firebase foundation (cross-cutting)

- `backend/docker-compose.staging.yml` + `docker/staging/Dockerfile` + nginx config
- `scripts/staging-up.sh` / `scripts/staging-down.sh`
- Env templates: `*.env.staging.example` for backend/app/admin/website
- CI template: `.github/workflows/staging-build.yml`
- FCM: `kreait/firebase-php`, `FirebaseNotificationService`, `POST /api/user/fcm-token`, `users.fcm_token`, mobile `@react-native-firebase/*` + placeholders (send triggers deferred to M26)
