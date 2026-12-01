> ⚠️ SUPERSEDED by ROD-PO-RECOVERY-AMD-002.md (M28.2).

# Product Owner Amendment: Recovery Email Timing

**ID:** ROD-PO-RECOVERY-EMAIL-AMD-001  
**Decision:** 1B  
**Status:** Approved  
**Date:** 2026-11-28

## Decision

Recovery email is **no longer required before discoverability**. Providers can go live after `details_submitted`.

Email verification remains **required within 7 days** of becoming `discoverable`. If not verified by the deadline (`recovery_email_required_by`), the provider is auto-suspended and notified by SMS.

## Rationale

Reduces onboarding friction for artisans who want to start receiving calls immediately, while preserving account-recovery protections shortly after launch.

## State machine (updated)

- `details_submitted` → `discoverable` (skip email; set 7-day deadline)
- `details_submitted` → `recovery_email_verified` → `discoverable` (verify first; no deadline)
- `discoverable` → verify email (clears deadline; state stays `discoverable`)

## Eligibility

Only `onboarding_state === discoverable` (with `account_status === active`) is `public_eligible`.

## Supersedes

This supersedes **RD-26’s pre-discovery requirement**, while preserving RD-26’s intent that email is still required for continued operation.
