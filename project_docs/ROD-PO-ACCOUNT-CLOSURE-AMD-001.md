# Product Owner Amendment: Account Closure Grace Period

**ID:** ROD-PO-ACCOUNT-CLOSURE-AMD-001  
**Decision:** 2A  
**Status:** Approved  
**Date:** 2026-11-28

## Decision

Account closure is a **30-day soft-delete** with user cancel option via login.

1. User requests closure → `account_status = pending_closure`, `closure_requested_at` set.
2. Providers are hidden from search immediately (`is_discoverable = false`).
3. User may log in during the grace window and cancel closure.
4. After 30 days, a scheduled job hard-closes the account, anonymizes PII, and preserves the user row for audit.

## Admin oversight

Admins with moderation permission can view pending closures, cancel on behalf of a user, or force-close immediately.

## Supersedes

This supersedes **PRD-D02’s immediate-closure behavior**.
