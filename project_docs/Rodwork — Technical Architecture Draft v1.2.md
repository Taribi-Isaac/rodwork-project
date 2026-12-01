Rodwork Technical Architecture Document

CONTROLLED CONSOLIDATION v1.3  |  18 November 2026

CONTROLLED CONSOLIDATION NOTICE — 18 NOVEMBER 2026

Status: APPROVED DOCUMENTATION BASELINE — Consolidated v1.3 (Product Owner). Historical nested draft STATUS text below is superseded for approval authority only; substantive historical content is preserved for audit. See `contracts/ROD-PO-005-DECISION-ADDENDUM.md`. Prior Technical Architecture v1.2 approvals remain valid within this consolidation.

Authority: Later explicit Product Owner decisions supersede contradictory earlier draft statements. The historical source text below is retained for audit and is not an independent source of current approval status. Read the current decision register and controlled reconciliation section before interpreting any older sign-off, draft status, or release classification.

Boundaries: Documentation reconciliation only. No application code, Git initialisation, package installation, local project-folder changes, vendor commitments, paid calls, deployment, commercial activation, or launch authorised.

Current controlling decision summary

Approved individual decisions: UX-D01–UX-D09; DOC-C01–DOC-C04; UX-VOICE-01–03; UX-RBAC-01–05; ARCH-APP-01 architectural principles. UX/UI v1.2 and Technical Architecture v1.2 were separately approved by the Product Owner. The four v1.3 consolidation documents are submitted for separate final review.

Voice-first MVP mandatory; temporary customer live-location sharing deferred; three separate application Git repositories, Bare React Native, MySQL and Laravel modular monolith remain the approved architecture baseline. G1–G6 and EO-05 remain open.

Preserved source content (historical status text may be superseded)

RODWORK  /  ARCHITECTURE REVIEW  /  RW-ARCH-001

RODWORK

TECHNICAL ARCHITECTURE DOCUMENT

RW-ARCH-001  |  Draft v1.1  |  18 November 2026  |  DRAFT — PENDING REVIEW AND APPROVAL

Architecture proposal for Product Owner evaluation. No repository, deployment, vendor, budget, or implementation activity is authorised by this document.

Document control, purpose and authority

Control

Position

Owner / approval authority

Rodwork Product Owner

Status

Draft — Pending Review and Approval

Document scope

System boundaries, options, architecture decisions, dependencies and evidence gates

Source authorities

Approved Business SOT; approved PRD; approved UX/UI Specification v1.2; later explicit PO decisions

Not covered

Detailed APIs/schema, UI screen design, operational runbooks, code tasks, launch approval

Workspace

/Users/apple/Desktop/DevProjects/rodwork/ — admin/, app/, backend/, project_docs/ all empty per PO

Change control

No implicit technology approvals; proposals require PO decision

1.1 Revision history

Version

Date

Change

Approval

1.0

18 Nov 2026

Initial architecture evaluation and decision register

Pending

1.1

18 Nov 2026

Targeted assessment: Bare vs Expo; MySQL vs PostgreSQL; separate Git repositories and compatibility governance

Pending separate Product Owner approval

1.2 Precedence and reconciliation

Approved SOT and PRD define business/product obligations. Approved UX v1.2 and explicit UX-VOICE-01–03 / UX-RBAC-01–05 establish later voice-first MVP and Super Administrator requirements. Earlier PRD language deferring voice is superseded by explicit later PO direction; documentary SOT/PRD alignment remains an administrative dependency, not permission to remove voice from MVP. Architecture proposals below are not approved merely by appearing here.

System context and non-negotiable boundaries

Rodwork discovers and directly connects customers with eligible service providers. It does not book, allocate, manage, complete, or collect payments for customer-provider jobs.

Nationwide access and provider acquisition; truthful service coverage and location-specific eligibility; no artificial Port Harcourt-only constraint.

One intended mobile app supports customer and provider roles; distinct managed business profiles remain separately represented.

Guest discovery is permitted; deliberate provider calling requires lightweight OTP registration and fresh backend contact authorisation before native dialler handoff.

Mobile live-nearby requires explicit provider availability, consented fresh GPS (approved 15-minute freshness window), declared coverage and authoritative eligibility. Fixed workshops use separate premises-based discovery.

Approximate distances, not live provider coordinates, are customer-visible. No customer movement archive.

Voice-first MVP, text search and category browsing share the same discovery policy; voice does not create a second eligibility or ranking engine.

Commercial Premium, Featured Promotions and contextual advertising are inactive until independently authorised; no organic Premium ranking boost.

Candidate architecture and component responsibilities

Recommended starting shape: a modular Laravel application serving a versioned API and administrative domain, one React Native Community CLI (Bare Workflow) mobile client with customer/provider experiences (preferred, subject to targeted native proof), a React-based admin web client, and a lightweight indexable informational website. The backend is the authority for discovery, eligibility, contact and RBAC. The backend, app and admin are to be maintained in three separate Git repositories; repository boundaries do not mandate separate backend services or deployment environments.

Component

Primary responsibilities

Must not own

Mobile client (app/)

Voice capture UI; text/category input; permission prompts; role-specific navigation; approximate-distance results; native dialler handoff

Final provider eligibility, access decisions, trusted search ranking

Laravel backend (backend/)

Authentication, profile/coverage/availability states, canonical discovery, call authorisation, review integrity, RBAC, audit, controlled configuration, integration orchestration

Assuming call answered, job completed or customer-provider payment processed

Admin web (admin/)

Permission-filtered moderation, verification, taxonomy, staff/roles, configuration and audit UX

Security enforcement solely in browser

Public website (placement TBD)

Accessible, responsive, indexable product information, safety and legal pages

Unapproved browser-based interactive marketplace

External integrations

Speech transcription, OTP delivery, maps/geocoding, notification delivery, file storage and optional AI interpretation

Autonomous overriding of authoritative eligibility

3.1 Logical request flows

Voice: microphone permission → short capture → speech-to-text → editable transcript → rules-first category/synonym and context extraction → optional narrowly scoped AI clarification → selected/current search location → canonical discovery query → eligibility/ranking → results. If transcription fails, return immediately to typing/browsing.

Call: customer selects provider → OTP/session gate if needed → new deliberate Call tap → backend rechecks current CONTACT_ELIGIBLE and CALL_AUTHORIZED against authoritative states → short-lived, provider/customer/context-bound authorisation → OS dialler handoff with deliberate user confirmation. The server cannot atomically guarantee dialler state or answered call; EO-05 remains open.

Admin: authenticated staff → backend session + granular permission check on every operation → sensitive-action step-up where required → mutation with actor attribution and immutable audit event → access/session invalidation on deactivation or revocation.

Technology evaluation — recommendations, not selections

Candidate

Assessment

Recommendation / approval status

Laravel

Fits API, policy enforcement, jobs, relational transactions and maintainable modular domains.

Preferred candidate; approve after proof of critical G1/G2 flows.

React Native

One mobile app, with voice capture, foreground/background location, push notifications, dialler, and native Android/iOS integrations. Expo development builds and prebuild can access custom native modules; Expo Go alone is insufficient to assess all native/background needs. Bare offers direct native ownership but more upgrade/build maintenance.

Prefer React Native Community CLI (Bare Workflow) for explicit Android/iOS project control; validate against Expo development builds/prebuild before final sign-off. No claim Expo is technically incapable.

React.js for admin

Suitable for granular management UI and audit views.

Preferred candidate; deployment/build strategy open.

React/other website

Indexable informational pages need server-rendered/static HTML, not a client-only SPA that harms indexing.

Evaluate static generation or SSR only if needed; avoid unnecessary service.

OpenAI API

Potentially useful for ambiguous natural-language interpretation and concise clarification. Adds latency, cost, privacy and vendor dependence.

Optional candidate; deterministic rules-first path mandatory; no exclusive vendor selection.

Speech-to-text

OS/on-device or cloud services differ on accents, Android availability, offline behaviour, pricing and privacy.

Benchmark at least two practical routes; select by measured Nigerian-accent accuracy, latency and cost.

Relational database

MySQL 8+ supports relational integrity, JSON, spatial POINT/geospatial indexing and ST_Distance_Sphere distance calculations. Suitable for moderate live-location discovery with candidate filtering, bounded radius queries and indexes. PostgreSQL/PostGIS offers richer spatial operators, indexing and complex geospatial analysis.

Prefer MySQL as system of record. Benchmark actual Nigerian geo-search and live-update workloads; revisit PostgreSQL/PostGIS only on evidenced unmet complex spatial requirements.

Redis/cache/queues

Useful when demonstrated workload warrants; extra operational burden.

Start with simple durable queue/cache choices; adopt Redis only with clear need.

Maps/geocoding

Required for location selection, reverse geocoding and distance context; usage pricing varies.

Compare provider coverage, costs and privacy; vendor pending.

OTP/notifications

Transactional OTP essential; push may support account/operational messages.

Compare local delivery reliability, abuse limits and cost; provider pending.

Paystack

Previously chosen default for future Rodwork-owned commercial products only.

No MVP payment integration unless commercial activation separately approved.

Data architecture and integrity

Recommend a relational system of record, explicit state transitions, foreign keys and transactions. Conceptual domains (not approved tables): identities/OTP/sessions; provider profiles and business management; service taxonomy and versioned synonyms; declared coverage; location observations and consent; availability; search/contact authorisations; customer-provider contact references; reviews/responses/reports; staff/roles/permissions; administrative audit; commercial configuration (dormant).

Keep identity, provider profile, business profile and staff authority separate; avoid one overloaded role flag.

Model PUBLIC_ELIGIBLE, DISCOVERABLE, LIVE_NEARBY, CONTACT_ELIGIBLE and CALL_AUTHORIZED as distinct policy outcomes (R31-D01 provisional), with explicit reasons and policy versions.

Declared coverage remains authoritative (R32-D01); GPS freshness and explicit availability are independent gates. Unavailable providers may be labelled in ordinary discovery but cannot receive new Rodwork-mediated calls (CLAR-03/R17-D01).

Use authoritative server timestamps; expiry for live GPS, OTP, call authorisations and step-up checks. Do not trust client clocks or GPS coordinates blindly.

Keep sensitive exact location access narrowly scoped; return approximate distance/eligibility rather than provider coordinates to customers.

Reviews require a qualifying account-linked contact reference; one active public review per customer-provider pair, internal edit history and provider response.

Contact references: provider-facing Recent Rodwork Contacts 30 days; restricted ordinary references 180 days, subject to approved retention/legal exceptions.

Audit sensitive state/config changes and authorisation decisions with minimised personal data; avoid storing raw audio or full transcription by default.

Search, location and voice architecture

6.1 Canonical discovery

Single backend discovery service accepts normalized service intent, search location, optional filters and context from voice, text or category browsing. Enforce eligibility and coverage before ranking. Live-nearby mobile providers rank on relevant service/declared coverage/fresh consented GPS/availability and approximate distance. Fixed-location businesses appear in clearly differentiated premises-based results. Paid placement must be labelled and must not alter organic rank.

6.2 Voice processing

Recommended low-complexity sequence: device microphone → short utterance capture → selected speech recogniser → editable transcript → controlled taxonomy/synonym matching → limited intent/context parser → short clarification when ambiguous → canonical search. AI is invoked selectively only if rules cannot resolve intent; AI output is constrained to known category IDs and supported filters and validated server-side. Never let model output fabricate provider IDs, authorise contact or bypass coverage.

Release tests must establish actual accuracy for Nigerian English accents and representative affordable Android devices; Nigerian Pidgin and indigenous languages must not be advertised as supported without evidence. Define maximum utterance size, request timeouts, retries, metering, redaction and cost ceilings in implementation/security docs. No passive always-listening microphone or automatic background recording.

6.3 Location handling

Separate customer search location (permission-based current GPS or manually selected area), mobile provider temporary live observation (consented and availability-dependent), declared service coverage (authoritative), fixed business premises and optional future customer-to-provider temporary sharing (deferred). Provide permission-denied/manual-area fallback; do not use a profile address as an implicit replacement for current GPS. Avoid displaying exact live provider positions or trails.

Authentication, authorisation and Super Administrator

Phone OTP supports lightweight customer account creation before calling. Provider public discoverability additionally requires verified recovery email. Recommend backend-enforced policies, least-privilege sessions, per-action checks, rate limiting and explicit account lifecycle. Choose exact token/session mechanisms only after security review.

Protected Super Administrator capability, held by a very small number of trusted accounts; no ordinary staff role can grant itself Super Administrator authority.

Configurable staff roles with granular permissions; role-based defaults, with direct grants only through explicit, auditable and preferably time-bounded policy.

Prevent self-escalation and removal/deactivation of the last active Super Administrator; protect recovery through an independently controlled process.

Sensitive privilege changes require clear confirmation, step-up re-authentication, attribution, and tamper-resistant audit records.

Staff deactivation or permission revocation must promptly invalidate effective access; UI hiding alone is never security.

Define dual control for especially risky changes as an option for PO approval, not an already approved blanket requirement.

Super Administrator full administrative access remains subject to statutory/privacy/security constraints; no unrestricted access to secrets, raw precise location or identity documents merely by role title.

Integrations, jobs, storage and notifications

Abstract external providers behind narrowly scoped integration interfaces to permit vendor changes without rewriting product logic. Store credentials outside source control, redact logs, meter requests, enforce timeouts and avoid uncontrolled retries. Prefer transactional outbox or durable event patterns only where consistency risk warrants complexity.

OTP: provider reliability, throttling, fraud controls, expiry and support recovery.

Media: private storage by default; signed, expiring access; upload scanning/type/size restrictions and moderation workflows.

Jobs: email/OTP dispatch where asynchronous, media processing, notification delivery, expiry/reconciliation and bounded retry with idempotency.

Notifications: only approved customer/provider/admin events; avoid implying service bookings or completed jobs.

Voice and AI: consent-aware capture, minimal data retention, bounded processing and fallbacks.

Commercial payments: future isolated subsystem only after separate activation and policy approval.

Hosting, deployment shape and cost-conscious operations

Recommended initial strategy is a modest, maintainable deployment rather than microservices or Kubernetes: one hardened application environment for Laravel/API and workers as needed, managed or carefully backed-up relational database, object storage for private media, and static/low-cost hosting for informational/admin web builds when feasible. Environment isolation, operational staffing, backup restore evidence and costs determine final choice. Separate Git repositories may release independently, but each client must respect published API compatibility and coordinated breaking-change procedures.

Separate development/staging/production credentials and data; never use production PII for testing.

Prefer reproducible builds, migrations with rollback/forward-fix plan, encrypted backups and tested restoration before launch.

Use health checks, structured privacy-safe logs, request tracing, alerts for OTP, voice, search, call auth, GPS freshness and queues.

Measure cost per voice query, OTP, map request, storage GB, network egress and active user; establish caps and alarms.

Hosting vendor, region, exact server sizing, domain/DNS and CI/CD are unapproved and deferred to deployment document.

Assess Nigerian data protection implications of cross-border processors and provider location handling with qualified counsel.

Reliability, performance and failure design

Use evidence-led nonfunctional targets, not invented guarantees. Benchmark voice capture-to-results latency by device/network, speech accuracy, query relevance, OTP delivery, fresh GPS, call-authorisation freshness, admin revocation propagation and location privacy. Define measurable release thresholds after pilots. Design partial outages so text/category discovery remains functional when speech/AI fails; manual area selection remains functional when location permission is denied; no calls proceed when authoritative eligibility is unknown.

Architecture risk and evidence gates

Gate

Required evidence / status

G1 — Eligibility

Real backend policy and transition enforcement across discovery/contact. OPEN.

G2 — Concurrency

Race/replay/idempotency and simultaneous state changes. OPEN.

G3 — Native OS

Android/iOS dialler behaviour, user confirmation, permissions. OPEN.

G4 — OTP context

Guest→OTP→return-to-provider→fresh deliberate Call. OPEN.

G5 — Location consistency

Coverage, fresh GPS, stale/offline, fixed businesses and result truthfulness. OPEN.

G6 — Events/privacy

Meaning of call events, retention, precise-location privacy, audit. OPEN.

EO-05

Backend-to-native-dialler handoff race unresolved. OPEN.

R39

Previously scoped read-only inspection pending actual source identity; user now confirms directories empty. No code inspection has occurred.

Earlier R29/R35/R36 synthetic checks are documentary evidence only; they cannot establish live backend readiness. Given all four directories are empty, architecture review must not claim an existing implementation or repository parity.

Architectural decisions requiring Product Owner review

ID

Decision / options

Recommendation

Blocker

ARCH-D01

Approve modular Laravel backend vs alternative backend

Laravel modular monolith with versioned API; avoid microservices

Yes

ARCH-D02

React Native Community CLI (Bare Workflow) vs Expo development builds/prebuild

Prefer Bare for direct native control; assess Expo against location, voice, push, build maintenance and cost with a small non-production evaluation later, only if separately authorised.

Yes

ARCH-D03

React admin and public website rendering

React admin; lightweight static/SSR informational website as needed

Yes

ARCH-D04

MySQL vs PostgreSQL/PostGIS for actual geo workloads

Prefer MySQL 8+; spatial and live-location benchmarks are required; no speculative PostgreSQL migration.

Yes

ARCH-D05

Speech recognition service strategy

Benchmark OS/on-device and cloud candidates on Nigerian speech, latency, privacy and cost

Yes

ARCH-D06

AI interpretation policy

Rules-first; selective OpenAI candidate with deterministic validated outputs and fallback

Yes

ARCH-D07

Map/geocode vendor

Evaluate Nigeria coverage, quotas, accuracy, privacy, pricing

Before integration

ARCH-D08

OTP and messaging vendor

Evaluate Nigerian deliverability, security, cost and support

Before integration

ARCH-D09

Hosting/deployment topology

Small maintainable deployment; choose region/vendor after budget/security assessment

Before deployment

ARCH-D10

Super Admin sensitive-change recovery

Protected last admin, step-up, independent recovery; decide dual control scope

Before RBAC implementation

ARCH-D11

Exact call auth expiry and handoff recovery

Short-lived, bound authorisation; resolve EO-05 with mobile evidence

Before call implementation

ARCH-D12

Voice MVP quality and budget thresholds

Pilot-based accuracy, latency, language claims and per-query cost ceilings

Before release

ARCH-D13

Repository boundaries and API compatibility

Three separate Git repositories for backend/, app/, admin/; central approved docs in project_docs/ outside those repos until governance of docs is selected; independent release with explicit contract/version compatibility.

Before tooling setup

ARCH-D14

Queue/cache/storage providers

Start simple; introduce complexity only when measured need justifies

Before infrastructure setup

Cross-document handoff and traceability

Later document

Architecture items to specify

Backend Implementation Specification

State machines, schemas, API contracts, policies, search/ranking, call auth, RBAC, events, idempotency

Mobile Implementation Specification

Voice permissions/capture, transcript UI, GPS/availability, OTP return context, dialler testing, low-end Android

Admin Implementation Specification

Staff/role/permission screens, effective-access preview, step-up and audit interaction

Security & Privacy

Threat model, exact retention, voice processor terms, location minimisation, incident and recovery controls

Testing & QA

G1–G6, EO-05, speech/accents/device benchmarks, performance and accessibility

Deployment & Operations

Vendor selection, environments, DNS, CI/CD, secrets, backups, monitoring, cost and rollback

Cursor Governance

Approved-decision hierarchy, stop rules, no unapproved implementation or product changes

Approval gate and next actions

This revised document remains Draft — Pending Review and Approval. Product Owner preferences for Bare Workflow, MySQL and three repositories are incorporated as architecture recommendations, not final approval of this entire document. No coding task, vendor signup, paid API call, local directory modification, Git initialisation, deployment, or production interaction is authorised.

Draft v1.1 — Targeted architectural clarifications

This section amends only ARCH-D02, ARCH-D04, ARCH-D13 and directly dependent operational and cross-document guidance. All other v1.0 proposals, approved product boundaries and unresolved evidence gates remain unchanged. Product Owner preferences are accepted for architectural recommendation, not interpreted as approval of this complete document.

15.1 React Native workflow assessment (ARCH-D02)

Criterion

Community CLI / Bare

Expo development build + prebuild

Native ownership

Android/iOS projects directly controlled; native code and config explicit

Prebuild generates native projects; can customize via config plugins or native edits, with regeneration discipline

Foreground/background GPS

Direct native APIs and libraries; platform restrictions still apply

Supported through Expo modules and development builds subject to OS policies, permissions, background execution and build configuration

Voice/audio and STT

Full native SDK choice and audio-session control

Custom native integrations possible with development builds/config plugins; Expo Go is not a valid proxy for full capabilities

Push notifications

Direct FCM/APNs integration and native configuration

Expo notifications and/or direct FCM/APNs possible; service and build choices affect operational dependencies

Performance and device reach

Not inherently faster; performance depends on chosen libraries and app design

Not inherently slower; benchmark affordable Android devices and low-network conditions

Maintenance/cost

More native build and upgrade maintenance; no mandatory Expo service fee

Convenient build/update ecosystem but optional hosted services may cost; config-plugin compatibility and prebuild discipline add considerations

Future native extensions

Maximum direct control

Often feasible with custom modules; friction depends on third-party SDK and native modifications

Recommendation: adopt Community CLI/Bare as the working architecture because direct ownership of Android/iOS projects aligns with the Product Owner preference and potentially complex provider location/voice integrations. Expo is a viable alternative, not rejected on unsupported technical grounds. Before implementation, compare specific background location, native audio/STT, notifications, release tooling and lifecycle cost; any workflow switch requires PO approval. iOS/Android background location and microphone operation are constrained by OS policies regardless of framework; do not promise continuous or unrestricted tracking.

15.2 MySQL geospatial and growth assessment (ARCH-D04)

MySQL is recommended as primary relational database. Proposed logical approach: store authoritative profile/coverage/availability separately from expiring provider location observations; filter by category, coverage, visibility and availability before geo ranking; use spatial POINT and appropriate SRID/indexing where supported, bounding-box or candidate prefilter and ST_Distance_Sphere (or validated equivalent) for approximate distance; bound radius, pagination and query frequency. Verify actual MySQL version-specific spatial index behaviour, SRID, coordinate order, units and query plans during implementation planning. Never return precise mobile coordinates to customers.

MySQL supports reviews, RBAC, audit, future subscriptions and promotions using ordinary relational structures and transactions. Risks are high-frequency GPS writes, hot indexes, expensive large-radius scans, complex polygon service areas, and advanced spatial topology. Consider retention/partitioning or dedicated read models only when justified by measured growth. PostgreSQL/PostGIS would be preferable if sophisticated polygon operations, spatial joins, geofencing or analytic workloads demonstrably exceed a reasonable MySQL design; no such requirement has been established. Benchmark representative query load, location update rates, index plans, data retention and restore behaviour before final production sizing.

15.3 Separate Git repositories and contract governance (ARCH-D13)

At implementation authorisation, establish distinct repositories for backend/ (Laravel/API), app/ (single React Native customer/provider client), and admin/ (React staff web client). Each has independent history, branches, ownership/access and CI checks. Independent deployments apply where technically appropriate; the mobile app is released via stores, while backend/admin deployment cadence may differ. Separate repositories do not imply microservices or three independent hosting stacks.

The backend owns canonical API schemas, authorization and error semantics. Maintain versioned API contracts (e.g., OpenAPI) in a designated source of authority, with generated or verified client bindings where useful; avoid hand-maintained divergent copies. Use compatibility policy, deprecation windows appropriate to delayed mobile-store upgrades, contract tests in all relevant repositories and coordinated change review for breaking endpoints. Share conventions through documentation and published contracts, not ungoverned code duplication. Central approved project_docs/ is the documentation authority; its Git/versioning and cross-repo synchronization mechanism remain to be approved. Keep environment-specific secrets outside Git; each repo owns its own example configuration and build pipeline.

15.4 Impact on later documents

Mobile implementation: Bare native build, permission and background-location lifecycle, audio/STT and push integration acceptance. Backend implementation: MySQL schema/spatial query design, GPS write/read capacity and API contract authority. Admin implementation: independently versioned React client and permission contract. Security/privacy: native background-location disclosure and exact-coordinate minimization. QA: device and voice benchmarks, geospatial correctness, API contract and cross-version compatibility tests. Deployment/operations: three repository CI/CD workflows, native signing, store releases, backend migration compatibility and release rollback coordination. Cursor governance: repo-scoped tasks and no cross-repo change without explicit scope. None of these later documents is modified here.

15.5 Outstanding architecture decisions

ARCH-D02: Final Bare selection after requirements-specific assessment and authorised evidence; exact voice/location SDKs and OS support remain open.

ARCH-D04: MySQL engine/version, schema and spatial benchmark acceptance thresholds pending; PostgreSQL is not required on current evidence.

ARCH-D13: Repository ownership, branch protections, canonical API contract publication, docs versioning and client compatibility/deprecation policy pending.

Existing ARCH-D05/D07–D12/D14, G1–G6 and EO-05 remain open as recorded in v1.0.

DRAFT v1.0 • NOT APPROVED • NO IMPLEMENTATION AUTHORISED

RODWORK  /  ARCHITECTURE REVIEW  /  RW-ARCH-001

Draft v1.2 — ARCH-APP-01 Controlled Decision Reconciliation

Document ID: RW-ARCH-001  |  Version: Draft v1.2  |  Date: 18 November 2026  |  Status: DRAFT — PENDING PRODUCT OWNER REVIEW AND APPROVAL

16.1 Scope and approval authority

The Product Owner expressly approved ARCH-APP-01 Option A: the recommendations associated with ARCH-D01 through ARCH-D14 are accepted as architectural principles only. This does not approve the consolidated Technical Architecture Document, any vendor, numeric threshold, implementation design, source-code change, Git setup, payment, testing, deployment, or production activity. No additional conditions were imposed. This annex updates the decision-status interpretation of Section 12 and Section 15.5 without replacing the original draft content.

16.2 Revision history and document status

Version

Date

Change

Approval status

1.0

18 Nov 2026

Initial technical architecture draft

Not approved

1.1

18 Nov 2026

Bare/Expo, MySQL/PostGIS, separate-repository assessment

Not approved as a document

1.2

18 Nov 2026

ARCH-APP-01 decision-status reconciliation; no substantive policy rewrite

Draft pending consolidated PO review

Interpretation rule: references elsewhere in this document describing ARCH-D01–D14 as “pending” or “recommendations, not selections” describe the earlier v1.0/v1.1 review state. As of ARCH-APP-01, their principles are approved, but detailed selections and evidence remain pending. All historical source text is retained for auditability.

16.3 ARCH-APP-01 approved architectural principles

ID

Approved principle (ARCH-APP-01)

Still open — requires later evidence/decision

ARCH-D01

Modular Laravel monolith, authoritative versioned backend API; avoid premature microservices.

Exact domain decomposition, G1/G2 proof.

ARCH-D02

React Native Community CLI/Bare as the working mobile architecture; Expo remains a viable alternative requiring PO-approved switch.

Native SDKs, OS capability evidence, lifecycle/build evaluation.

ARCH-D03

React-based admin; lightweight accessible indexable informational website, static/SSR as justified.

Specific rendering/build/deployment method and website placement.

ARCH-D04

MySQL as primary relational database; prefer a supported MySQL 8.x/LTS baseline and validate spatial workload.

Exact engine version, spatial correctness, indexing and sizing benchmarks.

ARCH-D05

Replaceable speech-to-text integration; evaluate device/OS and cloud options on Nigerian speech, privacy, latency and cost.

Provider selection, measured accuracy, device/network benchmarks.

ARCH-D06

Rules-first intent/category parsing; narrowly scoped optional AI for ambiguity with validated outputs and text/category fallback.

Model/provider choice, guardrails, cost ceilings and evaluation.

ARCH-D07

Use a justified maps/geocoding integration with Nigerian coverage and privacy/cost evaluation; avoid unnecessary live map rendering.

Vendor, quotas, map/licence/privacy terms.

ARCH-D08

Reliable Nigerian OTP delivery with anti-abuse, rate limiting, monitoring and fallback strategy if needed.

Provider(s), commercial terms, delivery evidence.

ARCH-D09

Cost-conscious, maintainable deployment with environment isolation, backup, monitoring and recovery; avoid unnecessary orchestration.

Host, region, capacity, domain/DNS and operational runbook.

ARCH-D10

Backend-enforced granular RBAC, protected Super Admin, last-admin protection, step-up and independent recovery; dual control for highest-risk changes.

Define dual-control action scope, trusted approver/recovery protocol and security tests.

ARCH-D11

Fresh server-side call eligibility, short-lived single-use customer/provider/context-bound authorisation and deliberate OS dialler handoff.

Exact expiry/replay/retry design and EO-05 evidence; no atomic OS handoff guarantee.

ARCH-D12

Pilot-based voice accuracy, response time, reliability, language claims and per-request cost controls.

Numeric release thresholds, language support evidence and test population.

ARCH-D13

Separate Git repositories for backend, app and admin; backend-owned versioned API contracts and compatibility governance; central approved documentation.

Repository owners/branch policies, docs versioning, contract publication, deprecation window.

ARCH-D14

Simplest adequate durable queues/cache/storage; database queues as starting candidate, private object storage where justified, Redis only when evidence warrants.

Specific drivers/vendors, capacity, security and failure recovery.

16.4 Evidence gates and unresolved risks

G1 authoritative eligibility; G2 concurrency/replay; G3 native dialler; G4 OTP context; G5 location/discovery consistency; and G6 events/privacy all remain OPEN. EO-05 (server-to-native-dialler handoff race) remains OPEN. Synthetic historical assessments are not proof of implementation. All four local project directories were reported empty by the Product Owner; no source implementation was inspected or changed.

16.5 Cross-document follow-through (no edits authorised here)

Business SOT and PRD: later approved voice-first MVP direction still requires separately authorised editorial alignment.

Backend specification: MySQL spatial strategy, eligibility, call authorisation, OpenAPI authority, RBAC and integration abstractions.

Mobile specification: Bare native project ownership, voice capture, foreground/background location policy, OTP return context and OS dialler tests.

Admin specification and Security/Privacy: protected Super Admin, least privilege, dual control scope, staff access revocation and audit.

QA: G1–G6, EO-05, Nigerian speech and device benchmarks, API compatibility and location correctness.

Deployment/Operations and Cursor Governance: three-repository release controls, vendor/budget approvals, environment separation and no unapproved work.

16.6 Approval gate

Product Owner review requested: confirm that this v1.2 annex faithfully records ARCH-APP-01 without altering the previously approved product/UX requirements. Until explicit consolidated approval, RW-ARCH-001 v1.2 remains DRAFT — PENDING REVIEW AND APPROVAL. This document does not authorise implementation, vendor commitments, local project-directory modification, Git initialisation, testing, deployment or production access.

DRAFT v1.0 • NOT APPROVED • NO IMPLEMENTATION AUTHORISED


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

Architecture-specific: ARCH-APP-01 approval of ARCH-D01–D14 principles and the later explicit approval of the consolidated Architecture Draft v1.2 are distinct approvals. This consolidation preserves both. No production vendor, exact version, build setup or implementation is thereby authorised.

Final consolidated review gate

STATUS: APPROVED DOCUMENTATION BASELINE — Consolidated v1.3 (Product Owner). No implementation, launch or commercial activation authority arises from documentation baseline approval alone. See `contracts/ROD-PO-005-DECISION-ADDENDUM.md`.

RODWORK  •  CONSOLIDATED REVIEW DRAFT v1.3  •  NOT IMPLEMENTATION AUTHORISATION