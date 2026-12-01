# ROD-PO-UX-AMD-001: Call Confirmation UX (CallGate → Bottom Sheet)

**Date:** 1 December 2026  
**Status:** Approved

## Decision

Replace the full CallGate screen with a bottom sheet on
ProviderDetail for authenticated customers. CallGate remains as
fallback for deep-link navigation only.

## Rationale

The current flow requires two taps after selecting a provider
(ProviderDetail → Call → CallGate → Call Now). For authenticated
users who already have category context from search, the second
screen adds friction without adding safety.

## New Flow

1. Customer taps [Call] on ProviderDetail.
2. If not authenticated → OTP modal (unchanged).
3. If authenticated → bottom sheet slides up with:
   - Provider name, distance, availability
   - Service description: "You'll be connected directly."
   - [Call Now] [Cancel]
4. Tap [Call Now] → POST `/api/calls/authorize` → OS dialer.
5. Post-call → location-share prompt (unchanged).

## UX-D04 Compliance

UX-D04 requires a "deliberate call tap" — the bottom sheet's
[Call Now] button satisfies this. The previous requirement for
an explicit *second tap after OTP registration* is preserved
(OTP → sheet → tap).

## Retained

- CallGate component exists as fallback for `rodwork://call/{id}`
  deep links.
- Service category validation runs on backend regardless.
- Location share prompt remains post-call.
