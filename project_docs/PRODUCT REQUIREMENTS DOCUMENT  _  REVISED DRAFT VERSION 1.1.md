Rodwork Product Requirements Document

CONTROLLED CONSOLIDATION v1.3  |  18 November 2026

> **PO AMENDMENT (1 December 2026):** §6, §PRD-D02 superseded in part by `ROD-PO-RECOVERY-AMD-002` (recovery email is optional for providers and customers; 7-day email auto-suspend removed).
>
> **PO AMENDMENT (26 November 2026):** Product Owner has expanded Initial MVP Release scope to include Paystack, Premium/Ads, and Customer Live-Location sharing. See `ROD-PO-REVENUE-AMD-001.md`. This supersedes prior deferrals of PRD-M01–M05 and PRD-L03 for MVP classification. Build timeline: M18–M20 after M17.
>
> **PO AMENDMENT (27 November 2026):** Contextual Advertising (PRD-M04) is deferred to post-launch. MVP launches with Premium + Featured Promotions only. See `ROD-PO-REVENUE-AMD-002.md`.

CONTROLLED CONSOLIDATION NOTICE — 18 NOVEMBER 2026

Status: APPROVED DOCUMENTATION BASELINE — Consolidated v1.3 (Product Owner). Historical nested draft STATUS text below is superseded for approval authority only; substantive historical content is preserved for audit. See `contracts/ROD-PO-005-DECISION-ADDENDUM.md`. Prior UX/UI v1.2 and Technical Architecture v1.2 approvals remain valid within this consolidation.

Authority: Later explicit Product Owner decisions supersede contradictory earlier draft statements. The historical source text below is retained for audit and is not an independent source of current approval status. Read the current decision register and controlled reconciliation section before interpreting any older sign-off, draft status, or release classification.

Boundaries: Documentation reconciliation only. No application code, Git initialisation, package installation, local project-folder changes, vendor commitments, paid calls, deployment, commercial activation, or launch authorised.

Current controlling decision summary

Approved individual decisions: UX-D01–UX-D09; DOC-C01–DOC-C04; UX-VOICE-01–03; UX-RBAC-01–05; ARCH-APP-01 architectural principles. UX/UI v1.2 and Technical Architecture v1.2 were separately approved by the Product Owner. The four v1.3 consolidation documents are submitted for separate final review.

Voice-first MVP mandatory; temporary customer live-location sharing deferred; three separate application Git repositories, Bare React Native, MySQL and Laravel modular monolith remain the approved architecture baseline. G1–G6 and EO-05 remain open.

Preserved source content (historical status text may be superseded)

RODWORK  /  PRODUCT REQUIREMENTS

RODWORK

PRODUCT REQUIREMENTS DOCUMENT  |  REVISED DRAFT VERSION 1.1

17 November 2026  •  Consolidated for separate Product Owner review and approval

Authority: Rodwork Business Source of Truth — Consolidated Review Draft v1.1, explicitly approved by Product Owner on 17 November 2026\.

This revised PRD is NOT approved. Seven PO-PRD decisions (01–07) have been approved individually, but the complete consolidated PRD requires separate explicit Product Owner approval. This document is not technical architecture, an engineering roadmap, a Cursor instruction, implementation authorisation, research expenditure approval, deployment, commercial activation, legal clearance or launch approval.

1\. Document governance and interpretation

Control

Value

Document

Rodwork PRD — Revised Draft v1.1

Approval status

DRAFT — seven individual PO-PRD decisions approved; consolidated PRD pending separate PO approval

Business authority

Business SOT v1.1 — approved 17 Nov 2026

Binding hierarchy

Approved SOT and later explicit PO decisions \> this PRD draft recommendations

Scope

Product behaviour, user journeys, rules, acceptance criteria, open decisions

Excluded

Technical architecture, database/API design, implementation tasks, roadmap, launch and monetisation activation

1.1 Status legend

APPROVED POLICY → PRODUCT REQUIREMENT means a testable expression of the approved Business SOT; APPROVED PO-PRD DECISION means an expressly approved product-level decision incorporated into this revised draft. DEFERRED means approved capability or detail whose release, values or implementation are not yet authorised. VALIDATION REQUIRED means evidence, legal or operational confirmation is needed. This entire consolidated document remains DRAFT pending separate Product Owner sign-off.

1.2 Change history

Version

Date

Change

Approval

1.0

17 Nov 2026

Initial PRD draft grounded in approved Business SOT v1.1; includes open decisions and acceptance criteria

Pending

1.1

17 Nov 2026

Consolidated PO-PRD-01–07 approvals; clarified release phases, product surfaces, acceptance, traceability and approval boundaries

Pending separate PRD sign-off

2\. Product purpose, users and outcomes

Rodwork enables people in Nigeria to discover and directly contact relevant individual service providers and service businesses. It does not book, manage, allocate, monitor, certify completion of, or process payment for customer-provider jobs. Subsequent service negotiation and payment occur outside Rodwork.

User

Primary need

Important boundary

Guest customer

Explore relevant services and provider profiles

Cannot initiate provider call until lightweight OTP registration

Registered customer

Contact providers and optionally review/report

Call tap is not proof of answer or completed service

Mobile individual provider

Maintain discoverable profile and optional fresh live availability

Location sharing opt-in and provider-controlled

Fixed workshop/business

Display premises and service coverage

No mandatory continuous live GPS

Business account manager

Manage an accountable business presence

Business reputation separate from personal history

Platform operator

Moderate, govern taxonomy and privacy

Restricted, audited permissions

Advertiser

Run screened contextual advertising if activated

No unrestricted targeting or covert ranking advantage

2.1 Product outcomes and measurement

Desired outcomes: useful nationwide search, clear contact initiation, truthful provider presence, inclusive onboarding, safe reporting and accountable operations. Measurement proposals (not approved numerical targets): search-to-profile-open rate, profile-to-call-tap rate, relevant-result availability, provider profile completion, fresh mobile location eligibility, search correction frequency, user-reported discovery quality, report-resolution quality and privacy incidents. Do not interpret call taps as completed jobs or service revenue.

3\. Scope boundaries and proposed release classification

Category

Classification

Basis

Guest text discovery, profiles, OTP-gated direct calls

INITIAL RELEASE — REQUIRED

RD-13; PO-PRD-01

Mobile live-nearby provider GPS ≤15 minutes; fixed workshops

INITIAL RELEASE — REQUIRED

RS-02; PO-PRD-01

Reviews, reports, blocking, moderation and essential admin

INITIAL RELEASE — REQUIRED

RD-14; RS-03/04; PO-PRD-01

One mobile app with role-specific customer/provider experiences

INITIAL RELEASE — REQUIRED

PO-PRD-02

Responsive, indexable informational website

INITIAL RELEASE — REQUIRED

PO-PRD-03

Temporary customer live-location sharing

APPROVED CAPABILITY — DEFERRED RELEASE

RS-01; PO-PRD-01

Voice-first search and editable transcription

INITIAL RELEASE — REQUIRED; validated languages only

RS-11; PO-PRD-01/05

Premium, Featured Promotions, Contextual Advertising

APPROVED MODELS — Premium + Featured Promotions in MVP; Contextual Advertising deferred post-launch (see `ROD-PO-REVENUE-AMD-002.md`)

RD-19/28; RS-07/08/09/13; ROD-PO-REVENUE-AMD-002

Full interactive browser marketplace

NOT REQUIRED IN INITIAL RELEASE

PO-PRD-03

Managed bookings, job tracking, escrow, service payment

OUT OF PRODUCT SCOPE

RD-01; Business SOT

Initial-release scope is approved under PO-PRD-01, subject to the Business SOT and release readiness. Nationwide access and acquisition without artificial geographic or service-category barriers remain binding under RD-29 revised Option A. Temporary customer live-location sharing and voice search remain approved capabilities. Commercial products are inactive until independently authorised. Release classification is not launch authorisation.

4\. Customer discovery and contact

PRD-C01 — Guest discovery

Status: APPROVED POLICY → PRODUCT REQUIREMENT

A guest can select or permit a search location, search by text, view relevant provider results and inspect public provider details without account registration. Search location is not automatically the customer’s permanent profile address.

Acceptance evidence: Given no signed-in account, a user can search and view public results; no OTP gate appears before ordinary browsing.

PRD-C02 — Phone-first call gate

Status: APPROVED POLICY → PRODUCT REQUIREMENT

The prominent provider-profile call action requires lightweight phone OTP registration for guests. The system preserves the selected provider/context and requires an explicit second call tap after registration.

Acceptance evidence: Given a guest taps Call, the registration flow completes and returns to the same provider; no automatic call occurs; a deliberate tap invokes the device dialer.

PRD-C03 — Call-initiation semantics

Status: APPROVED POLICY → PRODUCT REQUIREMENT

The platform may record an account-linked call-button initiation reference for the approved limited purposes; it must not claim that the call was answered, a job was performed, or money changed hands.

Acceptance evidence: User-facing and admin labels distinguish call tap from answered call/completed job; no service transaction record is created.

PRD-C04 — Result relevance and sponsored separation

Status: APPROVED POLICY → PRODUCT REQUIREMENT

Results reflect relevant services, provider eligibility, customer search intent, appropriate proximity and truthful coverage. Premium does not alter organic rank. Paid Featured Promotions and external advertising, if activated, are visibly labelled and separated.

Acceptance evidence: A Premium-only status change cannot improve organic ranking; sponsored inventory carries clear disclosure; irrelevant providers are not misrepresented as local.

5\. Provider onboarding, roles and profiles

PRD-P01 — Progressive provider onboarding

Status: APPROVED POLICY → PRODUCT REQUIREMENT

Providers complete a practical baseline progressively: phone OTP, required truthful individual/business details, services, coverage, appropriate location/availability, imagery, and verified recovery email before public discoverability. Category-specific legally required checks apply only where justified.

Acceptance evidence: Incomplete or unverified provider is not publicly discoverable; completed eligible profile can become discoverable without universal heavy ID/credential verification.

PRD-P02 — Distinct personal and business identity

Status: APPROVED POLICY → PRODUCT REQUIREMENT

One personal account may act as customer and individual provider. Managed business profiles have accountable authorised managers, genuine business imagery, truthful premises where claimed and separate business reputation.

Acceptance evidence: Business reviews are not silently merged with individual provider reviews; business profile cannot exist without accountable management.

PRD-P03 — Truthful verification language

Status: APPROVED POLICY → PRODUCT REQUIREMENT

OTP, recovery email, photographs or business imagery do not independently confer “identity verified”, “certified” or guaranteed competence status.

Acceptance evidence: No public badge or copy makes unsupported certification/competence claims.

PRD-P04 — Provider self-management

Status: APPROVED POLICY → PRODUCT REQUIREMENT

Provider can update truthful service categories, coverage, profile fields and availability within governed rules; can privately report or block abusive customers.

Acceptance evidence: Changes respect validation and moderation; blocking/reporting does not create public customer ratings.

6\. Location, proximity and sharing

PRD-L01 — Mobile live-nearby eligibility

Status: APPROVED POLICY → PRODUCT REQUIREMENT

A mobile provider explicitly opts in to live GPS and declares availability. For live-nearby eligibility, last location age must not exceed 15 minutes (RS-02); stale providers can still appear in other truthful discovery contexts.

Acceptance evidence: A mobile provider with GPS older than 15 minutes is not labelled live-nearby; fixed workshops remain eligible without continuous GPS.

PRD-L02 — Fixed workshop discovery

Status: APPROVED POLICY → PRODUCT REQUIREMENT

A fixed service business may be found through its truthful premises and coverage, with distinct presentation from a mobile provider’s current GPS.

Acceptance evidence: Workshop can appear in relevant results while live GPS is off; premises and coverage are not mislabelled as live position.

PRD-L03 — Customer temporary sharing

Status: APPROVED POLICY → PRODUCT REQUIREMENT

Only with explicit customer consent may the selected/contacted provider receive temporary live location. Default is 30 minutes, options 15/30/60/120, maximum 120 per individually authorised session; explicit renewal and immediate revocation; static pin is separate.

Acceptance evidence: No recipient receives access without opt-in; expiry/revocation stops further authorised access; no automatic extension or general movement-history archive.

PRD-L04 — Location privacy and graceful degradation

Status: APPROVED POLICY → PRODUCT REQUIREMENT

Use approximate distances and location representations appropriate to privacy; denied GPS permission must permit user-selected location and truthful alternative search.

Acceptance evidence: User can search with GPS denied; provider status and distances do not falsely imply precise live tracking.

7\. Search, voice and taxonomy

PRD-S01 — Dynamic service taxonomy

Status: APPROVED POLICY → PRODUCT REQUIREMENT

Service categories, subcategories, synonyms and relevant coverage terms are governed through restricted, auditable administration. Renames/retirements preserve existing profile/review history.

Acceptance evidence: A category rename does not erase historical references or reviews; unauthorised operators cannot alter taxonomy.

PRD-S02 — Editable voice transcription and fallback

Status: APPROVED POLICY → PRODUCT REQUIREMENT

Voice search is NOT optional and permission-based. Recognised text is displayed for correction; independent text search remains functional if microphone access is denied, recognition fails or a language is unsupported.

Acceptance evidence: A user can correct a mistranscription; denied microphone permission never blocks text discovery.

PRD-S03 — Validated progressive languages

Status: APPROVED POLICY → PRODUCT REQUIREMENT

English (including Nigerian accents), Nigerian Pidgin and relevant indigenous languages are evaluation candidates, not guaranteed launch support. Only languages validated for recognition and relevant service terminology may be advertised as supported.

Acceptance evidence: Unvalidated language cannot be marked supported; actual supported-language list is disclosed accurately.

APPROVED PO-PRD-05: Use governed service taxonomy, synonyms and deterministic location/eligibility/ranking first. Use selective constrained language-model interpretation only for ambiguous requests; user clarification is preferred where needed. AI cannot invent providers/categories or override safety, eligibility, ranking, moderation, payment or legal rules. OpenAI is an evaluation candidate, not an approved or exclusive vendor. Voice transcription is mandatory for MVP under later UX-VOICE-01 and DOC-C01; the earlier PO-PRD-01 deferral is superseded.

8\. Reviews, trust, moderation and customer protections

PRD-T01 — Review eligibility

Status: APPROVED POLICY → PRODUCT REQUIREMENT

A registered customer with a valid account-linked provider contact-initiation reference may submit one active public review per customer-provider pair, with optional 1–5 stars and optional short text. No proof of completed work is required.

Acceptance evidence: No review without valid contact reference; a second review updates the active review rather than adding a duplicate; no completion verification prompt.

PRD-T02 — Review integrity

Status: APPROVED POLICY → PRODUCT REQUIREMENT

Customers can edit their review; relevant edit history is preserved internally. Providers can post one public response subject to moderation. Reporting, proportionate action and appeal are available.

Acceptance evidence: Editing preserves internal audit history; public provider response is bounded to one active response; report flow does not expose private reporter identity without justified basis.

PRD-T03 — Customer reporting and blocking

Status: APPROVED POLICY → PRODUCT REQUIREMENT

Providers may privately report/block abusive customers. No public customer review system or numerical customer reputation score exists at launch.

Acceptance evidence: No customer star rating or numerical trust score appears; private reports are access-restricted.

PRD-T04 — Risk-based moderation

Status: APPROVED POLICY → PRODUCT REQUIREMENT

Reports are handled through proportionate categories, evidence, safety response, notice where appropriate, appeal and audit. Exact response and appeal deadlines remain deferred (RS-04).

Acceptance evidence: Moderation decisions record basis and accountable actor; no unapproved numeric SLA appears as policy.

PRD-T05 — Recent contact references

Status: APPROVED POLICY → PRODUCT REQUIREMENT

Provider-facing Recent Rodwork Contacts are visible for 30 days; ordinary restricted contact references are retained for 180 days. New review eligibility requires a still-valid reference, with minimum necessary historical linkage for existing reviews or justified cases.

Acceptance evidence: Provider-facing reference disappears after 30 days; ordinary reference expires after 180 days absent justified exception; existing review does not disappear solely due to reference expiry.

9\. Privacy, account closure and security requirements

PRD-D01 — Purpose-based retention

Status: APPROVED POLICY → PRODUCT REQUIREMENT

Data retention is category-specific, limited and governed. Preserve RS-01 sharing durations and RS-03 contact periods. Other numerical retention/deletion deadlines are deferred pending validation.

Acceptance evidence: No blanket indefinite retention rule; administrators cannot silently weaken existing fixed limits or revive expired consent.

PRD-D02 — Controlled account closure

Status: APPROVED POLICY → PRODUCT REQUIREMENT

Authorised users can request closure. Public provider discoverability ends appropriately; unnecessary data is deleted/anonymised subject to restricted justified review, investigation, legal, accounting and audit preservation.

Acceptance evidence: Closure does not leave an active discoverable provider profile; neither blanket immediate deletion nor indefinite public display is assumed.

PRD-D03 — Permissions and audit

Status: APPROVED POLICY → PRODUCT REQUIREMENT

Sensitive personal data, reports, financial adjustments, configuration and administrative actions require appropriate restricted roles, traceable actions and lawful purpose.

Acceptance evidence: An ordinary user cannot access another user’s reports or location-sharing history; material admin changes are attributable and reviewable.

10\. Monetisation and platform payment — inactive by default

PRD-M01 — Independent commercial activation

Status: APPROVED POLICY → PRODUCT REQUIREMENT

Premium, Featured Promotions and Contextual Advertising are separate optional revenue models, each commercially inactive until explicit readiness and activation approval. Free discovery remains useful.

Acceptance evidence: Inactive models cannot be purchased or silently charged; one model may remain inactive when another is approved.

PRD-M02 — Premium membership

Status: APPROVED POLICY → PRODUCT REQUIREMENT

One optional monthly provider Premium plan; useful enhanced benefits and separately purchased promotion discount are governed and disclosed. Premium does not improve organic rank; no included automatic promotion credits. Exact price/benefits/discount and retry/grace terms are deferred.

Acceptance evidence: Premium status alone never changes organic rank; cancellation stops future renewals while honouring agreed paid terms.

PRD-M03 — Featured Promotions

Status: APPROVED POLICY → PRODUCT REQUIREMENT

Eligible Free/Premium providers may separately buy fixed-duration labelled placement eligibility with governed capacity and plausible opportunity; no guaranteed impressions, calls, jobs or revenue. Voluntary offline time ordinarily consumes duration; material platform-caused underdelivery receives fair documented remedies.

Acceptance evidence: Promotion is visibly sponsored; reports distinguish platform-observed impressions, profile opens and call taps from real-world outcomes.

PRD-M04 — Contextual Advertising

Status: APPROVED POLICY → PRODUCT REQUIREMENT — DEFERRED TO POST-LAUNCH (see `ROD-PO-REVENUE-AMD-002.md`)

Proportionately screened external advertisers may purchase clearly labelled relevant inventory with controlled density and appropriate broad-location/search-category context. No targeting using private communications, reports or customer location-sharing history.

Acceptance evidence: Ad placement is distinguishable from organic results and Featured Promotions; prohibited private-data targeting is unavailable.

PRD-M05 — Paystack default and payment integrity

Status: APPROVED POLICY → PRODUCT REQUIREMENT

Paystack is the selected default gateway for Rodwork’s own commercial products, subject to validation. Grant paid entitlements only after reliable confirmed payment, once per purchase. Reconcile uncertain/duplicate/disputed outcomes; provide transparent fees, fair refunds and audited adjustments.

Acceptance evidence: Uncertain payment does not trigger success claim or duplicate entitlement; no customer-provider job payment/escrow feature exists.

DEFERRED: Paystack methods, fees, settlement, retries, reconciliation timelines, technical integration, commercial prices, promotion/ad inventory and activation dates.

11\. Administration and business configuration

PRD-A01 — Restricted dynamic governance

Status: APPROVED POLICY → PRODUCT REQUIREMENT

Authorised administrators can manage appropriate mutable categories, synonyms, coverage, profile fields, business thresholds, privacy policies and commercial settings through restricted, versioned and auditable controls. Legal/privacy/safety limits are not bypassable.

Acceptance evidence: Material policy change has an attributable version/history; an unauthorised actor cannot edit commercial payment destinations or consent limits.

PRD-A02 — Truthful operations reporting

Status: APPROVED POLICY → PRODUCT REQUIREMENT

Admin and provider-facing analytics may report platform-observed activity only, without inferring answered calls, completed services or provider earnings.

Acceptance evidence: No dashboard labels a call tap as completed service or verified revenue.

12\. Public website and cross-interface requirements — PO-PRD-03 approved

APPROVED PO-PRD-03: The initial release requires a lightweight, responsive, publicly indexable informational website. Required public content includes product introduction, About, Contact/Support, FAQs, public legal/privacy/provider policies, relevant guidance, announcements and mobile-app links. It is not a full interactive browser marketplace. The website must not expose restricted administration or private provider/customer data.

Option

Benefits

Costs/risks

Recommendation

Laravel-rendered public informational pages

Indexable, low duplication, familiar maintenance

Shared application/deployment concerns

Preferred candidate if operationally simple

Separate static informational site

Fast, cheap hosting, good SEO and isolation

Content updates/deployment process; duplicated governance

Equally viable alternative

Separate React public web app

Supports future interactive browser journeys

More build, hosting and maintenance overhead

Do not choose for static information alone

Mobile-app-only content

Fewer surfaces

Weak public discoverability, legal/support access

Not preferred

APPROVED PO-PRD-03: Provide indexable, mobile-accessible public information, understandable safety and marketplace disclaimers, and accessible legal/support materials. Laravel-rendered pages and a static site are assessment candidates only; hosting, rendering, content-management implementation and deployment remain architecture decisions. Full browser marketplace functionality is not in the initial-release requirement.

13\. Experience, brand and accessibility — PO-PRD-04 approved

APPROVED PO-PRD-04: Brand anchors are deep blue \#000066, bright cyan \#03FEFE and white \#FFFFFF, supplemented by accessible neutral and semantic colours. Adopt restrained, accessible neumorphic-inspired styling, light/dark themes with manual switching, clear touch targets, readable typography, plain-language controls and simple role-specific experiences. Clarity and accessibility take precedence over decoration. Target WCAG 2.2 AA as applicable.

Proposed requirement

Acceptance direction

Status

Simple role-specific journeys

Customer prioritises search/call; provider prioritises availability/profile

RECOMMENDATION — PENDING

Accessible interaction

Clear labels, visible button boundaries, generous touch areas, error feedback

RECOMMENDATION — PENDING

Light/dark themes

User-controlled choice, readable contrast in both

RECOMMENDATION — PENDING

Restrained neumorphism

Subtle depth without shadow-only controls or low contrast

RECOMMENDATION — PENDING

Affordable Android and unreliable networks

Graceful loading, retry, low-bandwidth use and no misleading location state

RECOMMENDATION — PENDING

DEFERRED TO UX/UI: exact contrast validation, typography families, design tokens, spacing, navigation, component measurements, iconography, layouts, animation specifications and device support matrix. Support screen readers, font scaling, restrained/reduced motion, affordable Android and unreliable-network conditions. No detailed visual design or implementation is authorised.

14\. AI and integration assessment — PO-PRD-05 approved direction

APPROVED PO-PRD-05: Use rules-first search with governed taxonomy/synonyms and deterministic provider eligibility, location and organic ranking. Optional voice transcription must be permission-based with editable text and reliable text fallback. Selective AI may interpret ambiguous requests, but cannot fabricate providers/categories or bypass safety, moderation, ranking, privacy, commercial or legal rules. OpenAI is a preferred candidate for comparative evaluation, not a selected exclusive vendor.

Capability

Suggested approach

Decision status

Exact categories, synonyms, location filtering

Deterministic search and governed taxonomy

Proposed

Voice transcription

Evaluate OpenAI API and specialised alternatives with real Nigerian speech samples

Pending vendor validation

Ambiguous text/voice intent

Optional constrained language-model interpretation with user confirmation

Pending value/cost validation

Maps/geocoding/navigation

Evaluate specialised provider; do not infer native map capability from Laravel/RN alone

Pending

Push notifications

Use only where needed for approved journeys

Pending

Text-to-speech conversational agent

No launch commitment

Deferred

VALIDATION REQUIRED: evaluate representative Nigerian accents, Pidgin and indigenous-language candidates, service terminology, transcription accuracy, latency, privacy, pricing, operational reliability and poor-network fallback before activating any voice/language capability. Voice-first MVP is mandatory under later UX-VOICE-01 and DOC-C01; exact languages and quality thresholds require evidence. Vendor, model, API, hosting and integration choices are not approved.

15\. Non-functional product quality criteria

Quality

Product-level acceptance expectation

Approval status

Availability and degraded network

User sees clear failure/retry states; stale GPS is not presented as fresh

Approved-policy implication; detailed targets pending

Performance on affordable Android

Critical actions remain usable on representative lower-cost devices

APPROVED PO-PRD-04/06; quantitative thresholds deferred

Privacy/security

Consent, restricted access, data minimisation and account protection

SOT binding

Accessibility

Clear language, readable contrast, large controls, assistive technology where practical

APPROVED PO-PRD-04/06; quantitative thresholds deferred

Observability

Capture sufficient non-sensitive diagnostic evidence without job/payment surveillance

APPROVED PO-PRD-04/06; quantitative thresholds deferred

Scalability

Nationwide access is allowed; actual capacity targets require evidence

RD-29 revised A; PO-PRD-06 evidence-led numeric thresholds deferred

16\. Representative business acceptance scenarios

ID

Scenario

Release applicability

AT-01

Guest searches and opens a provider profile without registration

INITIAL RELEASE / GOVERNANCE

AT-02

Guest attempting call completes OTP, returns to same provider and taps explicitly

INITIAL RELEASE / GOVERNANCE

AT-03

Mobile provider location older than 15 minutes loses live-nearby label

INITIAL RELEASE / GOVERNANCE

AT-04

Fixed workshop appears without live mobile GPS

INITIAL RELEASE / GOVERNANCE

AT-05

Customer live share defaults to 30 minutes, can choose 15/30/60/120, revoke and expire

SUBSEQUENT RELEASE

AT-06

Provider with valid contact reference can receive one editable customer review

INITIAL RELEASE / GOVERNANCE

AT-07

Provider can privately report/block without creating customer numerical reputation

INITIAL RELEASE / GOVERNANCE

AT-08

Recent Contacts provider view expires at 30 days; ordinary reference at 180

INITIAL RELEASE / GOVERNANCE

AT-09

Premium status does not change organic rank

COMMERCIAL READINESS — INACTIVE

AT-10

Inactive monetisation products are not purchasable

COMMERCIAL READINESS — INACTIVE

AT-11

Uncertain Paystack payment does not grant entitlement

COMMERCIAL READINESS — INACTIVE

AT-12

Unvalidated language cannot be advertised as supported; text fallback works

SUBSEQUENT RELEASE

AT-13

Account closure ends public provider discoverability with justified restricted preservation

INITIAL RELEASE / GOVERNANCE

AT-14

Admin taxonomy changes preserve historical review/profile links

INITIAL RELEASE / GOVERNANCE

17\. Product Owner decision register — seven decisions approved

ID

Decision required

Options

Recommendation / status

PO-PRD-01

Phased nationwide first release

B APPROVED

Core text/OTP/call, profiles, mobile GPS/fixed workshops, reviews, reports, admin; customer live sharing deferred; voice-first MVP required by later UX-VOICE-01; commercial inactive. RD-29 revised A preserved.

PO-PRD-02

Mobile app structure

A APPROVED

One app, separate simple customer/provider experiences, dual-role personal account, separately managed business profiles, contextual provider GPS permissions.

PO-PRD-03

Public informational website

A APPROVED

Responsive, indexable, legal/support/product content and app links initially; no full web marketplace; Laravel/static candidates only.

PO-PRD-04

Brand, UI and accessibility

A APPROVED

Deep blue \#000066, cyan \#03FEFE, white; restrained neumorphism, light/dark manual switch; WCAG 2.2 AA target as applicable; UX details deferred.

PO-PRD-05

Search, voice and AI

A APPROVED

Governed rules-first taxonomy/eligibility; optional editable voice transcription; selective AI for ambiguity; OpenAI candidate only; voice-first MVP required by later UX-VOICE-01.

PO-PRD-06

Research and acceptance targets

A APPROVED

Evidence-led risk-based validation; qualitative and measurable categories now, numerical targets after evidence; business rules mandatory.

PO-PRD-07

Technology assessment candidates

A APPROVED

Laravel backend, React Native mobile, React admin candidates only; Laravel/static website candidates; no final architecture approved.

All seven PO-PRD decisions (01–07) have been individually approved and are consolidated in the decision register below. This does not approve the entire PRD. Any new change or contradiction with the approved Business SOT requires separate Product Owner resolution.

18\. Dependencies, risks and deferred decisions

Topic

Dependency / risk

Treatment

Provider supply and coverage

Nationwide access does not guarantee local provider density

Validate actual supply and truthful empty states

Background GPS

OS restrictions, battery drain, intermittent connectivity

Validate on real Android/iOS devices later; never promise uninterrupted tracking

Voice quality

Accent/language accuracy and service-term ambiguity

Validate before enabling each language

Moderation

Operational capacity and fairness

Set targets separately after readiness assessment

Payments

Paystack methods/fees/settlement and reconciliation

Validate before commercial activation

Commercial models

Prices, benefits, inventory, remedies and readiness

Keep inactive pending separate approvals

Legal

Applicable Nigerian privacy/consumer/advertising/category requirements

Obtain qualified review before launch

Privacy

Other retention and deletion timeframes

Validate; preserve approved RS-01/RS-03 limits

Web/AI/design

Product-level direction approved; detailed UX, vendors and architecture not approved

PO-PRD-03/04/05/07; preserve separate architecture/UX validation gates

19\. PRD approval and stage gate

This Revised Draft v1.1 is submitted for separate Product Owner review only. The seven PO-PRD approvals do not automatically approve the document. Explicit approval must identify this exact version. Even PRD approval would not authorise technical architecture, engineering roadmap, Cursor tasks, research expenditure, code changes, deployment, public launch or commercial activation; each requires separate approval.

PRODUCT OWNER PRD APPROVAL: PENDING

20\. Consolidated requirement traceability and release controls

This matrix is an index to the original requirement IDs in sections 4–11 and the additional approved PO-PRD requirements in sections 12–15. Business SOT remains the superior authority. An approved capability can be deferred from the initial release without being deleted from product scope.

Requirement family

Source authority

Release classification

Acceptance evidence

PRD-C01–C04

RD-01/06/13/15; PO-PRD-01

Initial release

Guest browse; explicit OTP-gated call; no job claim; fair organic rank

PRD-P01–P04

RD-16/21/26/30; PO-PRD-02

Initial release

Verified recovery email; accountable business; dual role; truthful imagery

PRD-L01/L02/L04

RS-02; RD-29 revised A

Initial release

≤15-min live GPS; workshop no GPS; user-selected location fallback

PRD-L03

RS-01; PO-PRD-01

Subsequent validated release

Explicit provider-specific share; 15/30/60/120min; revoke/expire

PRD-S01

RS-06; PO-PRD-05

Initial release

Auditable taxonomy/synonyms; rules-first matching

PRD-S02/S03

RS-11; PO-PRD-01/05

Subsequent validated release

Editable transcript, text fallback, validated languages

PRD-T01–T05

RD-14/24; RS-03/04

Initial release

Review reference, response, reports, 30/180-day controls

PRD-D01–D03

RS-10; RD-26

Initial release

Closure, restricted retention, permissions/audit

PRD-M01–M05

RD-19/20/27/28/36; RS-07/08/09/12/13

Inactive until model-specific activation

No purchase while inactive; verified payment/entitlements when activated

PRD-A01/A02

RS-06/13; RD-15

Initial release

Governed changes, no misleading job/revenue metrics

Website requirements

PO-PRD-03

Initial release

Responsive indexable legal/support pages, no web marketplace

Brand and accessibility

PO-PRD-04

Initial release design requirements

Contrast/usability/assistive tech, light/dark manual choice

AI-assisted interpretation

PO-PRD-05

Future selective capability; ordinary text search initial

No fabricated providers or override; text fallback

Validation framework

PO-PRD-06

Cross-release acceptance policy

Evidence-backed targets; qualitative acceptance immediately

Stack assessment

PO-PRD-07

Later architecture assessment only

Candidate comparison; no framework selection

21\. First-release product acceptance and phase boundaries

21.1 Initial release

Nationwide guest text discovery; truthful provider profiles; phone OTP before call; preserved provider context and deliberate dialer action; fresh opted-in mobile GPS (≤15 minutes) and fixed-workshop premises discovery; provider onboarding and verified recovery email; reviews and provider responses; private reports/blocking, moderation; essential audited administration; one role-based mobile app; and lightweight public informational website. All remain subject to legal, privacy, safety and operational readiness.

21.2 Subsequent validated releases

Customer temporary live-location sharing (RS-01) and voice search (RS-11) remain approved product capabilities. They are NOT excluded from the first-release delivery boundary under PO-PRD-01, not rescinded. No release date, technical solution or automatic activation is authorised.

21.3 Commercial isolation

Premium, Featured Promotions and Contextual Advertising are three distinct optional models. Each is inactive until its own readiness and Product Owner activation. Paystack is the default future gateway for platform-owned products only, not customer-provider service payments. No payment integration is authorised.

21.4 Geographic and category integrity

RD-29 revised Option A mandates nationwide access AND acquisition without artificial location or service-category barriers. Real supply gaps, truthful coverage, lawful category eligibility and safety restrictions remain valid; do not imply providers exist everywhere.

21.5 Role and surface integrity

One mobile app has distinct customer and provider experiences; one personal account may hold both roles; business profiles remain separately managed. The public website is informational and indexable; restricted admin is separate in permissions. Full interactive web marketplace is not required initially.

22\. Evidence-led acceptance programme — PO-PRD-06

Approve risk-based research and validation categories, not arbitrary numerical performance or usability thresholds. Test representative customers, individual providers, workshop/business managers, older/less digitally experienced users and users with accessibility needs; representative affordable Android devices, intermittent connectivity and relevant browser/assistive-technology conditions. No research expenditure is authorised by this document.

Customer journey: search, results relevance, provider profile comprehension, OTP recovery to selected provider, deliberate call initiation and clear no-booking/no-completion language.

Provider journey: progressive onboarding, verified recovery email, distinct personal/business management, service/coverage edits, opt-in availability and safe GPS deactivation.

Trust and privacy: review reference eligibility, moderation and appeal, provider private report/block, no public customer score, contact retention 30/180 days, account closure and restricted data access.

Location: mobile GPS freshness ≤15 minutes, stale-provider alternative presentation, fixed-workshop discovery without continuous GPS, denied-GPS search fallback and truthful distance display.

Public website and accessibility: indexable legal/help content, keyboard/screen-reader/font-scaling support, sufficient contrast, visible controls, light/dark switching and graceful network errors.

Commercial and deferred features: prove inactive models cannot be purchased; when later proposed, separately test location-sharing consent/revocation, voice accuracy/fallback and Paystack reconciliation.

Measurable categories include task success, time-on-task, error/recovery, search relevance, response latency, stability, accessibility findings, consent comprehension and support/moderation effectiveness. Specific numeric thresholds and device/version matrix are deferred until evidence exists, then require documented review. Business-rule acceptance scenarios AT-01–AT-14 remain mandatory where their release or commercial stage applies.

23\. Outstanding decisions and reserved approval gates

Reserved decision

Current boundary

PRD sign-off

Separate Product Owner approval of this exact Revised Draft v1.1; not inferred from individual decisions.

UX/UI specification

Typography, tokens, component dimensions, screen flows, iconography, accessibility test protocols and validated contrast.

Architecture

Backend/mobile/admin/web framework selection; data/geospatial design, maps/geocoding, background GPS, auth, hosting, notifications, AI vendors, operations and security.

User validation

Representative research plan, budgets, sample composition, device/network matrix and numeric acceptance thresholds.

Voice subsequent release

Supported languages, transcript accuracy, provider/model choice, consent/privacy arrangements, release readiness and explicit release approval.

Temporary customer live share

Subsequent release readiness and implementation details preserving RS-01 limits, recipient scope, expiry and revocation.

Commercial activation

Separate Premium, Featured and Contextual Ads product/pricing/inventory/readiness approvals, plus payment method/fee/settlement/reconciliation and Paystack technical integration.

Legal/operational

Applicable Nigerian legal/privacy/consumer/advertising/category review; support, moderation, incident and launch readiness.

Retention/moderation details

Other retention/deletion periods, report/appeal response deadlines and thresholds not fixed by SOT.

Engineering authorisation

Roadmap, Cursor tasks, code, deployments, live calls, commercial activation and public launch remain entirely unauthorised.

24\. Product Owner sign-off — pending

Decision status: PO-PRD-01 through PO-PRD-07 individually APPROVED. Consolidated PRD Revised Draft v1.1: NOT APPROVED. Approval of this PRD, if later granted, is documentation sign-off only and does not authorise architecture, engineering roadmap, Cursor tasks, implementation, expenditure, deployment, public launch or commercial activation.

PRODUCT OWNER PRD v1.1 APPROVAL: PENDING EXPLICIT DECISION

REVISED DRAFT v1.1  •  FOR PRODUCT OWNER REVIEW  •  NOT APPROVED  
RODWORK  /  PRODUCT REQUIREMENTS

CONTROLLED RECONCILIATION ADDENDUM

*RODWORK  |  STAGE 1 DOCUMENTARY REVIEW  |  17 NOVEMBER 2026*

Document identifier

RW-PRD

Controlled review version

v1.2 — proposed addendum to original v1.1

Status

UNDER REVIEW — not newly approved

Document owner / approval authority

Rodwork Product Owner

Source artifact

Rodwork\_PRD\_Revised\_Draft\_v1.1.docx

Revision method

Original v1.1 body retained unchanged; addendum appended; original draft footers/sign-off text are historical.

Implementation authority

None; documentary review only

A. Approval reconciliation and source precedence

The original v1.1 file explicitly says that the consolidated PRD is NOT approved while PO-PRD-01–07 are individually approved. Prior conversation history reports a subsequent separate Product Owner approval of consolidated PRD v1.1 on 17 November 2026, but the exact verbatim approval instruction was not recovered in this reconciliation. Therefore, the PRD v1.1 approval is RECORDED IN HISTORY / REQUIRES EXACT-EVIDENCE CONFIRMATION, and this v1.2 controlled review addendum is UNDER REVIEW. No approval is inferred merely from the seven individual decisions.

The approved Business SOT v1.1 and later explicit Product Owner decisions control over contradictory draft recommendations. The original PRD v1.1 body is retained unchanged for comparison.

B. Post-source decisions and required interpretation

Approved policy and technical-governance overlay

R25-D01–D07 — Approved call-authorisation policy: fresh authoritative evaluation per deliberate action, native OS user-confirmed dialler, no guarantee of answered/completed call; EO-05 remains open.

R31-D01 — Approved provisional documentary eligibility contract: PUBLIC_ELIGIBLE, DISCOVERABLE, LIVE_NEARBY, CONTACT_ELIGIBLE, CALL_AUTHORIZED are distinct.

R32-D01 — Approved: provider-declared service coverage is authoritative for requested service/location; GPS cannot independently expand coverage.

R33-D01 — Approved provisional G1-H01–H26 expected-results specification with stated qualifications; not backend evidence.

CLAR-01 — Suspended/deactivated providers excluded from new authoritative discovery and calls.

CLAR-02 — Stale, absent or withdrawn mobile GPS disqualifies live-nearby but may preserve truthful non-live discovery/contact.

CLAR-03 / R17-D01 — Explicitly unavailable providers may remain in ordinary discovery labelled Unavailable; no new Rodwork-mediated call.

R34-D01 / R35 / R36 — Isolated synthetic validation was authorised and reported 26/26 passes; R36 documented limitations. Does not establish backend or production readiness.

R37-D01 / R38-D01 / R39 — Documentary feasibility and evidence-access package completed; R39 read-only source inspection conditional on source identity confirmation; not yet established.

G1–G6 / EO-05 — All remain open; no implementation, deployment, commercial activation or launch authorised.

C. Supersession and release boundaries

Preserved decisions

RD-29 revised Option A — Nationwide usage AND acquisition; supersedes Port Harcourt-first acquisition mandate. Truthful provider coverage and lawful category-specific restrictions still apply.

RD-15 — Premium never improves organic rank; Sponsored Featured Promotions are separate and labelled.

RD-26 — Verified provider recovery email required before public discoverability.

RS-12 — Paystack selected default for Rodwork-owned future commercial products only; integration and activation are not approved.

PO-PRD-01 — Initial release focuses on text search, OTP-gated calls, provider onboarding/profiles, live mobile discovery, fixed workshops, reviews/reports, essential admin and informational website. Voice and temporary customer live sharing are subsequent-release capabilities.

PO-PRD-02–07 — One role-based mobile app; informational public website; deep blue/cyan/white accessibility-led design; rules-first AI; evidence-led acceptance; Laravel/React Native/React assessment candidates, not final technology selection.

D. Open matters and non-approvals

Outstanding approvals / evidence gaps

PRD approval evidence — Locate or re-confirm the exact subsequent consolidated PRD v1.1 approval text and effective decision date; this review addendum does not replace that evidence.

Source revisions — Product Owner to review whether v1.2 append-only treatment accurately incorporates later decisions; approval is not automatic.

Product detail — Exact category taxonomy, coverage geometry, action replay/retry semantics, onboarding state model, UX and admin permissions require later approved specifications.

Technology and operations — Architecture, source/repository identity, vendors, security implementation, QA and deployment remain undecided or unauthorised.

Commercial and legal — Prices, promotional inventory, payment integration, legal clearance, commercial activation and public launch remain reserved.

Evidence — G1–G6 and EO-05 remain open; R35 synthetic evidence does not close any production gate.

E. Revision history and approval control

Version

Change

Status

v1.0

Initial PRD draft, 17 Nov 2026

Historical draft

v1.1

Consolidated source baseline, 17 Nov 2026

Historical approval reported; verbatim evidence pending

v1.2

Add-only decision and approval reconciliation; no changes to v1.1 original body

UNDER REVIEW

PRODUCT OWNER APPROVAL OF CONTROLLED v1.2 REVISION: PENDING EXPLICIT REVIEW AND DECISION.

REVISED DRAFT v1.1  •  FOR PRODUCT OWNER REVIEW  •  NOT APPROVED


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

PRD-specific: PO-PRD-01 original voice deferral is superseded only for voice-first MVP. All other valid PO-PRD-01 release requirements remain. Historical PRD v1.1 approval evidence was marked uncertain in an earlier addendum; this consolidation does not invent missing verbatim approval evidence.

Final consolidated review gate

STATUS: APPROVED DOCUMENTATION BASELINE — Consolidated v1.3 (Product Owner). No implementation, launch or commercial activation authority arises from documentation baseline approval alone. See `contracts/ROD-PO-005-DECISION-ADDENDUM.md`.

RODWORK  •  CONSOLIDATED REVIEW DRAFT v1.3  •  NOT IMPLEMENTATION AUTHORISATION