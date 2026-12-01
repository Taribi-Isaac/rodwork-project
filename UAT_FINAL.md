# Rodwork Final Pre-Launch UAT Checklist

Complete every item before production deployment. Mark each checkbox during device testing.

Aligned with **M29**, **ROD-PO-UX-AMD-002** (no automatic post-call prompts; Recent Contacts is the hub for manual review + location share), and **ROD-PO-RECOVERY-AMD-002** (optional recovery email; no email deadline banner / auto-suspend).

---

## Phase 0: Pre-flight (DB)

- [ ] `SHOW COLUMNS FROM provider_profiles` confirms column `recovery_email_required_by` is **absent** (closes audit A3 live-DB caveat)

---

## Phase 1: Core Marketplace

- [ ] Customer signup (OTP via Termii) → successful login
- [ ] Search "electrician" → results show
- [ ] Search "welder" → empty state with friendly copy
- [ ] Voice search "Abeg find me wire man" → parses to Electrician
- [ ] Tap provider → see profile, services, reviews, portfolio
- [ ] Tap Call → OTP gate → tap Call again → dialer opens
- [ ] After a call, verify **NO** automatic pop-ups (no review prompt, no location-share prompt)
- [ ] Recent Contacts → manually Leave Review
- [ ] Recent Contacts → manually Share Location
- [ ] Leave 5-star review → visible on provider detail
- [ ] Report provider → admin sees in moderation queue

## Phase 2: Provider Operations

- [ ] Provider signup → phone OTP → skip email → go live
- [ ] No-email provider remains discoverable in search (Recovery AMD-002 — no deadline banner / no auto-suspend)
- [ ] Set coverage radius 10km (test indoors — should fall back)
- [ ] Toggle "Accepting Calls" on → shows as Available in search
- [ ] Toggle "Share Live Location" on → pings sent
- [ ] Close app → verify provider still appears in search
  (may not show "Live now" but IS callable)
- [ ] Edit profile (name, bio, recovery email) → changes apply
- [ ] Upload profile photo + 2 portfolio images → visible to customer
- [ ] Reply to review → visible on customer-facing detail

## Phase 2c: Recovery Email (AMD-002)

- [ ] Customer Account tab → set recovery email → verify with 6-digit code
- [ ] Provider Account tab → set/change recovery email → verify with 6-digit code

## Phase 2b: Multi-Service Provider

- [ ] Provider onboarding requires 1-5 service selection
- [ ] Provider selects "Electrician" only → appears in
  electrician search, NOT in plumber search
- [ ] Provider edits to add "Solar Installer" → appears in
  both searches
- [ ] Provider removes "Electrician" → only appears in solar
- [ ] Provider tries to select 6 services → blocked
- [ ] Provider tries to deselect all → blocked
- [ ] Seeded multi-service provider (Solar & Electric Pro)
  appears in both categories

## Phase 3: Push Notifications (M26c)

- [ ] Provider logs in → grants notification permission
- [ ] Background the provider app (do not force-quit)
- [ ] Customer calls provider
- [ ] Provider phone shows CYAN notification within 5 seconds
- [ ] Notification body is "A customer is calling you now." (no PII)
- [ ] Tap notification → app opens to Recent Contacts
- [ ] Force-quit the provider app. Call from customer. Verify NO
  notification arrives (documented OS limitation). Re-open app,
  background it, call from customer. Verify notification DOES arrive.

## Phase 4: Live Location Sharing

- [ ] After a call, from Recent Contacts → Share Location (30m) for that contact
- [ ] Modal stays visible with copyable tracking link
- [ ] Provider sees "Customer is waiting" card on Home
- [ ] Provider taps card → Google Maps opens with pin
- [ ] Customer revokes from Recent → provider no longer sees it

## Phase 5: Account Closure

- [ ] Customer requests closure with reason
- [ ] Logs in again → "Cancel Closure" banner appears
- [ ] Cancel closure → account restored
- [ ] Re-request closure → verify admin sees it in /closures

## Phase 6: Admin Panel

- [ ] Login as Super Admin
- [ ] View dashboard stats (customers, providers, revenue, reports)
- [ ] View pending closures
- [ ] Suspend a provider → disappears from search
- [ ] Reinstate provider → reappears
- [ ] Edit taxonomy → new category appears in customer app
- [ ] Create staff member → they can log in
- [ ] Reset staff password → verify they can log in with new password
- [ ] View pending reports → resolve (suspend or dismiss)

## Phase 7: Monetization

- [ ] Provider taps "Go Premium" → paystack test card → success
- [ ] Gold badge appears on provider profile
- [ ] Provider taps "Boost" → paystack test card → success
- [ ] Orange "Sponsored" badge appears on customer search
- [ ] Boost duration matches admin-configured plan (e.g., 30 days)
- [ ] Cancel closure in admin → doesn't conflict with Premium
- [ ] (If Payment IP restriction) whitelist current IP in Paystack
  dashboard OR skip test — document in notes

## Phase 8: Public Website

- [ ] Open website in mobile viewport (375px) → responsive
- [ ] Open on desktop → premium, credible
- [ ] Home, About, For Artisans, FAQ, Contact, Privacy, Terms work
- [ ] All CTAs functional (Get App shows "Coming Soon")

## Phase 9: Regression Checks

- [ ] Dark mode toggles without visual glitches
- [ ] Font scaling at 200% → no text clipping
- [ ] TalkBack/VoiceOver reads labels correctly
- [ ] Splash screen is Deep Blue with white logo
- [ ] Logout from Account → returns to Discover

## Phase 9b: Search Location Smoothness

- [ ] First search ever → prompts for location
- [ ] Search again (cache exists) → silent, no prompt
- [ ] App restart → cache persists → silent search
- [ ] Manual area override → persists → silent search
- [ ] Cache stale (>24h) → re-prompts
- [ ] Rapid search tap during hydration → button shows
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
