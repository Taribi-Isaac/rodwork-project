# ROD-PO-RECOVERY-AMD-002: Recovery Email Policy Simplification

**Date:** 1 December 2026  
**Status:** Approved

## Decision

Remove the 7-day recovery email enforcement introduced in
ROD-PO-RECOVERY-EMAIL-AMD-001 (M26b). Recovery email is now
strictly optional for BOTH providers and customers.

## Supersedes

- ROD-PO-RECOVERY-EMAIL-AMD-001 (M26b) — entire document
- M26b's `recovery_email_required_by` column and auto-suspend job

## Rationale

Most Nigerian artisans do not have email addresses they check
regularly. Phone OTP is the primary identity mechanism. The
7-day deadline penalized artisans without adding safety — the
recovery risk for phone-loss is identical with or without email.

## New Policy

- Recovery email is optional for all users.
- Email verification uses the same 6-digit code flow (M26a).
- Providers cannot be auto-suspended for missing email.
- Account recovery when phone is lost:
  - If email set → standard email recovery.
  - If no email → contact support for phone-transfer (manual,
    logged, staff-assisted).

## Customer Recovery Extension

- Customers can now set recovery email in Account tab.
- PRD §6 compliance: "Customer-only recovery email is optional"
  is now implemented.

## Follow-up Implementation

The following code changes must happen in the next milestone:

- Drop `recovery_email_required_by` from `provider_profiles`
- Remove `RemindEmailVerification` command
- Move recovery email UI from onboarding-only to Account tab
  for both roles
- Extend `/api/user/recovery-email` endpoint to accept customer
  requests

## Impact

- M26b state machine unchanged for the `discoverable` transition
- M26a 6-digit code flow preserved
- Compliance with PRD §6 achieved
