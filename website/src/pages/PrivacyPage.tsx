import Seo from '../components/Seo'
import { COMPANY } from '../lib/site'

export default function PrivacyPage() {
  return (
    <>
      <Seo
        title="Privacy Policy"
        description="Privacy Policy for Rodwork, a product of Raslordeck Limited — how personal data is collected, used and protected."
        path="/privacy"
      />
      <div className="section page-hero">
        <h1>Privacy Policy</h1>
        <p>
          Draft for qualified Nigerian legal review. Effective date to be
          confirmed on publication. Controller: {COMPANY.legalName}.
        </p>
      </div>
      <div className="section legal" style={{ paddingTop: 0 }}>
        <p>
          This Privacy Policy explains how {COMPANY.legalName} (“we”, “us”,
          “our”) collects, uses, stores, shares and protects personal data when
          you use Rodwork websites, mobile applications and related services
          (together, “Rodwork”).
        </p>
        <p>
          This draft is informed by the Nigeria Data Protection Act 2023 (NDPA),
          applicable Nigeria Data Protection Commission guidance, and relevant
          obligations that may continue under the Nigeria Data Protection
          Regulation 2019 to the extent still applicable. It also considers
          related cybersecurity and consumer-protection expectations applicable
          to Nigerian digital platforms. It is not final legal advice and does
          not by itself certify regulatory compliance.
        </p>

        <h2>1. Who we are</h2>
        <p>
          Rodwork is operated by {COMPANY.legalName}, Nigeria. Contact details
          for privacy and support enquiries are set out in section 15 and on our
          Contact page.
        </p>
        <p>
          Outstanding confirmation for legal counsel: exact registered company
          number, Data Protection Officer (if appointed), and preferred privacy
          email alias for Rodwork-specific correspondence.
        </p>

        <h2>2. Scope</h2>
        <p>
          This Policy applies to customers, guests, providers, and other users
          who interact with Rodwork. It covers personal data processed through
          account registration, discovery, calling authorisation, reviews,
          reporting/moderation, provider onboarding, and support communications.
        </p>

        <h2>3. Personal data we collect</h2>
        <h3>3.1 Account and identity data</h3>
        <p>
          Phone numbers used for OTP authentication; account status; provider
          recovery email addresses and verification status; names or display
          names where provided; profile imagery and business identity details
          submitted by providers.
        </p>
        <h3>3.2 Location and discovery data</h3>
        <p>
          Search locations selected or permitted by users; approximate distance
          representations used for discovery; provider coverage information;
          mobile provider location observations used for live-nearby eligibility
          where opted in; temporary customer live-location sharing only if and
          when that capability is enabled with explicit consent.
        </p>
        <h3>3.3 Usage and device data</h3>
        <p>
          App and website technical logs, device/app version information, IP
          addresses, security/event logs, and diagnostic data needed to operate,
          secure and improve Rodwork.
        </p>
        <h3>3.4 Communications and trust &amp; safety data</h3>
        <p>
          Reviews and review responses; customer reports; provider
          block-customer records; moderation notes and audit events; support
          correspondence.
        </p>
        <h3>3.5 Payment data</h3>
        <p>
          Rodwork’s core customer–provider service negotiation and payment occur
          outside Rodwork. Platform commercial products (such as Premium,
          Featured Promotions or advertising) and any Paystack-processed
          Rodwork-owned charges are inactive unless separately activated. If
          activated, payment metadata required to process those Rodwork-owned
          transactions may be collected through approved payment partners.
        </p>

        <h2>4. Purposes and lawful bases</h2>
        <p>We process personal data to:</p>
        <ol>
          <li>Provide discovery, profile viewing and call-authorisation features.</li>
          <li>Authenticate users and secure accounts (including OTP and recovery email flows).</li>
          <li>Enable provider onboarding, eligibility and discoverability controls.</li>
          <li>Support reviews, reporting, blocking and moderation.</li>
          <li>Operate customer support and incident response.</li>
          <li>Maintain audit trails and comply with legal obligations.</li>
          <li>Improve product quality, safety and reliability.</li>
        </ol>
        <p>
          Under the NDPA, processing should rest on one or more lawful bases such
          as consent, performance of a contract/service request, legal obligation,
          vital interests, public interest, or legitimate interests balanced
          against data subject rights. Exact mapping of each processing activity
          to a lawful basis should be confirmed during legal review and DPIA
          (where required).
        </p>

        <h2>5. Location privacy principles</h2>
        <p>
          Location is used to make discovery truthful and useful. Customer apps
          are designed to avoid exposing exact live provider GPS coordinates.
          Mobile providers opt in to live location for live-nearby eligibility.
          Temporary customer live-location sharing, if enabled, requires explicit
          consent, is time-bounded, recipient-specific and revocable.
        </p>

        <h2>6. Sharing of personal data</h2>
        <p>We may share personal data with:</p>
        <ol>
          <li>Other users, only as needed for public profiles, reviews and authorised calling flows.</li>
          <li>Service providers acting on our instructions (hosting, SMS/OTP, email, analytics, security), under appropriate contracts.</li>
          <li>Payment processors for activated Rodwork-owned commercial charges, if any.</li>
          <li>Professional advisers and competent authorities where legally required.</li>
        </ol>
        <p>
          We do not sell personal data. We do not use private communications,
          reports, or customer live-location sharing history for advertising
          targeting.
        </p>

        <h2>7. International transfers</h2>
        <p>
          If personal data is transferred outside Nigeria, we will implement
          safeguards consistent with NDPA requirements (such as contractual
          clauses, adequacy considerations, or other approved mechanisms) and
          document transfer justifications for legal review.
        </p>

        <h2>8. Retention</h2>
        <p>
          We retain personal data only for as long as needed for the purposes
          above, including safety, dispute, audit, accounting and legal
          preservation needs. Account closure ends public discoverability for
          providers as appropriate; residual retention for investigations or
          legal obligations may apply. Exact retention schedules require
          operational confirmation.
        </p>

        <h2>9. Security</h2>
        <p>
          We apply technical and organisational measures appropriate to risk,
          including access controls, audited administrative actions, encrypted
          transit where applicable, and least-privilege staff permissions.
          Absolute security cannot be guaranteed.
        </p>

        <h2>10. Children</h2>
        <p>
          Rodwork is intended for users who can lawfully enter platform
          relationships and use telephony services. Age thresholds and parental
          consent requirements should be confirmed with counsel before
          publication.
        </p>

        <h2>11. Your rights under Nigerian data protection law</h2>
        <p>
          Subject to applicable exemptions, you may have rights to be informed,
          access, correct, delete, restrict or object to certain processing,
          withdraw consent where processing is consent-based, and data
          portability where applicable. You may also lodge complaints with the
          Nigeria Data Protection Commission.
        </p>

        <h2>12. Cookies and similar technologies</h2>
        <p>
          The informational website may use strictly necessary cookies and
          limited analytics technologies. Non-essential cookies, if introduced,
          will require appropriate notice and consent controls.
        </p>

        <h2>13. Breach response</h2>
        <p>
          Where a personal data breach occurs, we will assess risk and notify
          affected individuals and/or the Commission as required by applicable
          law and internal incident procedures.
        </p>

        <h2>14. Changes</h2>
        <p>
          We may update this Policy as Rodwork evolves. Material changes will be
          communicated through appropriate product or website notices.
        </p>

        <h2>15. Contact</h2>
        <p>
          Privacy enquiries: {COMPANY.supportEmail}<br />
          Phone: {COMPANY.supportPhone}<br />
          Address: {COMPANY.addressLine}
        </p>
        <p>
          <strong>Legal review flags:</strong> confirm Rodwork-specific privacy
          contact, NDPR/NDPA register status if required, DPO appointment,
          retention schedule, processor register, and whether temporary
          live-location sharing is active at publication time.
        </p>
      </div>
    </>
  )
}
