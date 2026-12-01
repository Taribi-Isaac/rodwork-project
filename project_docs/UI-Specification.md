Rodwork UX/UI Specification

CONTROLLED CONSOLIDATION v1.3  |  18 November 2026

CONTROLLED CONSOLIDATION NOTICE — 18 NOVEMBER 2026

Status: APPROVED DOCUMENTATION BASELINE — Consolidated v1.3 (Product Owner). Historical nested draft STATUS text below is superseded for approval authority only; substantive historical content is preserved for audit. See `contracts/ROD-PO-005-DECISION-ADDENDUM.md`. Prior UX/UI v1.2 approvals remain valid within this consolidation.

Authority: Later explicit Product Owner decisions supersede contradictory earlier draft statements. The historical source text below is retained for audit and is not an independent source of current approval status. Read the current decision register and controlled reconciliation section before interpreting any older sign-off, draft status, or release classification.

Boundaries: Documentation reconciliation only. No application code, Git initialisation, package installation, local project-folder changes, vendor commitments, paid calls, deployment, commercial activation, or launch authorised.

Current controlling decision summary

Approved individual decisions: UX-D01–UX-D09; DOC-C01–DOC-C04; UX-VOICE-01–03; UX-RBAC-01–05; ARCH-APP-01 architectural principles. UX/UI v1.2 and Technical Architecture v1.2 were separately approved by the Product Owner. The four v1.3 consolidation documents are submitted for separate final review.

Voice-first MVP mandatory; temporary customer live-location sharing deferred; three separate application Git repositories, Bare React Native, MySQL and Laravel modular monolith remain the approved architecture baseline. G1–G6 and EO-05 remain open.

Preserved source content (historical status text may be superseded)

RODWORK  /  PRODUCT DESIGN  /  RW-UX-001

Rodwork UX/UI Specification

RW-UX-001  |  Draft v1.2  |  18 November 2026

Status: DRAFT — UNDER PRODUCT OWNER REVIEW. Eight UX decisions UX-VOICE-01/02/03 and UX-RBAC-01/02/03/04/05 are individually APPROVED by Product Owner on 18 November 2026; the consolidated UX/UI Specification is NOT yet approved. This document is not implementation, architecture, vendor, legal, commercial or launch approval.

Document control and authority

Field

Value

Document ID

RW-UX-001

Version / status

1.2 / Draft — Under Review; eight individual UX decisions approved; SOT/PRD voice-first alignment authorised separately but not performed here.

Owner / approval authority

Rodwork Product Owner

Primary authorities

Approved Business SOT and PRD; later explicit PO decisions

Supporting references

R25; R31–R33; CLAR-01/02/03; R17; TA-02 evidence governance

Implementation authority

v1.0 — 17 Nov 2026 initial draft; v1.1 — 18 Nov targeted voice/RBAC revision; v1.2 — 18 Nov PO decision incorporation, without consolidated document approval.

Version history

v1.0 — 17 Nov 2026 initial draft; v1.1 — 18 Nov 2026 targeted voice-first MVP and admin RBAC UX revision; awaiting PO approval

Precedence: later explicit Product Owner decisions override conflicting older text. The UX specification explains interaction and presentation; it does not change business eligibility, legal obligations, data-retention rules, backend authority, or technical architecture.

Experience principles and release boundaries

Primary promise: discover relevant service providers and connect directly, not book or manage jobs.

Guest discovery is open; a phone-OTP customer account is required before initiating a provider call.

APPROVED UX-VOICE-01 and UX-VOICE-02 (18 Nov 2026): Voice search is the visually primary discovery action and a required MVP capability; prominent microphone, editable transcript, short clarification prompts and accessible text/category alternatives are mandatory. Separate SOT/PRD alignment is authorised but has not been carried out in this UX revision. Earlier PO-PRD-01 voice deferral is superseded for this scope by the later explicit UX-VOICE-01 decision; documentary reconciliation remains required.

Customer live-location sharing is a later release; mobile provider live-nearby discovery is an initial-release capability.

One mobile app contains separate, simple customer and provider experiences; personal dual roles are supported; managed business identity remains distinct.

Free organic discovery remains useful; Premium/Featured/Ads are commercially inactive until separately activated.

Availability, proximity and verification claims must be truthful, comprehensible and never promise response, arrival, competence or completion.

Information architecture

3.1 Customer mobile — proposed navigation

Area

Primary content

Approval status

Discover

Voice-first Discover home: prominent microphone action and instruction, immediately visible text search, category browsing, location control, results and filters

UX proposal

Saved/Recent

Recent provider contacts within permitted scope; saved providers only if separately approved

Recent contacts approved; saved feature proposed, not approved

Account

Phone verification, reviews, reports, privacy, support and closure

Approved capabilities; layout proposed

Do not treat a Saved Providers feature as approved. The minimal initial navigation may use Discover, Recent Contacts and Account, subject to PO review.

3.2 Provider mobile — proposed navigation

Area

Content

Home

Current discoverability/availability status, next required action

Profile

Personal or managed business identity, services, photos, declared coverage and premises

Location & availability

Provider-controlled mobile live location opt-in; explicit availability; fixed-premises management

Reviews & safety

Ratings, public response, private report/block and account support

3.3 Admin web — proposed navigation

Overview; Accounts and Providers; Categories & Coverage; Reports & Moderation; Staff & Access (visible only with permissions); Configuration & Audit; Support. Super Administrator has platform-wide administrative oversight, subject to non-bypassable privacy, security and legal controls. Other staff see only modules/actions their effective permissions allow. Commercial controls remain inactive until separately approved. Exact enforcement is deferred to Admin/Security specifications.

3.4 Public informational website — approved scope

Responsive, indexable information only: Introduction, About, Contact/Support, FAQ, relevant guidance, announcements, public legal/privacy/provider policies, and mobile-app links. No full browser marketplace or private admin data. Rendering framework is an architecture decision.

Customer journeys and screen specifications

Screen / state

Required experience

Acceptance evidence

C-01 Discover

Voice-first primary discovery action; accessible text search and category browsing; manual or permission-based search location; transcript correction and all voice error states

Guest can begin voice search without registration, grant/deny microphone permission, correct transcript, or switch to text/category browsing; no forced GPS permission

C-02 Results

Relevant providers; distinguish mobile live-nearby, truthful non-live and fixed workshops; show explicit Unavailable state

GPS freshness never fabricated; sponsored items clearly separate if activated

C-03 Provider detail

Identity, service, declared coverage, business premises if relevant, availability, appropriate verification claims, ratings and prominent Call

No guarantee of response, job outcome or professional certification

C-04 Call gate

Guest Call → lightweight phone OTP → restore same provider/context → require a new deliberate Call tap

OTP success never auto-dials

> **PO AMENDMENT (1 December 2026):** Authenticated call confirmation moves to a ProviderDetail bottom sheet; CallGate remains deep-link fallback only. See `ROD-PO-UX-AMD-001.md`.

C-05 Authorisation outcomes

Fresh backend eligibility required for each Call; blocked/unavailable/restricted/error states explain safe retry

Unavailable/suspended/deactivated never proceed to new Rodwork-mediated handoff

C-06 Native dialler

Explicit user-confirmed OS-controlled dialler; no claim that the call was answered

Call initiation, authorisation and OS handoff described distinctly

C-07 Reviews

Valid contact reference; optional 1–5 stars and short text; one active review per pair; edit; provider response

No verified-completion claim

C-08 Reports & support

Report provider misconduct, explain next steps and privacy protections

Serious reports not automatically equated with proven misconduct

C-09 Account

Phone identity, privacy, contact references, account closure and support

Restricted history and purpose-based retention respected

4.1 Discovery result ordering and labels

Eligible mobile providers with fresh consented GPS (at most 15 minutes old) may be prioritised as live-nearby when relevant. Declared coverage controls whether the provider serves the requested service/location; current GPS never expands coverage. Fixed workshops use truthful premises and coverage, not continuous mobile GPS. Stale GPS removes live-nearby classification but need not remove otherwise eligible non-live discovery/contact.

Proposed interface labels for review: “Available”, “Unavailable — calls paused”, “Location not currently live”, “Fixed location”, “Service area”, and “Location approximate”. Avoid “Verified professional” unless the specific professional credential is actually validated.

4.2 Critical error and edge states

Location denied: offer manual search location; do not block guest discovery.

No results: offer edit-service/location guidance; do not silently widen declared provider coverage.

OTP expired/incorrect: show understandable retry, anti-abuse constraints and restored context.

Provider becomes unavailable after result load: refresh authoritative state and deny new call with explanation.

Network/authoritative read failure: no call handoff; show retry rather than false success.

Double tap/replay/uncertain action outcome: do not assume successful call authorisation; defer exact action protocol to backend specification.

OS dialler unavailable/cancelled: report handoff limitation without claiming answered call.

Provider journeys and screen specifications

Screen / state

Required experience

P-01 Entry

Clear choice to use customer experience or become provider; minimal steps, plain language

P-02 Registration

Phone OTP; progressive baseline; verified recovery email before public discoverability

P-03 Provider identity

Genuine recognisable face photo for individual; genuine business imagery and accountable manager for business

P-04 Service & coverage

Select governed categories, declare truthful service area and distinguish premises from current location

P-05 Availability

Explicit Available/Unavailable control with current state shown prominently; avoid ambiguous default

P-06 Mobile live GPS

Opt-in consent, clear on/off state, timestamp/freshness, permissions help; no false live label

P-07 Fixed workshop

Premises details and declared coverage; no continuous GPS requirement

P-08 Reviews

Read public reviews, provide one public response, report abuse

P-09 Protection

Private customer report/block without customer numerical reputation score

P-10 Account & recovery

Recovery, support, privacy, account closure and restricted history

5.1 Low-digital-literacy design requirements

Use one primary action per step, clear verbs, short explanations and visible progress.

Show practical examples for services and coverage; explain why each permission is requested.

Do not use icon-only controls for critical availability or contact actions.

Keep “not yet discoverable” separate from “currently unavailable”; show the precise next action.

Provide undo/confirmation for consequential edits and clear error recovery without losing form data.

Avoid jargon such as geofence, webhook, entitlement and stale token in user-facing copy.

Administration and public website interaction

Admin design must distinguish reported allegation, evidence review, protective suspension, decision, appeal and audit. A tightly held Super Administrator role oversees staff, roles, permissions and configuration, subject to non-bypassable privacy/legal controls and protective safeguards. All other staff have least-privilege effective access. Role/permission management UX is specified in §6.1–6.3; technical enforcement remains for Admin/Security specifications.

The public site should be mobile-first, accessible and SEO-indexable, with a straightforward explanation that Rodwork facilitates discovery and contact but does not verify job completion, set service prices or collect customer-provider service payments.

6.1 Super Administrator and staff access — proposed UX contract

APPROVED UX-RBAC-01 (18 Nov 2026): A protected Super Administrator has full platform-administration oversight, subject to mandatory privacy/legal/security constraints, and can create, edit, activate/deactivate staff accounts; define/edit roles; assign/revoke roles and granular permissions; inspect effective access and audit history. Staff access is least-privilege by default; examples of staff role names are illustrative, not mandatory.

Role examples (Administrator, Customer Support, Manager, Technical Support, Verification Officer, Moderation Officer, Finance/Revenue Officer) are illustrative, not mandatory seeded roles. Super Administrator can define roles and map named permissions; staff screens, menu entries and actions must reflect current effective access. The backend must independently enforce permissions regardless of visibility.

6.2 Administrative access management screens

Screen

Required experience / safe interaction

A-01 Staff directory

Search/filter staff by role/status; show active, inactive and pending; create staff account through an explicit invite/activation flow; avoid displaying secrets.

A-02 Staff details

Edit permitted identity/contact details; view assigned roles, direct overrides if permitted, and computed effective permissions; display who changed access and when.

A-03 Role catalogue

List custom roles with descriptions, staff count, permission summary and whether role is protected/system-level.

A-04 Role editor

Create/edit role name, description and grouped granular permissions; preview affected staff before saving; no accidental privilege escalation.

A-05 Assignment/revocation

Assign/remove roles and permitted direct grants; show before/after effective-access comparison; confirm sensitive changes and require re-authentication where appropriate.

A-06 Staff activation/deactivation

Show impact and confirmation; deactivation immediately prevents new access and invalidates active sessions, subject to backend enforcement.

A-07 Audit history

Filter attributable role, permission, account and configuration events; show actor, target, time, reason and outcome; no secret exposure.

A-08 Access denied / stale permissions

Explain that access is not authorised without leaking restricted data; refresh effective access after role changes; no silent continued access.

6.3 RBAC safeguards and pending decisions

APPROVED UX-RBAC-02/03/04/05 (18 Nov 2026): Prevent unreviewed self-escalation and removal/deactivation of the last active Super Administrator. Use role-first grants; direct individual grants are permitted only under explicit auditable policy, with their scope, duration and revocation visible. Require confirmation, step-up re-authentication and attributable audit records for high-risk changes. Restrict Super Administrator access to a very small trusted set and define controlled emergency recovery before launch. Exact enforcement, approver separation and recovery mechanisms belong in Security/Architecture/Backend documents and require further specification.

6.4 Voice-first customer home and search journey

APPROVED UX-VOICE-02 (18 Nov 2026): Visual hierarchy: (1) large labelled microphone button/voice action with “Tell us what service you need” and short sample request; (2) immediately visible accessible text search with equivalent submit control; (3) category browsing. Show editable recognition text and short clarification prompts when intent is ambiguous; never silently fabricate categories or providers. All three methods share the same authoritative discovery eligibility and ranking.

Step

Interaction and feedback

V-01 Start

Guest opens Discover. Prominent voice CTA; text and categories remain visible without login.

V-02 Permission

Tap microphone; explain microphone use; request OS permission only when needed. Denial leaves text/category search available.

V-03 Listen

Show recording indicator, stop/cancel controls, simple guidance and bounded listening duration; never imply background recording.

V-04 Transcribe

Show “Understanding your request…”; display recognized words as editable text before or during confirmation; no fabricated interpretation.

V-05 Interpret

Extract service intent and optional location/availability constraints; rules-first governed categories; if ambiguous, ask one short clarification with selectable alternatives.

V-06 Location

Use customer-permitted current location or user-selected search location; if denied, offer manual selection; no automatic permission bypass.

V-07 Discover

Use the same authoritative eligibility, declared coverage, availability and ranking contract as text/category search; mobile live-nearby uses consented GPS ≤15 minutes.

V-08 Results

Prioritise eligible relevant mobile live-nearby where applicable; show approximate distances, not precise provider movement; separate clearly identified fixed-location businesses and truthful non-live/unavailable states.

V-09 Contact

Open provider detail; guest OTP gate preserves provider/context; fresh deliberate Call tap and authoritative eligibility precede OS dialler.

6.5 Voice-search error, ambiguity and recovery states

Condition

UX response

Microphone permission denied/restricted

Explain briefly; offer OS-settings guidance and immediate text/category fallback.

Microphone unavailable/in use

Explain device limitation; allow retry and text/category search.

Silence / no speech

Show “We didn’t hear anything”; Retry or Type request.

Speech recognition failure

Keep any safe partial transcript; Retry, Edit text or Browse categories.

Poor/offline network

Show connectivity state; preserve input; text/category alternative where supported; no fake results.

Unclear or incomplete request

Ask a single plain-language question, e.g. “Do you need an AC repairer or installer?”; allow edit.

Unknown service category

Offer closest governed categories or manual category browsing; do not invent a provider/category.

Location permission denied

Manual location picker; explain approximate location effect; never block guest search.

No eligible nearby providers

Explain no matches for selected service/location; allow changing search area without silently expanding coverage.

AI/speech provider unavailable

Explain voice is temporarily unavailable; provide text/category search with same eligibility rules.

Customer correction / repeat

Editable transcript and prominent Try again; preserve search context and avoid accidental repeated calls.

6.6 Voice privacy, reliability and technical cross-references

APPROVED UX-VOICE-03 (18 Nov 2026): Use evidence-based speech quality, language support and latency thresholds before release; never claim support for unvalidated accents or languages. UX discloses microphone permission, indicates active recording, supports cancel and manual correction, minimises collection, and avoids raw speech/transcript leakage in logs. Technical vendor, costs, privacy controls and benchmark methods remain pending Technical Architecture/Security/QA specification.

Visual identity and component system

Element

Approved direction / proposed specification

Brand anchors

APPROVED UX-VOICE-01/02: prominent voice-first MVP search, permission-based microphone, editable transcript, short clarifications and accessible text/category alternatives. Separate SOT/PRD editorial alignment authorised but pending.

Style

Sleek, modern, welcoming, restrained neumorphic-inspired — approved direction

Themes

Light/dark with user-controlled switch — approved

Accessibility

Target WCAG 2.2 AA as applicable; readability over decoration — approved

Typography

Readable sans-serif family and numeric scale — specific family pending PO/design review

Controls

Clearly bounded primary/secondary buttons, labelled toggles, explicit loading/error/disabled states — proposed implementation detail

Spacing and surfaces

Consistent scale, restrained shadows, adequate contrast; avoid shadow-only differentiation — proposed

Iconography

Consistent labelled icons for essential actions — proposed

Imagery

Authentic, permissioned Nigerian service contexts; no misleading credential imagery — proposed

Motion

Minimal purposeful motion; respect reduced-motion preferences — proposed

Cyan on white or white on cyan must be contrast-tested; do not assume brand colours meet text contrast in every pairing. Dark-mode shadows and elevation must not conceal actionable boundaries.

Accessibility, device and network behaviour

Support screen readers, accessible labels, sensible focus order, font scaling and reduced motion.

Make essential actions usable with touch, keyboard where applicable, and assistive technology.

Use readable content on affordable Android screens and degraded networks.

Differentiate loading, stale, unavailable, denied and unknown states.

Do not rely on colour alone to communicate verification, availability or moderation state.

Exact minimum supported OS versions, screen sizes, touch-target measurements and performance thresholds require technical validation and PO acceptance.

Deferred and inactive experience boundaries

Capability

Treatment

Voice search

Voice-first guest discovery, voice permission/recognition/error recovery, editable interpretation and consistent eligible results; text and category fallback remain accessible.

Customer temporary live sharing

Subsequent release; approved default 30 min, options 15/30/60/120, revocable, recipient-specific, max 120 per authorised session

Chat / VoIP / booking

Not initial-release requirements

Premium, Featured, Ads

Commercially inactive; no purchase CTA or paid entitlement before independent activation

Paystack

Selected default for future Rodwork commercial products; no initial customer-provider service payment

Full browser marketplace

Not initial release; informational public site only

Acceptance and handoff criteria

Every initial-release screen must trace to an approved SOT/PRD requirement or later explicit PO decision. Voice-first MVP is approved under UX-VOICE-01; the older PO-PRD-01 deferral requires separately authorised SOT/PRD editorial alignment before implementation handoff.

Guest can browse and inspect without account; Call requires OTP and a fresh deliberate action.

Provider coverage and location semantics remain truthful; fixed workshops are not penalised for missing mobile GPS.

Unavailable, suspended and deactivated provider call states are safe and understandable.

Reviews do not claim independently verified completed jobs.

Every core screen has loading, empty, error, permission-denied and accessibility states where relevant. Voice search additionally covers recording, silence, transcription, ambiguity, manual correction, no matches, network/service failure and text/category fallback.

No commercially inactive product is purchasable; deferred features are not presented as launch commitments.

All UX proposals and open decisions receive explicit Product Owner resolution before implementation handoff.

Open Product Owner decisions — not approved by this draft

ID

Decision / options

Recommendation / gate

UX-D01

Customer primary navigation: 3 areas vs 4+ tabs

Three simple areas; resolve before wireframes

UX-D02

Provider primary navigation: dashboard tabs vs guided task home

Guided task home with clear availability; resolve before wireframes

UX-D03

Voice-first microphone as primary action; text field immediately accessible; minimal service/location/availability filters; shared backend ranking authority

Recommend one shared search contract; resolve before wireframes and align PO-PRD-01 release scope

UX-D04

Exact availability and live-GPS user-facing labels

Plain-language distinct labels; resolve before UI sign-off

UX-D05

Typography, neutral palette, contrast-verified tokens and component sizing

Design-system validation; resolve before high-fidelity approval

UX-D06

Detailed provider verification badges and evidence wording

Only evidence-backed claims; coordinate with Security/Admin before build

UX-D07

Public website information architecture and content ownership

Simple indexable pages; resolve before public-site build

UX-D08

Device/OS accessibility support matrix

Evidence-led thresholds; resolve before mobile QA approval

UX-D09

Saved providers feature

Exclude from MVP unless separately approved; can defer

11.1 Voice-first and RBAC decisions — individually APPROVED by PO (18 Nov 2026); detailed implementation remains pending

APPROVED PO DECISION (18 Nov 2026) — UX-VOICE-01 — Confirm voice search as required MVP scope and authorise explicit SOT/PRD alignment, replacing earlier PO-PRD-01 voice deferral. Voice MVP scope approved; feasibility and acceptance evidence remain required thresholds are defined.

APPROVED PO DECISION (18 Nov 2026) — UX-VOICE-02 — Confirm voice-first home hierarchy, editable transcript, clarification prompts, and equally authoritative text/category fallback. Approved.

APPROVED PO DECISION (18 Nov 2026) — UX-VOICE-03 — Decide minimum supported speech languages/accents, quality and latency thresholds after real-user validation; do not advertise unsupported languages. Approved direction: evidence-led approval.

APPROVED PO DECISION (18 Nov 2026) — UX-RBAC-01 — Approve protected Super Administrator role and configurable granular staff roles. Approved direction: approve with non-bypassable legal/privacy limits.

APPROVED PO DECISION (18 Nov 2026) — UX-RBAC-02 — Self-privilege changes and last Super Administrator protection. Approved direction: forbid self-escalation and last-admin removal; independent recovery/approval path to be designed.

APPROVED PO DECISION (18 Nov 2026) — UX-RBAC-03 — Individual permission overrides vs role-only assignments. Approved direction: role-first; allow audited time-bound direct grants only with explicit policy.

APPROVED PO DECISION (18 Nov 2026) — UX-RBAC-04 — Sensitive action confirmation and re-authentication. Approved direction: step-up checks and attributable audit for high-risk access changes.

APPROVED PO DECISION (18 Nov 2026) — UX-RBAC-05 — Minimum number of Super Administrators and emergency access recovery. Approved direction: very small controlled set, with documented break-glass procedure.

Revision and approval register

Version

Date

Change

Status

1.0

17 Nov 2026

Initial UX/UI draft grounded in approved SOT/PRD and subsequent decisions

Draft — awaiting Product Owner review

1.1

18 Nov 2026

Targeted voice-first MVP and configurable Super Administrator RBAC UX revision; cross-document conflict explicitly flagged

Draft — awaiting Product Owner review

1.2

18 Nov 2026

Incorporated eight explicitly approved UX voice and RBAC decisions; clarified supersession and open technical dependencies; unrelated draft material preserved

Draft — awaiting separate consolidated PO approval

Approval control: Eight UX-VOICE and UX-RBAC recommendations were explicitly approved on 18 November 2026. This consolidated Draft v1.2 still requires separate Product Owner review and approval. The SOT/PRD voice-scope wording must be reconciled before implementation; do not edit those documents in this task.

Product Owner decision incorporation — controlled v1.2 addendum

Authority: Product Owner instruction dated 18 November 2026 approving all eight recommendations, with no additional conditions. The approval applies to the named decisions, not to the complete UX document, technical design, SOT/PRD edits, implementation or launch.

Decision

Approved direction

Unresolved dependency

UX-VOICE-01

Voice-first search is a genuine required MVP capability; separately align SOT and PRD

SOT/PRD editorial reconciliation; feasibility and QA

UX-VOICE-02

Prominent microphone; editable transcript; short clarification; text/category alternatives

Final wireframes, accessible copy, state acceptance

UX-VOICE-03

Evidence-led thresholds; no unsupported language claims

Nigerian speech evaluation, performance and release criteria

UX-RBAC-01

Protected Super Administrator and configurable granular staff roles/permissions

Backend enforcement and permission catalogue

UX-RBAC-02

No unreviewed self-escalation or last-admin removal

Independent authorisation and recovery contract

UX-RBAC-03

Role-first; direct grants only under explicit auditable policy

Direct grant scope, expiry and approval policy

UX-RBAC-04

Sensitive changes require confirmation, step-up authentication and audit

Action classification and technical enforcement

UX-RBAC-05

Very few trusted Super Administrators; controlled emergency recovery

Exact staffing threshold and break-glass runbook before launch

13.1 Remaining UX decisions not included in this approval

UX-D01, UX-D02, UX-D04–D09 remain proposals pending their own review. UX-D03 is approved only to the extent covered by UX-VOICE-01/02 and previously approved common eligibility/ranking rules; exact filter layout remains a UX design decision. Do not infer approval of saved providers, exact typography, new admin role seeds or technical implementations.

13.2 Cross-document consistency and release gates

Business SOT and PRD: separately update the historical voice deferral to reflect UX-VOICE-01, preserving version history and other approved policies. No edits to these documents were made here.

Technical Architecture: assess microphone capture, speech-to-text, deterministic taxonomy matching, optional constrained AI interpretation, service degradation, data cost and latency; do not assume an AI model is needed for every step.

Backend and Mobile Implementation Specifications: enforce one authoritative eligibility/ranking contract across voice, text and categories; specify native permission states, transcript correction, role grants, protected admin actions and session revocation.

Security and Privacy: define staff re-authentication, least privilege, audit integrity, emergency recovery and speech-data minimisation.

QA: validate representative Nigerian accents and language claims, affordable Android devices, degraded network, no-result/ambiguity recovery, and adversarial RBAC privilege changes.

The prior G1–G6 and EO-05 evidence gates remain open. Synthetic tests are not proof of production readiness.

13.3 Approval request

Product Owner to review this Draft v1.2 for consistency and completeness. No consolidated UX/UI Specification approval is inferred. Implementation, Stage 2 Technical Architecture drafting and modifications to local project directories are not authorised by this document.


RODWORK  •  CONSOLIDATED REVIEW DRAFT v1.3  •  NOT IMPLEMENTATION AUTHORISATION

Controlled consolidation and decision reconciliation

Effective decision record: 18 November 2026. Approval of all UX-D01–D09 and DOC-C01–D04 was expressly supplied by the Product Owner. These are approved individual decisions; the newly consolidated document is pending final approval.

Approved UX decisions

UX-D01 — APPROVED: Customer navigation: Discover, Recent Contacts, Account; no Saved Providers in MVP.

UX-D02 — APPROVED: Guided provider home prioritising discoverability, availability and next required action; simple navigation for remaining tasks.

UX-D03 — APPROVED: Voice-first hierarchy with visible text/category alternatives; minimal service, location and availability filters; one canonical discovery policy.

UX-D04 — APPROVED: Plain-language Available, Unavailable, Live Nearby, Location Not Currently Live and Fixed Location labels; no response/GPS guarantees.

UX-D05 — APPROVED: Deep blue #000066, cyan #03FEFE and white #FFFFFF; accessible light/dark, restrained modern style; exact tokens/font/dimensions require validation.

UX-D06 — APPROVED: Only evidence-specific phone/email/business-details verification labels where supported; no unsupported certification claims.

UX-D07 — APPROVED: Lightweight indexable informational website: introduction, providers, FAQ, support, safety, legal/privacy, app links.

UX-D08 — APPROVED: Evidence-led Android/iOS support with affordable Android and accessibility priority; exact minimum OS versions deferred.

UX-D09 — APPROVED: Saved Providers deferred beyond MVP; approved privacy-limited Recent Contacts retained.

Approved cross-document decisions

DOC-C01 — APPROVED: Voice-first discovery is mandatory MVP; supersedes PO-PRD-01 voice deferral. Temporary customer-to-provider live sharing remains deferred.

DOC-C02 — APPROVED: Protected Super Administrator, granular backend-enforced RBAC, self-escalation/last-admin safeguards, step-up, attributable audit and controlled recovery.

DOC-C03 — APPROVED: Reconcile all source histories with later explicit approvals; historical superseded text is archival only.

DOC-C04 — APPROVED: Foundational documentation phase can close after final consolidated document approval; open technical/legal/commercial gates carry forward.

Controlling release-scope reconciliation

Voice search: REQUIRED FOR MVP. A prominent microphone, permission-based capture, editable transcript, short clarifications, Nigerian-accent evidence gates and visible text/category fallbacks are binding. Earlier PRD and PRD addendum claims that voice is deferred are superseded and retained only as historical source records.

Customer temporary live-location sharing: DEFERRED RELEASE, not part of initial MVP. Mobile provider consented live GPS, explicit availability and ≤15-minute freshness are initial-release requirements; fixed workshops are eligible without continuous GPS.

Admin RBAC: protected Super Administrator with role-first granular permissions; direct grants only under explicit auditable policy; no self-escalation or last-admin removal; step-up and attributed audit for high-risk actions. Precise recovery and dual-control mechanics require security specification.

Approved architecture baseline and remaining evidence

Architecture baseline: consolidated Technical Architecture v1.2 was expressly approved by the Product Owner before this consolidation. ARCH-APP-01 separately approved ARCH-D01–D14 as architecture principles, not implementation details. Preserve Laravel modular monolith, React Native Community CLI/Bare, MySQL primary database, React admin, one role-based mobile app, three separate Git repositories (backend/, app/, admin/), backend-owned versioned API contracts, rules-first voice/AI, privacy-protected location, and protected Super Administrator RBAC. Exact providers, numeric quality thresholds, native SDKs, security protocols, production sizing, and release mechanisms remain open.
Evidence gates G1–G6 and EO-05 are OPEN. Synthetic/documentary checks are not live backend evidence. The directories are not to be modified by this consolidation.

Outstanding downstream work (not unapproved policy decisions)

Open for later phases, NOT blockers to recording current policy: speech recognition vendor and Nigerian-accent benchmarks; maps/geocoding, OTP and push vendors; MySQL spatial/load benchmarks and precise schema; native background location/voice/dialler tests; exact call-authorisation expiry and EO-05 handoff; hosting/region/backups; role-recovery and dual-control workflow; API compatibility and repository branch governance; exact accessibility/OS support thresholds; privacy/legal reviews; category taxonomy; moderation deadlines; commercial prices, activation and payment validation. G1–G6 and EO-05 remain OPEN. No implementation, public launch or monetisation activation is approved.

Source history and supersession rule

The source body preceding this reconciliation section includes historical draft covers, approval requests, tables and addenda. Any earlier statement saying UX-D01–D09 are pending, voice is deferred, UX v1.2 is unapproved, or Architecture v1.2 is unapproved is superseded by the explicit later decisions recorded above. The previously approved UX v1.2 and Architecture v1.2 remain approved historical baselines; this v1.3 consolidation is not approved merely because those predecessors were approved.

UX-specific: UX-D09 explicitly defers Saved Providers; the proposed navigation uses Recent Contacts instead. Detailed typography, component sizing and exact OS minimums are validation tasks, not implicitly approved numerical specifications.

Final consolidated review gate

STATUS: APPROVED DOCUMENTATION BASELINE — Consolidated v1.3 (Product Owner). No implementation, launch or commercial activation authority arises from documentation baseline approval alone. See `contracts/ROD-PO-005-DECISION-ADDENDUM.md`.

RODWORK  •  CONSOLIDATED REVIEW DRAFT v1.3  •  NOT IMPLEMENTATION AUTHORISATION