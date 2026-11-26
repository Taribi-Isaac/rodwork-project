# Rodwork Expanded MVP — UAT Checklist

Use this checklist before release. Tick each item only after reproducing the flow on a real device or staging build and capturing evidence (screenshot, screen recording, or log excerpt).

**Environment notes (mobile API)**

- Backend health: `curl -sS http://localhost:8000/api/health`
- Physical Android: `adb reverse tcp:8000 tcp:8000` (required for `http://localhost:8000`)
- Confirm tunnel: `adb reverse --list` should include `tcp:8000`
- App resolves API via `src/config/api.ts` + `src/config/dev-override.ts` (override should stay `null` when reverse works)

Record build/commit hashes, device OS, and API base URL used for this UAT run.

---

## Phase 1: Core Marketplace (G1–G6)

- [ ] Guest can search for a service (text & voice) without login.
- [ ] Guest taps Call → prompts OTP login → returns to provider → taps Call again → dialer opens.
- [ ] Customer can leave a review after a call.
- [ ] Provider can reply to a review.
- [ ] Customer can report a provider; Admin sees it in the Moderation Queue.
- [ ] Admin can Suspend a provider; suspended provider disappears from search.
- [ ] Admin can Reinstate a provider.

---

## Phase 2: Provider Operations

- [ ] Provider can toggle "Accepting Calls" and go offline.
- [ ] Provider can set a 10km coverage radius.
- [ ] Provider can toggle "Share Live Location" (GPS pings every 5 mins).

---

## Phase 3: Expanded MVP (Paystack, Ads, Location)

- [ ] Provider can buy Premium via Paystack (test card: `4084 0840 8408 4081`). Gold badge appears on their profile in customer search.
- [ ] Provider can buy a 7-Day Boost via Paystack. Orange "Sponsored" badge appears at the top of the customer results.
- [ ] Customer can Share Location after a call. Provider sees a "Customer is waiting" card on their home screen.
- [ ] Provider taps the card; it opens Google Maps with the correct pin.
- [ ] Customer can revoke the location share from Recent Contacts.

---

## Phase 4: Admin & Docs

- [ ] Admin can create a new Staff member and assign them the "Moderation Officer" role.
- [ ] Admin can add a new Category and Synonym.
- [ ] Public website (`localhost:5173`) loads correctly on mobile and desktop.

---

## Evidence log

| Item | Pass/Fail | Evidence link / notes | Tester | Date |
|------|-----------|------------------------|--------|------|
| Phase 1 | | | | |
| Phase 2 | | | | |
| Phase 3 | | | | |
| Phase 4 | | | | |
