# ROD-PO-UX-AMD-002: Removal of Intrusive Post-Call Prompts

**Date:** 1 December 2026
**Status:** Approved

## Decision
Remove the automatic pop-up dialogues that currently prompt
customers to leave a review and share their location immediately
after a call.

## Rationale
Testing revealed these prompts cause user fatigue and interrupt
the natural flow. Customers can already perform both actions
manually from the "Recent Contacts" screen.

## New Behavior
- No automatic review prompt after a call.
- No automatic location-sharing prompt after a call.
- The CallGate flow simply returns the user to their previous
  screen after the dialer closes.
- The "Recent" screen remains the central hub for leaving reviews
  and sharing locations for past calls.
