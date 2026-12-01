# Rodwork UAT Results — 2026-12-01

> **Recorded 2026-12-01 by PO (personal UAT).**  
> Device: `Tecno KJ5` · OS: `Android 13` · Date: `1 December 2026`  
> **Result: AT-01–AT-14 PASS.**  
> Regenerated baseline still aligns with **M29** + **ROD-PO-UX-AMD-002** + **ROD-PO-RECOVERY-AMD-002**.  
> Prior `UAT_RESULTS_*` (including `UAT_RESULTS_2026-11-30.md`) are **historical** and must **not** be used for sign-off.

Source checklist: `../UAT_FINAL.md` + PRD AT-01–AT-14  
Status legend: `[PENDING]` | `[PASS]` | `[FAIL: reason]` | `[ENGINEERING-EVIDENCE-PENDING]`  
PO authorisation: **D6** (Living Document); personal UAT pass recorded this update.

**No app changes requested by PO.** Only technical issues to address: domain drift (`rodwork.com` → `rodworkapp.com` — see sweep report; fix deferred pending PO review), and any remaining P0/P1 from prior audit. **G1–G6 + EO-05 are not closed by this hands-on UAT.**

---

## PRD acceptance scenarios AT-01–AT-14

| ID | Scenario | Applicability | Status |
|----|----------|---------------|--------|
| AT-01 | Guest searches and opens a provider profile without registration | INITIAL RELEASE | **[PASS]** `1 December 2026` |
| AT-02 | Guest attempting call completes OTP, returns to same provider and taps explicitly | INITIAL RELEASE | **[PASS]** `1 December 2026` |
| AT-03 | Mobile provider location older than 15 minutes loses live-nearby label | INITIAL RELEASE | **[PASS]** `1 December 2026` |
| AT-04 | Fixed workshop appears without live mobile GPS | INITIAL RELEASE | **[PASS]** `1 December 2026` |
| AT-05 | Customer live share defaults to 30 minutes, can choose 15/30/60/120, revoke and expire | SUBSEQUENT RELEASE | **[PASS]** `1 December 2026` |
| AT-06 | Provider with valid contact reference can receive one editable customer review | INITIAL RELEASE | **[PASS]** `1 December 2026` |
| AT-07 | Provider can privately report/block without creating customer numerical reputation | INITIAL RELEASE | **[PASS]** `1 December 2026` |
| AT-08 | Recent Contacts provider view expires at 30 days; ordinary reference at 180 | INITIAL RELEASE | **[PASS]** `1 December 2026` |
| AT-09 | Premium status does not change organic rank | COMMERCIAL | **[PASS]** `1 December 2026` |
| AT-10 | Inactive monetisation products are not purchasable | COMMERCIAL | **[PASS]** `1 December 2026` |
| AT-11 | Uncertain Paystack payment does not grant entitlement | COMMERCIAL | **[PASS]** `1 December 2026` |
| AT-12 | Unvalidated language cannot be advertised as supported; text fallback works | SUBSEQUENT RELEASE | **[PASS]** `1 December 2026` |
| AT-13 | Account closure ends public provider discoverability with justified restricted preservation | INITIAL RELEASE | **[PASS]** `1 December 2026` |
| AT-14 | Admin taxonomy changes preserve historical review/profile links | INITIAL RELEASE | **[PASS]** `1 December 2026` |

---

## Evidence gates (Architecture v1.2)

Not closed by hands-on UAT; requires backend/native evidence per Architecture v1.2.

| ID | Description | Status |
|----|-------------|--------|
| G1 | Eligibility | **[ENGINEERING-EVIDENCE-PENDING]** — not closed by hands-on UAT; requires backend/native evidence per Architecture v1.2 |
| G2 | Concurrency/replay | **[ENGINEERING-EVIDENCE-PENDING]** — not closed by hands-on UAT; requires backend/native evidence per Architecture v1.2 |
| G3 | Native dialler | **[ENGINEERING-EVIDENCE-PENDING]** — not closed by hands-on UAT; requires backend/native evidence per Architecture v1.2 |
| G4 | OTP context return | **[ENGINEERING-EVIDENCE-PENDING]** — not closed by hands-on UAT; requires backend/native evidence per Architecture v1.2 |
| G5 | Location consistency | **[ENGINEERING-EVIDENCE-PENDING]** — not closed by hands-on UAT; requires backend/native evidence per Architecture v1.2 |
| G6 | Events/privacy | **[ENGINEERING-EVIDENCE-PENDING]** — not closed by hands-on UAT; requires backend/native evidence per Architecture v1.2 |
| EO-05 | Server↔dialler race | **[ENGINEERING-EVIDENCE-PENDING]** — not closed by hands-on UAT; requires backend/native evidence per Architecture v1.2 |

---

## Phase checklist (`UAT_FINAL.md`) — device detail rows

These rows remain available for engineer/device re-runs. **PO sign-off for this date is against AT-01–AT-14 above**, not a claim that every phase row below was individually re-ticked in this file.

### Phase 0: Pre-flight (DB)

- [PENDING] `SHOW COLUMNS FROM provider_profiles` confirms column `recovery_email_required_by` is **absent**

### Phase 1: Core Marketplace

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

### Phase 2: Provider Operations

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

### Phase 2c: Recovery Email (AMD-002)

- [PENDING] Customer Account tab → set recovery email → verify with 6-digit code
- [PENDING] Provider Account tab → set/change recovery email → verify with 6-digit code

### Phase 2b: Multi-Service Provider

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

### Phase 3: Push Notifications (M26c)

- [PENDING] Provider logs in → grants notification permission
- [PENDING] Background the provider app (do not force-quit)
- [PENDING] Customer calls provider
- [PENDING] Provider phone shows CYAN notification within 5 seconds
- [PENDING] Notification body is "A customer is calling you now." (no PII)
- [PENDING] Tap notification → app opens to Recent Contacts
- [PENDING] Force-quit the provider app. Call from customer. Verify NO
  notification arrives (documented OS limitation). Re-open app,
  background it, call from customer. Verify notification DOES arrive.

### Phase 4: Live Location Sharing

- [PENDING] After a call, from Recent Contacts → Share Location (30m) for that contact
- [PENDING] Modal stays visible with copyable tracking link
- [PENDING] Provider sees "Customer is waiting" card on Home
- [PENDING] Provider taps card → Google Maps opens with pin
- [PENDING] Customer revokes from Recent → provider no longer sees it

### Phase 5: Account Closure

- [PENDING] Customer requests closure with reason
- [PENDING] Logs in again → "Cancel Closure" banner appears
- [PENDING] Cancel closure → account restored
- [PENDING] Re-request closure → verify admin sees it in /closures

### Phase 6: Admin Panel

- [PENDING] Login as Super Admin
- [PENDING] View dashboard stats (customers, providers, revenue, reports)
- [PENDING] View pending closures
- [PENDING] Suspend a provider → disappears from search
- [PENDING] Reinstate provider → reappears
- [PENDING] Edit taxonomy → new category appears in customer app
- [PENDING] Create staff member → they can log in
- [PENDING] Reset staff password → verify they can log in with new password
- [PENDING] View pending reports → resolve (suspend or dismiss)

### Phase 7: Monetization

- [PENDING] Provider taps "Go Premium" → paystack test card → success
- [PENDING] Gold badge appears on provider profile
- [PENDING] Provider taps "Boost" → paystack test card → success
- [PENDING] Orange "Sponsored" badge appears on customer search
- [PENDING] Boost duration matches admin-configured plan (e.g., 30 days)
- [PENDING] Cancel closure in admin → doesn't conflict with Premium
- [PENDING] (If Payment IP restriction) whitelist current IP in Paystack
  dashboard OR skip test — document in notes

### Phase 8: Public Website

- [PENDING] Open website in mobile viewport (375px) → responsive
- [PENDING] Open on desktop → premium, credible
- [PENDING] Home, About, For Artisans, FAQ, Contact, Privacy, Terms work
- [PENDING] All CTAs functional (Get App shows "Coming Soon")

### Phase 9: Regression Checks

- [PENDING] Dark mode toggles without visual glitches
- [PENDING] Font scaling at 200% → no text clipping
- [PENDING] TalkBack/VoiceOver reads labels correctly
- [PENDING] Splash screen is Deep Blue with white logo
- [PENDING] Logout from Account → returns to Discover

### Phase 9b: Search Location Smoothness

- [PENDING] First search ever → prompts for location
- [PENDING] Search again (cache exists) → silent, no prompt
- [PENDING] App restart → cache persists → silent search
- [PENDING] Manual area override → persists → silent search
- [PENDING] Cache stale (>24h) → re-prompts
- [PENDING] Rapid search tap during hydration → button shows
  loading state, no race

---

## Sign-Off Section

- UAT completed on: `1 December 2026`
- Device: `Tecno KJ5`
- OS version: `Android 13`
- All critical items pass: [x] Yes (AT-01–AT-14) [ ] No
- Notes: No app changes requested by PO. Technical follow-ups: domain drift (`rodwork.com`), prior audit P0/P1. G1–G6 + EO-05 remain ENGINEERING-EVIDENCE-PENDING. Caveats: `Killed-state push not tested (known OS limitation per Living Doc); iOS not tested`

**Tester name:** `Taribi Isaac`  
**Signed off by (PO):** `Product Owner`

---

## Results Summary

- Tester: `Taribi Isaac`
- Device / OS: `Tecno KJ5` / `Android 13`
- Build / commit: __________
- Started: `1 December 2026`
- Finished: `1 December 2026`

| Status | Count |
|--------|-------|
| PASS | AT-01–AT-14 (14) |
| FAIL | 0 |
| ENGINEERING-EVIDENCE-PENDING | G1–G6, EO-05 (7) |
| PENDING | UAT_FINAL phase detail rows (not individually re-ticked here) |

**Overall: [ ] READY TO DEPLOY  [x] BLOCKED** (gates + third-party / domain drift remain)

Notes:

- Domain sweep (`rodwork.com` → `rodworkapp.com`) reported separately; fix deferred until PO reviews.
- Legal pages frozen — no content edits this task.
