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
> Last updated: 1 December 2026 | Milestone: M28.3b

## 1. Project Overview
- **Product:** Rodwork — discovery and direct-connection marketplace for Nigerian artisans.
- **Company:** Raslordeck Limited
- **Domain:** rodworkapp.com (via Go54)
- **Status:** Pre-deployment, UAT in progress.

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
| Push notifications (Android/iOS) | ⚠️ | See "Known Issues" |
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
| Legal Pages | ⚠️ | Placeholders — legal review pending |

## 3. Known Issues & Deferred Work
1. **Killed-State Push Notifications:** If a user force-quits the app (swipes away from recents), standard OS behavior blocks FCM push notifications. To bypass this post-launch, we must implement high-priority data-only payloads or VoIP services (Twilio/Agora). For MVP, notifications only deliver if the app is in the foreground or background (not force-quit).
2. **Contextual Ads:** Deferred for post-launch.
3. **iOS Build:** Xcode manual steps for Push Entitlements required before TestFlight.
4. **Legal:** Privacy/Terms require legal review.

## 4. Architecture & Tech Stack
### Backend
- Laravel 13 (PHP 8.3), MySQL 8.0, Redis (Queues/Cache).
- Hosted on AWS Lightsail (planned).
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
