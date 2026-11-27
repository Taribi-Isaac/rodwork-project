Rodwork Business Source of Truth

CONTROLLED CONSOLIDATION v1.3  |  18 November 2026

> **PO AMENDMENT (26 November 2026):** Product Owner has expanded Initial MVP Release scope to include Paystack, Premium/Ads, and Customer Live-Location sharing. See `ROD-PO-REVENUE-AMD-001.md`. This supersedes SOT Part 9 deferrals of those capabilities for MVP classification. Build timeline: M18–M20 after M17.
>
> **PO AMENDMENT (27 November 2026):** Contextual Advertising (Part 9.3 / PRD-M04) is deferred to post-launch. MVP launches with Premium + Featured Promotions only. See `ROD-PO-REVENUE-AMD-002.md`.

CONTROLLED CONSOLIDATION NOTICE — 18 NOVEMBER 2026

Status: APPROVED DOCUMENTATION BASELINE — Consolidated v1.3 (Product Owner). Historical nested draft STATUS text below is superseded for approval authority only; substantive historical content is preserved for audit. See `contracts/ROD-PO-005-DECISION-ADDENDUM.md`. Prior UX/UI v1.2 and Technical Architecture v1.2 approvals remain valid within this consolidation.

Authority: Later explicit Product Owner decisions supersede contradictory earlier draft statements. The historical source text below is retained for audit and is not an independent source of current approval status. Read the current decision register and controlled reconciliation section before interpreting any older sign-off, draft status, or release classification.

Boundaries: Documentation reconciliation only. No application code, Git initialisation, package installation, local project-folder changes, vendor commitments, paid calls, deployment, commercial activation, or launch authorised.

Current controlling decision summary

Approved individual decisions: UX-D01–UX-D09; DOC-C01–DOC-C04; UX-VOICE-01–03; UX-RBAC-01–05; ARCH-APP-01 architectural principles. UX/UI v1.2 and Technical Architecture v1.2 were separately approved by the Product Owner. The four v1.3 consolidation documents are submitted for separate final review.

Voice-first MVP mandatory; temporary customer live-location sharing deferred; three separate application Git repositories, Bare React Native, MySQL and Laravel modular monolith remain the approved architecture baseline. G1–G6 and EO-05 remain open.

Preserved source content (historical status text may be superseded)

RODWORK  |  BUSINESS SOURCE OF TRUTH  |  REVIEW DRAFT v1.1  
RODWORK

BUSINESS SOURCE OF TRUTH

CONSOLIDATED REVIEW DRAFT v1.1  |  17 November 2026  |  PENDING PRODUCT OWNER FINAL APPROVAL

Organisational context: Raslordeck Limited, Nigeria

Document status: Product Owner approved the underlying RD and RS policy decisions. This consolidated document is submitted for separate review and explicit final approval. It is not a BRD, PRD, architecture, roadmap, launch authorisation or implementation instruction.

DOCUMENT CONTROL AND INTERPRETATION

Control

Current position

Source baseline

Rodwork Business SOT Draft v1.0, dated 13 November 2026

Current document

Consolidated Draft — pending Product Owner final approval

Decision status

RD policy decisions and RS-01–RS-14 as explicitly approved; values expressly deferred remain deferred

Supersession

Later explicit approvals control over conflicting earlier exploration; RD-29 revised Option A supersedes Port Harcourt-first acquisition direction

Authorised activity

Business SOT reconciliation and Product Owner review only

Not authorised

BRD, PRD, architecture, roadmap, implementation, deployment, launch or commercial activation

Status vocabulary: APPROVED = explicitly authorised business policy; APPROVED—REVISED = later authorised replacement; SUPERSEDED = replaced prior direction; DEFERRED = intentionally unapproved detail; PENDING VALIDATION = evidence or legal/operational confirmation still required; DRAFT DOCUMENT = not formally adopted as final Business SOT.

PART 1 — BUSINESS IDENTITY AND OVERVIEW

1.1 Identity and ownership  
Rodwork is the working product identity for a proposed Raslordeck Limited marketplace in Nigeria. The specific Rodwork legal-entity arrangements, intellectual-property rights, trademarks and formal corporate approvals require validation; no separate ownership percentages are established here.

1.2 Vision and mission  
Proposed wording for Product Owner editorial review (not separately approved verbatim): Vision — make discovering suitable service professionals simpler and more accessible. Mission — enable customers nationwide to discover and directly contact relevant providers, while enabling artisans and service businesses to maintain credible, discoverable profiles.

1.3 Binding operating principles  
Rodwork is a discovery-and-direct-connection platform, not a managed-job, booking or service-payment platform.

Nationwide usage and acquisition without artificial geographic or service-category barriers (RD-29 revised Option A). Actual provider coverage and legally required category restrictions must be represented truthfully.

Customers can browse and search as guests; lightweight phone-OTP registration is required before initiating a provider call.

Direct native phone calls are the primary connection mechanism. Call-button initiation does not prove an answered call, job completion or payment.

Relevant free provider participation and organic discovery remain meaningful; paid Premium never changes organic ranking.

Safety, truthful presentation, consent, proportionate moderation, privacy and accountable administration remain platform responsibilities.

PART 2 — PROBLEM STATEMENT AND MARKET OPPORTUNITY  
Customers seeking electricians, plumbers, carpenters, cleaners, mechanics, AC technicians and other professionals often rely on referrals, workshops, social media and informal listings that may not reveal current availability, appropriate skills or proximity. Mobile artisans may lack digital visibility; fixed-location workshops need an accurate premises-based discovery route. Rodwork aims to reduce search and contact friction, not guarantee workmanship, arrival, prices or outcomes.

Alternatives include referrals, search/maps, classified listings, social platforms and managed service marketplaces. Proposed differentiation is a combination of mobile provider-authorised fresh location, availability, text/voice discovery, direct calling and separate fixed-premises discovery. Provider density, search accuracy, trust, voice recognition quality and willingness to pay remain evidence gaps; no market size, acquisition cost or commercial conversion figures are approved.

PART 3 — TARGET USERS AND STAKEHOLDERS

Stakeholder

Approved scope / boundary

Customer

Browse/search, inspect profiles, register before calling, optional reviews and privacy-controlled location sharing

Individual provider / artisan

Truthful individual profile, genuine recognisable face photograph, service coverage, optional mobile live-location availability

Fixed-location workshop / service business

Distinct business profile, genuine business imagery, accurate premises and coverage; no requirement for continuous live GPS

Business account manager

Authorised accountable individual; business reputation separate from personal provider history

Advertiser

Proportionately screened external advertiser; only clearly labelled contextual campaigns after independent activation

Rodwork operations

Restricted and audited administration, taxonomy, moderation, privacy, payments and readiness

Raslordeck Limited

Product direction and operating accountability; exact legal arrangements pending validation

A single personal account may act as customer and individual provider. Managed business profiles remain distinct; no job allocation, workforce management or multi-worker fulfilment commitment is implied.

PART 4 — CORE USER JOURNEYS AND DIRECT CONNECTION

4.1 Customer journey  
Guest selects or permits a search location, searches by text or supported voice, sees eligible relevant mobile providers and appropriate fixed workshops, and inspects profiles and optional reviews. Before using the prominent call action, the customer completes lightweight phone-first OTP registration; the selected provider and context are preserved. The customer then explicitly taps to initiate a native phone call. Subsequent negotiation, service delivery and payment occur directly between the parties outside Rodwork.

4.2 Provider journey  
A provider signs up with phone OTP, supplies required baseline information progressively, verifies a recovery email before becoming publicly discoverable, provides truthful services and coverage, and passes any applicable category-specific legal checks. Mobile providers explicitly enable live location and indicate availability. Fixed businesses provide genuine premises information without continuous mobile tracking. Providers may respond to reviews and privately report or block abusive customers.

4.3 Search and communication  
Text search remains independently available. Voice search is NOT optional and recognition text is editable. Direct phone calling is prioritised; mandatory chat, in-app VoIP, managed booking and job status tracking are not launch requirements. Optional chat is deferred.

PART 5 — DISCOVERY, LOCATION AND ORGANIC RANKING

Concept

Binding rule

Customer search location

Current GPS when permitted or user-selected location; do not equate search location with permanent address

Mobile provider live GPS

Opted-in, provider-controlled; at most 15 minutes old for live-nearby eligibility (RS-02)

Mobile provider availability

Explicit provider-controlled state; does not guarantee response or arrival

Stale/offline mobile provider

Not labelled currently live-nearby; may remain eligible in other truthful relevant discovery

Fixed workshop

Discoverable via verified/declared premises and genuine service coverage without continuous GPS

Service coverage

Provider-declared service geography; not proof of current physical position

Proximity

Approximate, appropriately protected distance; no unjustified exposure of precise movement

Organic ranking

Relevance, eligibility, proximity/intent where applicable; no Premium paid organic ranking boost (RD-15)

Mobile live-nearby results should prioritise nearest eligible providers when that matches customer intent. Fixed businesses have a truthful distinct presentation. Featured Promotions and external ads are separately and clearly labelled, not covert organic-ranking manipulation.

5.1 Customer-to-provider location sharing  
Customer sharing is optional, explicit, limited to the specifically selected/contacted provider, revocable and automatically expiring. Default 30 minutes; selectable 15, 30, 60 or 120 minutes; maximum 120 minutes per individually authorised session (RS-01). Extensions require fresh authorisation. A separately shared static pin is distinct from live location. No general movement-history archive or managed job tracking is permitted.

PART 6 — REGISTRATION, ACCOUNT ACCESS AND RECOVERY  
Guests may browse and search; phone-first OTP registration is required before initiating provider calls (RD-13).

Customer-only recovery email is optional. Providers require a verified recovery email before public discoverability (RD-26).

Provider onboarding is progressive, with a uniform practical baseline and additional category-specific legal obligations only when justified.

One personal account may hold customer and individual-provider roles; managed business profiles are separately accountable.

Recovery must guard against recycled-SIM takeover, unauthorised account transfer and automatic duplicate merges.

Account closure and related data handling follow RS-10 purpose-based privacy rules.

PART 7 — PROVIDER PROFILES AND BUSINESS PRESENCE  
Individual public profiles require a genuine recognisable face photo and practical baseline fields identifying service offering, relevant location/coverage and availability. Business profiles require genuine suitable logo/imagery, truthful business identity, appropriate premises where claimed, and an accountable authorised manager. Provider phone OTP and verified recovery email are prerequisites to public discoverability. Optional enrichment may include additional work details and appropriate platform-observed analytics.

Phone verification, a profile photo or business imagery must not be represented as formal identity verification, professional certification or guaranteed competence. Risk-based additional checks apply when law or category-specific risks justify them. Personal and business reputations remain distinct; reviews do not silently migrate across identities.

PART 8 — REVIEWS, REPORTS, TRUST AND SAFETY

8.1 Review eligibility and presentation  
A registered customer may leave an optional 1–5-star rating and optional short text only where a valid Rodwork provider-contact initiation reference exists (RD-14). One active public review per customer-provider pair; edits retain restricted internal history. One provider public response is permitted, subject to moderation. Call initiation is not proof of completed service; reviews must not imply independently verified job completion.

8.2 Contact references  
Recent Rodwork Contacts are restricted to the account-linked provider context, not an open customer directory. Provider-facing visibility lasts 30 days; ordinary restricted contact-reference retention lasts 180 days (RS-03). New review eligibility requires a still-valid contact reference. Preserve only justified minimum linkage for existing reviews, active investigations and lawful retention. Do not expose broad sensitive customer data.

8.3 Reports, blocks and moderation  
Customers and providers may report misconduct; providers may privately block abusive customers. No public or private numerical customer reputation scores at launch (RD-24). Provide proportionate evidence assessment, urgent protective measures when justified, fair notice where safe, appeals, confidentiality and audit. Exact response and appeal time targets remain deferred under RS-04. Unlinked serious safety reports may be accepted with appropriate manual verification. Avoid automatic punishment from unverified allegations.

PART 9 — BUSINESS MODEL AND REVENUE STRATEGY  
Only THREE optional platform revenue models are approved. All are initially inactive and require separate readiness review and explicit activation. Rodwork does not process customer-provider service payments, take completed-job commissions, hold escrow or verify service fulfilment.

9.1 Premium provider subscription  
One optional monthly Premium plan initially (RD-27/RS-07), preserving meaningful Free membership. Benefits must be real, ready and accurately represented; candidates include richer profiles, truthful platform-observed analytics and a discount on separately purchased Featured Promotions (RD-18). Premium provides no organic ranking advantage, automatic sponsored placement or included promotion credits. Transparent renewal, cancellation, failed-payment and fair remedy policies apply. Prices, final benefits, discount percentage, retries, grace/refund values and activation are deferred.

9.2 Featured Promotions  
Eligible Free or Premium providers may separately purchase fixed-duration, clearly labelled sponsored placement eligibility, subject to relevant limited inventory and plausible exposure opportunity (RD-20/RS-08). No guaranteed impressions, calls, jobs, enquiries or revenue. Honest platform-observed reporting may cover impressions, profile opens and call taps. Voluntary provider offline time ordinarily consumes campaign duration; material platform-caused underdelivery receives documented proportionate remedies. Existing purchases are protected. Exact prices, durations, inventory caps, outage thresholds and refund formulas remain deferred.

9.3 Contextual Advertising  
Proportionately screened accountable external advertisers may buy clearly labelled, relevant, non-intrusive contextual placements, separately distinguished from organic results and provider Featured Promotions (RD-36/RS-09). Control ad density and inventory; target current service/search context and appropriate broad location, not private customer-provider communications, misconduct reports, customer temporary location-sharing history, sensitive data or undisclosed unrelated profiling. Admin-governed versioned eligibility, packages, prices, placement and content policies; honest reporting and fair documented platform-underdelivery remedies. Exact prices, packages, caps, targeting thresholds and activation remain deferred. **PO note (ROD-PO-REVENUE-AMD-002, 27 November 2026):** Contextual Advertising is deferred to post-launch; MVP launches with Premium + Featured Promotions only.

9.4 Independent activation and paid commitments  
Premium, Featured Promotions and Contextual Advertising must each independently satisfy legal, product, operational, commercial and payment readiness before explicit activation (RD-19/RD-28/RS-13). Pausing new sales ordinarily preserves existing paid entitlements. Protective suspensions require documented reasons and fair proportionate remedies. Advanced Business Tools are not an approved fourth revenue model.

PART 10 — PLATFORM PAYMENTS AND FINANCIAL GOVERNANCE  
PAYSTACK is the selected DEFAULT payment gateway for Rodwork’s own three approved commercial models (RS-12), subject to validation before payment-dependent activation. This is not integration or activation approval. Other gateways/fallbacks require separate approval. Specific methods, fees, fee allocation, settlement arrangements, reconciliation deadlines, retry/grace values and refund formulas remain deferred.

Only reliably confirmed successful platform payments may grant purchased entitlements, exactly once; pending/uncertain/failed outcomes require proper reconciliation.

Prevent duplicate charges and duplicate entitlements; preserve auditable payment, settlement, reversal, dispute, refund and adjustment records.

Disclose total payable amount and applicable commercial terms before payment; apply fair documented remedies and Premium renewal/cancellation rules.

Govern mutable payment settings with restricted permissions, versioned approval and audit; changes to settlement destinations and material financial terms require stronger authorisation.

Never collect or monitor payments between customers and service providers.

PART 11 — ADMINISTRATION AND BUSINESS OPERATIONS  
Mutable business settings should be dynamically configurable by authorised administrators, with least-privilege permissions, approvals where material, version history and audit. This includes service categories/subcategories, synonyms, coverage, appropriate profile fields, availability rules, commercial packages/prices, sponsored inventory, language availability, privacy/retention categories, reporting and relevant operational settings. Hardcoded routine business changes are disfavoured; configuration must never bypass mandatory legal, safety, privacy or historical-rights protections.

11.1 Service taxonomy and terminology (RS-06)  
Govern structured service categories/subcategories and validated text/voice synonyms, truthful nationwide coverage and provider-category eligibility. Changes such as renaming, merging or retiring categories must preserve historical profiles/reviews and auditability. Exact taxonomy, category counts, ranking formulas and voice-language support remain deferred.

11.2 Voice-search language governance (RS-11)  
English including Nigerian accents, Nigerian Pidgin and relevant indigenous Nigerian languages are evaluation candidates only, not guaranteed launch languages. Activate each language only after adequate recognition quality, service-terminology and usability validation. Retain editable transcript, optional microphone permission, independent nationwide text fallback and privacy controls. Final languages, thresholds, provider and timetable are deferred.

11.3 Privacy, retention and account closure (RS-10)  
Apply category-specific purpose-based retention, restricted access, appropriate user rights and controlled account closure. Preserve RS-01 temporary sharing durations and RS-03 30/180-day contact rules. Delete/anonymise data no longer justified, while preserving minimum necessary review, investigation, legal, financial and audit records. No blanket indefinite retention, customer movement-history archive or automatic indefinite public display of closed provider profiles. Other exact schedules/deletion deadlines require legal and operational validation.

PART 12 — PRODUCT BOUNDARIES AND EXCLUSIONS  
No managed booking, provider job assignment/acceptance, service-completion status, proof of job fulfilment or customer-provider transaction ledger.

No escrow, service-payment collection, completed-job commission, customer-provider wallet or off-platform payment surveillance.

No claim that call taps prove answered calls, job completion, workmanship or payment.

No Premium organic ranking advantage, secret sponsored organic placements or unlimited advertising inventory.

No public/private numerical customer reputation score at launch, open contact directory or unrestricted customer location sharing.

No universal mandatory government-ID/credential verification absent justified legal or category-specific needs.

Optional future chat, deeper business tools and other conveniences are deferred, not implied launch commitments.

PART 13 — NATIONWIDE ACCESS, READINESS AND ACTIVATION  
RD-29 REVISED OPTION A expressly supersedes the earlier Port Harcourt-first provider-acquisition and marketing policy. Rodwork is intended for nationwide access AND nationwide acquisition without artificial geographic or service-category restrictions. This does not guarantee provider availability everywhere or override applicable law, safety constraints or truthful coverage.

Before core marketplace public launch, establish proportionate legal, privacy, moderation, safety, support, incident and accountable operational readiness (RS-13). Validate applicable Nigerian data-protection, consumer, advertising, tax, payment and category-specific obligations with appropriate specialists. Each commercial model requires additional independent readiness and explicit activation. Paystack must be validated for intended arrangements. No legal clearance, final terms, launch date, commercial activation or implementation is approved by this draft.

PART 14 — RISKS, ASSUMPTIONS AND DEPENDENCIES

Risk or evidence gap

Required business response

Insufficient provider density in some locations

Truthful nationwide coverage, no availability guarantee, validate actual supply

Misleading live availability or stale GPS

15-minute live-nearby freshness, provider-controlled availability, distinct fixed-premises path

GPS misuse or customer privacy exposure

Recipient-specific expiring sharing, approximate display, minimisation and revocation

Voice recognition limitations

Validated language activation, editable text and independent text fallback

False reviews, impersonation or abuse

Contact-initiation eligibility, proportional moderation, category-based checks and appeals

Low willingness to pay or inadequate ad inventory

Independent commercial activation, realistic promises, limited labelled inventory

Payment failure or settlement discrepancy

Paystack validation, reliable confirmation, reconciliation and duplicate safeguards

Unclear legal obligations

Qualified Nigerian legal review and evidence-based readiness

Conflicting old document language

Supersession-controlled consolidation and explicit Product Owner final approval

PART 15 — CONSOLIDATED DECISION TRACEABILITY

15.1 Core RD decisions — approved / revised

Reference

Binding approved direction / supersession note

RD-01

Discovery/direct connection; no managed service transaction

RD-02

Nationwide usability; earlier Port Harcourt acquisition focus SUPERSEDED by RD-29 revised A

RD-03/04

Mobile provider live GPS and availability distinct from profile address/coverage

RD-05/06/07/08

Optional reviews, prominent call action, fixed-business discovery, guest browsing

RD-10/11/12/13

Proportionate safety, intent-aware ranking, meaningful Free, registration before calls

RD-14

Review eligibility from registered customer contact initiation; one active review per pair

RD-15

Premium never boosts organic ranking

RD-16

Phone-first OTP and progressive provider onboarding; superseded email details by RD-26

RD-18

Premium discount on separately purchased Featured Promotions

RD-19

Independent staged commercial readiness/activation

RD-20

Fixed-duration labelled promotion eligibility; no guaranteed outcomes

RD-21

Recognisable individual face photo; genuine business imagery

RD-22

Explicit recipient-specific revocable expiring customer location share

RD-23

Restricted Recent Rodwork Contacts and misconduct reports

RD-24

Private provider reporting/blocking; no numerical customer reputation scores

RD-25

Practical uniform provider baseline, not universal heavy ID checks

RD-26

Provider verified recovery email mandatory before discoverability

RD-27

One optional monthly Premium initially

RD-28

Separate activation, pause and fair paid remedies

RD-29 REVISED A

Nationwide usage and acquisition, no artificial geo/category barriers; dynamic business settings

RD-30

Separate individual/business profiles and reputations

RD-31/32

Review edits/history/responses, risk-based moderation and appeal

RD-33/34

Bounded location sharing; live GPS freshness distinct from fixed premises

RD-35/36

Offline campaign duration/remedies; screened privacy-conscious contextual ads

RD-37/38

Purpose-based privacy and validated progressive multilingual voice search

RD-39/40

Premium billing governance; payments only for Rodwork commercial products

15.2 Residual RS decisions — all approved

Reference

Approved Option B / binding clarification

RS-01

30-minute default location share; 15/30/60/120 options; max 120 per authorised session

RS-02

15-minute maximum GPS age for mobile live-nearby eligibility

RS-03

30-day provider-facing contacts; 180-day ordinary restricted reference retention

RS-04

Risk-based moderation framework; exact response/appeal targets DEFERRED

RS-05

Uniform practical provider baseline, truthful individual/business identity and recovery email

RS-06

Admin-governed taxonomy, synonyms and coverage; history preserved

RS-07

Monthly Premium commercial governance; prices, benefits details and discount rate DEFERRED

RS-08

Fixed-duration labelled Featured Promotions, controlled capacity and fair remedies; numeric terms DEFERRED

RS-09

Screened contextual ads, broad-context targeting, privacy, density and remedies; numeric terms DEFERRED

RS-10

Purpose-based retention, account closure, rights, exceptions; preserve RS-01/03 values

RS-11

Evidence-led language activation; candidates only, no guaranteed launch languages

RS-12

Controlled platform payment governance; PAYSTACK selected default; other terms DEFERRED

RS-13

Core legal/operational readiness and independent commercial activation; actual clearance DEFERRED

RS-14

Authorised consolidation into DRAFT; separate explicit final approval required

15.3 Supersession and conflict controls  
RD-29 revised Option A supersedes any Port Harcourt-first acquisition/marketing mandate in original Draft v1.0 or earlier RD-02 wording. Nationwide does not imply universal supply.

RD-15 approval supersedes any suggestion that Premium status may influence organic ranking. Sponsored placement must be clearly labelled and separately purchased.

RD-14 approval supersedes original Draft v1.0 statements that contact-initiated review eligibility is pending.

RD-20 and RS-08 approval supersede original Draft v1.0 claims that the Featured Promotion fulfilment promise remains pending.

RD-26 approval supersedes original Draft v1.0 language treating provider recovery email as optional.

RS-12 Paystack amendment supersedes the generic deferral of the DEFAULT payment gateway; methods/fees/integration remain deferred.

RD-19 remains controlling over earlier proposals to complete all revenue products before public launch.

PART 16 — DEFERRED MATTERS AND VALIDATION REGISTER

Topic

Still deferred / validation needed

Commercial—Premium

Price, final benefit catalogue, discount rate, retry/grace/refund values, activation

Commercial—Featured Promotions

Prices, campaign durations, inventory caps, outage thresholds, refund formula, activation

Commercial—Advertising

Prices/packages, inventory limits, targeting thresholds, exact location granularity, remedy formula, activation

Payments—Paystack

Methods, processing charges/fee allocation, settlement, reconciliation deadlines, retries, integration and operational validation

Location and privacy

All retention periods beyond approved RS-01 and RS-03; detailed closure/deletion deadlines and legal exceptions

Trust and safety

Moderation response/appeal targets; category-specific legal verification criteria

Search and taxonomy

Exact categories, synonyms, voice-language launch list, recognition thresholds and ranking implementation

Legal/operational

Entity/legal clearance, final user terms/notices, accountable personnel, readiness evidence and launch authorisation

Product documentation

Final Product Owner approval of this consolidated Business SOT; separate authorisation before any BRD/PRD/architecture/roadmap/implementation

PART 17 — GLOSSARY

Term

Meaning

Business SOT

Business policy reference; authoritative final baseline only after explicit Product Owner approval

Provider

Individual professional or service business discoverable through Rodwork

Live-nearby

Mobile provider with opted-in sufficiently fresh location and appropriate availability

Fixed workshop

Premises-based business not required to continuously broadcast mobile GPS

Organic ranking

Unpaid ordering by relevance, eligibility, intent and appropriate proximity

Featured Promotion

Separately purchased, labelled fixed-duration provider sponsored placement eligibility

Premium

Optional monthly provider membership, without organic ranking advantage

Contextual Advertising

Labelled screened external advertising relevant to search/service and appropriate broad location

Call initiation

Rodwork call-action tap, not proof of answer or service completion

Commercial activation

Separate explicit approval to begin selling a ready revenue model

Default gateway

Paystack selected under RS-12, pending validation and integration authorisation

FINAL REVIEW AND APPROVAL CONTROL  
This consolidated draft incorporates the approved policy decisions and flags unresolved details. It has NOT been formally approved as the final Business SOT. Product Owner review should verify accuracy of the RD/RS register, supersession, source wording and deferred-matters register. No inferred approval of prices, legal clearance, launch, monetisation or implementation arises from this document.

FINAL PRODUCT OWNER APPROVAL: PENDING — no approval signature or date recorded.

DRAFT — PENDING PRODUCT OWNER FINAL APPROVAL  
RODWORK  |  BUSINESS SOURCE OF TRUTH  |  REVIEW DRAFT v1.1

PART 18 — REVIEW RECONCILIATION AND CHANGE HISTORY  
This section is an editorial document-control addendum. It does not alter the previously approved RD/RS policies, approve new product features, or authorise downstream work.

18.1 Version history

Version / date

Document action

Approval status

Draft v1.0 / 13 Nov 2026

Initial Business Source of Truth draft

Draft; not finally approved

Consolidated Draft / 17 Nov 2026

Incorporated approved RD and RS-01–RS-14 decisions

Draft; not finally approved

Review Draft v1.1 / 17 Nov 2026

Added version history, reconciliation observations and new proposal register; no approved-policy changes

Draft; pending Product Owner final approval

18.2 Reconciliation controls  
RD-29 revised Option A supersedes any Port Harcourt-first acquisition mandate. Nationwide access and acquisition remain approved, without artificial location or service-category barriers, subject to legitimate legal/safety requirements and truthful provider coverage.

RS-12 establishes Paystack as the selected DEFAULT platform-payment gateway, pending operational validation. It does not approve technical integration, payment methods, settlement details or commercial activation.

All RS-01–RS-14 policy decisions are approved; RS-14 approves consolidation only. This document remains draft until the Product Owner explicitly approves this specific consolidated version.

Approved policy does not mean that deferred prices, numerical targets, legal clearance, technical design, launch, or any revenue-model activation has been approved.

18.3 New proposals introduced for subsequent product definition — NOT APPROVED SOT POLICIES

Proposal

Current status

Decision boundary

Laravel backend and administration; React Native mobile; React.js where justified

Product Owner technology preference; assessment pending

Do not treat as approved architecture

Public informational website for product, legal and support content

Product Owner request for evaluation

Do not treat as approved deployment or web-app requirement

Deep blue \#000066, bright cyan \#03FEFE, white \#FFFFFF; refined accessible neumorphic-inspired styling; light/dark modes

New Product Owner brand/design direction for evaluation

Do not infer a completed or approved design system

OpenAI API for selective speech/natural-language discovery assistance

Product Owner preferred candidate; suitability/cost/privacy validation pending

Do not approve provider, models, language quality or architecture

Cursor as future implementation agent with Product Owner approval and ChatGPT review

Approved collaboration intent; implementation not authorised

No Cursor tasks until documents and implementation stage separately authorised

18.4 Editorial and evidence gaps pending Product Owner review  
Confirm the exact operating legal entity, product naming/trademark rights, privacy and consumer-facing legal documents with appropriate advisers.

Validate provider density, user discovery needs, location reliability, voice-language performance and commercial willingness to pay with evidence before launch/activation.

Confirm whether the proposed vision and mission wording in Part 1 should be accepted verbatim; the existing draft identifies this as editorially proposed, not separately approved.

Do not insert precise moderation targets, retention deadlines, ad/promotion inventory limits, prices, payment-processing costs, or language quality thresholds without explicit subsequent decisions.

Keep the next project document separate from this SOT and distinguish recommendations from approved requirements.

18.5 Final approval control  
Document status: DRAFT — PENDING EXPLICIT PRODUCT OWNER FINAL APPROVAL. No approval signature/date has been supplied. Approval of this document, if later granted, will establish the authoritative business baseline only; BRD, PRD, architecture, roadmap, implementation, public launch and commercial activation require separate authorisation.

DRAFT — PENDING PRODUCT OWNER FINAL APPROVAL  
RODWORK  |  BUSINESS SOURCE OF TRUTH  |  REVIEW DRAFT v1.1  
CONTROLLED RECONCILIATION ADDENDUM

*RODWORK  |  STAGE 1 DOCUMENTARY REVIEW  |  17 NOVEMBER 2026*

Document identifier

RW-SOT

Controlled review version

v1.2 — proposed addendum to original v1.1

Status

UNDER REVIEW — not newly approved

Document owner / approval authority

Rodwork Product Owner

Source artifact

Rodwork\_Business\_SOT\_Consolidated\_Review\_Draft\_v1.1.docx

Revision method

Original v1.1 body retained unchanged; addendum appended; original draft footers/sign-off text are historical.

Implementation authority

None; documentary review only

A. Approval reconciliation and source precedence  
The original v1.1 file was produced with a draft/pending-approval footer. Subsequent Rodwork discussion history records explicit Product Owner approval of the consolidated Business SOT v1.1 on 17 November 2026\. Its original footer is preserved as historical wording, not an assertion that approval was never given. The v1.2 controlled review addendum itself is NOT yet approved.

Approved RD/RS decisions remain controlling; later explicit approved decisions supersede inconsistent earlier exploration. The SOT governs business policy, not technical architecture, implementation, commercial activation or launch.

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

Original draft, 13 Nov 2026

Historical draft

v1.1

Consolidated source baseline, 17 Nov 2026

SOT approved later

v1.2

Add-only decision and approval reconciliation; no changes to v1.1 original body

UNDER REVIEW

PRODUCT OWNER APPROVAL OF CONTROLLED v1.2 REVISION: PENDING EXPLICIT REVIEW AND DECISION.

DRAFT — PENDING PRODUCT OWNER FINAL APPROVAL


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

SOT-specific: Vision and mission wording remains provisional editorial copy, not a separately approved verbatim policy. Paystack is the previously selected default only for future Rodwork-owned commercial products; no payment integration or activation is approved.

Final consolidated review gate

STATUS: APPROVED DOCUMENTATION BASELINE — Consolidated v1.3 (Product Owner). No implementation, launch or commercial activation authority arises from documentation baseline approval alone. See `contracts/ROD-PO-005-DECISION-ADDENDUM.md`.

RODWORK  •  CONSOLIDATED REVIEW DRAFT v1.3  •  NOT IMPLEMENTATION AUTHORISATION