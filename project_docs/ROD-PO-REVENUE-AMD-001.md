# Product Owner Amendment: Expansion of MVP Scope

**Document ID:** ROD-PO-REVENUE-AMD-001  
**Date:** 26 November 2026  
**Status:** Product Owner approved amendment

## Decision

The Product Owner has approved the inclusion of the following capabilities into the **Initial MVP Release** scope:

1. **Paystack integration** — payment rails for Rodwork-owned commercial products  
2. **Premium / Ad revenue models** — Premium subscriptions, Featured Promotions, and Contextual Ads (formerly PRD-M01–M05)  
3. **Customer Live-Location sharing** — temporary, recipient-specific live location sessions (formerly PRD-L03)

## Supersedes

This amendment **supersedes** the prior deferrals in:

- **PRD-M01–M05** (Premium, Featured Promotions, Contextual Ads — previously inactive pending separate activation)
- **PRD-L03** (Customer temporary live-location sharing — previously deferred)
- **SOT Part 9** (commercial / deferred product posture that previously kept these out of Initial Release)

Where earlier SOT/PRD language classified these items as post-launch, inactive, or deferred, **this amendment is controlling**.

## Timeline

These features will be built **after** completion of the current **M17** roadmap, designated as:

| Milestone | Scope (indicative) |
|-----------|--------------------|
| **M18** | Paystack integration foundations |
| **M19** | Premium / Ads commercial products |
| **M20** | Customer Live-Location sharing |

Exact engineering breakdown may refine within each milestone without changing the PO decision that these belong in Initial MVP Release.

## Boundaries

- Does **not** by itself authorise production key material, live Paystack charges, store submission, or public launch.
- G1–G6 evidence gates, legal/ops readiness (RS-13), and deployment execution remain required before launch.
- Architecture baseline (Bare RN, Laravel monolith, MySQL, three repos) is unchanged.
