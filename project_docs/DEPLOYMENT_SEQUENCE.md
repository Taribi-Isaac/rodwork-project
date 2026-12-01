# Deployment Sequence — Corrected Order

**Correction from PO's initial proposal.**  
The website cannot be deployed before the backend because
the website is a marketing site that must reference the live
API URL. The admin panel absolutely requires the backend.

**Canonical domain:** `rodworkapp.com` (see domain correction in M28.2-docs).  
**Related playbooks:** `DEPLOYMENT_LIGHTSAIL.md`, `DEPLOYMENT_CLOUDFLARE.md`, `PLAYSTORE_CHECKLIST.md`, `THIRD_PARTY_READINESS.md`.

## Correct Order

| Phase | Focus | Timing |
|-------|--------|--------|
| Phase 1 | Backend Infrastructure | Day 1 |
| Phase 2 | Third-Party Verification | Day 1–2 |
| Phase 3 | Frontend Deployments | Day 2 |
| Phase 4 | Mobile Production Build | Day 2–3 |
| Phase 5 | Full UAT Against Production | Day 3–4 |
| Phase 6 | Public Launch | Day 4–5 |

---

## Detailed 23-step sequence

### Phase 1 — Backend Infrastructure (Day 1)

1. Confirm third-party readiness gates in `THIRD_PARTY_READINESS.md` (or PO-approved “test mode acceptable” for Phase 1 only).
2. Provision AWS Lightsail API instance + static IP (`DEPLOYMENT_LIGHTSAIL.md` Step 1).
3. Provision Lightsail MySQL 8 and authorize the API instance (`DEPLOYMENT_LIGHTSAIL.md` Step 2).
4. SSH hardening / deploy key access (`DEPLOYMENT_LIGHTSAIL.md` Step 3).
5. Install PHP 8.3, Nginx, Composer, Redis client (`DEPLOYMENT_LIGHTSAIL.md` Step 4).
6. Clone backend, configure production `.env` from `.env.production.example` (hosts use `*.rodworkapp.com`).
7. `composer install --no-dev`, `key:generate`, migrate, seed permissions (and admin once), cache config/routes/views.
8. Nginx site for `api.rodworkapp.com` + Let’s Encrypt TLS (`DEPLOYMENT_LIGHTSAIL.md` Step 6–7).
9. Queue worker / scheduler (if used) and `GET https://api.rodworkapp.com/api/health` smoke.

### Phase 2 — Third-Party Verification (Day 1–2)

10. Termii: production API key + sender ID; send one OTP to a PO phone.
11. Resend: SPF/DKIM/DMARC for `rodworkapp.com`; send one recovery/test email.
12. Paystack: live keys (or explicit test-mode waiver), IP whitelist / KYC as required; one test charge in approved mode.
13. Firebase: production (or promoted) project credentials in API env; FCM diagnostic (`backend/scripts/diagnose-fcm.sh`) without user-facing spam.
14. Cloudflare: add `rodworkapp.com`, set nameservers at Go54, prepare DNS for API/website/admin.

### Phase 3 — Frontend Deployments (Day 2)

15. Point Cloudflare DNS: `api` → Lightsail static IP (proxied or DNS-only per playbook).
16. Deploy public website to Cloudflare Pages with `VITE_API_BASE_URL=https://api.rodworkapp.com`; attach `rodworkapp.com` / `www`.
17. Deploy admin SPA to Cloudflare Pages with the same API base; attach `admin.rodworkapp.com`; confirm Sanctum stateful domains.
18. Run `scripts/deployment-ready.sh` against production env file; resolve blockers before UAT.

### Phase 4 — Mobile Production Build (Day 2–3)

19. Bake `API_BASE_URL=https://api.rodworkapp.com` into release config.
20. Build signed Android App Bundle / iOS archive per `PLAYSTORE_CHECKLIST.md` / `DEPLOYMENT.md`; upload Internal testing / TestFlight only (not public store yet).

### Phase 5 — Full UAT Against Production (Day 3–4)

21. Execute `UAT_FINAL.md` (or dated `UAT_RESULTS_*.md` from `scripts/uat-track.sh`) against production API + internal builds.
22. Fix P0/P1 only; re-run readiness + critical UAT paths (auth, discovery, call authorize, push if in scope).

### Phase 6 — Public Launch (Day 4–5)

23. Promote Play/TestFlight to wider track as PO directs; announce website CTAs; monitor health, OTP, payments, and push for 24–48h.

---

## Explicit non-order (do not do)

- Do **not** deploy website or admin before a reachable production API URL exists.
- Do **not** start Phase 5 UAT on live keys until Phase 2 rows are ✅ (or PO-waived in writing).
- Do **not** provision Lightsail/Cloudflare until the PO opens the live deploy window (`DEPLOYMENT_LIGHTSAIL.md` / `DEPLOYMENT_CLOUDFLARE.md` headers).
