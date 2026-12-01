# Rodwork UAT Results — 2026-12-01

> **Regenerated 2026-12-01** to align with **M29** + **ROD-PO-UX-AMD-002** + **ROD-PO-RECOVERY-AMD-002**.  
> Prior `UAT_RESULTS_*` (including `UAT_RESULTS_2026-11-30.md`) are **historical** and must **not** be used for sign-off.  
> This file is a **fresh UAT baseline** — all rows `[PENDING]`. Completing a row is not a result claim until a tester marks PASS/FAIL on device.

Source checklist: `../UAT_FINAL.md`  
Status legend: `[PENDING]` → change to `[PASS]` or `[FAIL: reason]` while testing.  
PO authorisation: **D6** (Living Document).

---

## Phase 0: Pre-flight (DB)

- [PENDING] `SHOW COLUMNS FROM provider_profiles` confirms column `recovery_email_required_by` is **absent**

## Phase 1: Core Marketplace

- [PENDING] Customer signup (OTP via Termii) → successful login
- [PENDING] Search "electrician" → results show
- [PENDING] Search "welder" → empty state with friendly copy
- [PENDING] Voice search "Abeg find me wire man" → parses to Electrician
- [PENDING] Tap provider → see profile, services, reviews, portfolio
- [PENDING] Tap Call → OTP gate → tap Call again → dialer opens
- [PENDING] After a call, verify **NO** automatic pop-ups (no review prompt, no location-share prompt)
- [PENDING] Recent Contacts → manually Leave Review
- [PENDING] Recent Contacts → manually Share Location
- [PENDING] Leave 5-star review → visible on provider detail
- [PENDING] Report provider → admin sees in moderation queue

## Phase 2: Provider Operations

- [PENDING] Provider signup → phone OTP → skip email → go live
- [PENDING] No-email provider remains discoverable in search (Recovery AMD-002 — no deadline banner / no auto-suspend)
- [PENDING] Set coverage radius 10km (test indoors — should fall back)
- [PENDING] Toggle "Accepting Calls" on → shows as Available in search
- [PENDING] Toggle "Share Live Location" on → pings sent
- [PENDING] Close app → verify provider still appears in search
  (may not show "Live now" but IS callable)
- [PENDING] Edit profile (name, bio, recovery email) → changes apply
- [PENDING] Upload profile photo + 2 portfolio images → visible to customer
- [PENDING] Reply to review → visible on customer-facing detail

## Phase 2c: Recovery Email (AMD-002)

- [PENDING] Customer Account tab → set recovery email → verify with 6-digit code
- [PENDING] Provider Account tab → set/change recovery email → verify with 6-digit code

## Phase 2b: Multi-Service Provider

- [PENDING] Provider onboarding requires 1-5 service selection
- [PENDING] Provider selects "Electrician" only → appears in
  electrician search, NOT in plumber search
- [PENDING] Provider edits to add "Solar Installer" → appears in
  both searches
- [PENDING] Provider removes "Electrician" → only appears in solar
- [PENDING] Provider tries to select 6 services → blocked
- [PENDING] Provider tries to deselect all → blocked
- [PENDING] Seeded multi-service provider (Solar & Electric Pro)
  appears in both categories

## Phase 3: Push Notifications (M26c)

- [PENDING] Provider logs in → grants notification permission
- [PENDING] Background the provider app (do not force-quit)
- [PENDING] Customer calls provider
- [PENDING] Provider phone shows CYAN notification within 5 seconds
- [PENDING] Notification body is "A customer is calling you now." (no PII)
- [PENDING] Tap notification → app opens to Recent Contacts
- [PENDING] Force-quit the provider app. Call from customer. Verify NO
  notification arrives (documented OS limitation). Re-open app,
  background it, call from customer. Verify notification DOES arrive.

## Phase 4: Live Location Sharing

- [PENDING] After a call, from Recent Contacts → Share Location (30m) for that contact
- [PENDING] Modal stays visible with copyable tracking link
- [PENDING] Provider sees "Customer is waiting" card on Home
- [PENDING] Provider taps card → Google Maps opens with pin
- [PENDING] Customer revokes from Recent → provider no longer sees it

## Phase 5: Account Closure

- [PENDING] Customer requests closure with reason
- [PENDING] Logs in again → "Cancel Closure" banner appears
- [PENDING] Cancel closure → account restored
- [PENDING] Re-request closure → verify admin sees it in /closures

## Phase 6: Admin Panel

- [PENDING] Login as Super Admin
- [PENDING] View dashboard stats (customers, providers, revenue, reports)
- [PENDING] View pending closures
- [PENDING] Suspend a provider → disappears from search
- [PENDING] Reinstate provider → reappears
- [PENDING] Edit taxonomy → new category appears in customer app
- [PENDING] Create staff member → they can log in
- [PENDING] Reset staff password → verify they can log in with new password
- [PENDING] View pending reports → resolve (suspend or dismiss)

## Phase 7: Monetization

- [PENDING] Provider taps "Go Premium" → paystack test card → success
- [PENDING] Gold badge appears on provider profile
- [PENDING] Provider taps "Boost" → paystack test card → success
- [PENDING] Orange "Sponsored" badge appears on customer search
- [PENDING] Boost duration matches admin-configured plan (e.g., 30 days)
- [PENDING] Cancel closure in admin → doesn't conflict with Premium
- [PENDING] (If Payment IP restriction) whitelist current IP in Paystack
  dashboard OR skip test — document in notes

## Phase 8: Public Website

- [PENDING] Open website in mobile viewport (375px) → responsive
- [PENDING] Open on desktop → premium, credible
- [PENDING] Home, About, For Artisans, FAQ, Contact, Privacy, Terms work
- [PENDING] All CTAs functional (Get App shows "Coming Soon")

## Phase 9: Regression Checks

- [PENDING] Dark mode toggles without visual glitches
- [PENDING] Font scaling at 200% → no text clipping
- [PENDING] TalkBack/VoiceOver reads labels correctly
- [PENDING] Splash screen is Deep Blue with white logo
- [PENDING] Logout from Account → returns to Discover

## Phase 9b: Search Location Smoothness

- [PENDING] First search ever → prompts for location
- [PENDING] Search again (cache exists) → silent, no prompt
- [PENDING] App restart → cache persists → silent search
- [PENDING] Manual area override → persists → silent search
- [PENDING] Cache stale (>24h) → re-prompts
- [PENDING] Rapid search tap during hydration → button shows
  loading state, no race

---

## Sign-Off Section

- UAT completed on: __________
- Device: __________
- OS version: __________
- All critical items pass: [ ] Yes [ ] No
- Notes: __________

**Tester name:** __________  
**Signed off by (PO):** __________

---

## Results Summary

- Tester: __________
- Device / OS: __________
- Build / commit: __________
- Started: __________
- Finished: __________

| Status | Count |
|--------|-------|
| PASS |  |
| FAIL |  |
| PENDING | (all — baseline) |

**Overall: [ ] READY TO DEPLOY  [ ] BLOCKED**

Notes:

- 
