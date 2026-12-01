# Third-Party Service Readiness for Production

| Service | Status | What's Needed | Owner | ETA |
|---------|--------|---------------|-------|-----|
| Termii (SMS) | ⏳ Pending | Production API key, sender ID verification | PO | ? |
| Resend (Email) | ⏳ Pending | Domain DNS verification (SPF, DKIM, DMARC) for `rodworkapp.com` | PO | ? |
| Paystack | ⏳ Pending | Live keys + IP whitelist + KYC completion | PO | ? |
| Firebase (Push) | ⏳ Pending | Production project OR promote current; **PO must verify APNs Auth Key (.p8) is uploaded** in Firebase Console → Project settings → Cloud Messaging → Apple app | PO | ? |
| AWS Lightsail | ⏳ Not started | Account + SSH keys + instance provisioning | PO | ? |
| Cloudflare | ⏳ Not started | Account + `rodworkapp.com` added + nameservers | PO | ? |
| Go54 (domain) | ✅ Done | `rodworkapp.com` registered | — | Done |

## Before Phase 1 Can Begin

All rows must be ✅ or PO-confirmed as "test mode acceptable."

## Before Phase 5 (UAT) Can Begin

All rows must be ✅ (live keys, real delivery).

## Related

- Deployment order: `DEPLOYMENT_SEQUENCE.md`
- Lightsail API: `../DEPLOYMENT_LIGHTSAIL.md`
- Cloudflare website/admin: `../DEPLOYMENT_CLOUDFLARE.md`
- FCM diagnostics: `backend/scripts/diagnose-fcm.sh`
