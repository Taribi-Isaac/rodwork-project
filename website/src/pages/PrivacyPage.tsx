
import Seo from '../components/Seo'
import { COMPANY } from '../lib/site'

export default function PrivacyPage() {
  return (
    <>
      <Seo
        title="Privacy Policy"
        description="Privacy Policy for Rodwork, a product of Raslordeck Limited — how personal data is collected, used, stored and protected."
        path="/privacy"
      />

      <div className="section page-hero">
        <h1>Privacy Policy</h1>
        <p>
          Effective date: 30 November 2026.
        </p>
      </div>

      <div className="section legal" style={{ paddingTop: 0 }}>
        <p>
          This Privacy Policy explains how {COMPANY.legalName} (“we”,
          “us”, “our”) collects, uses, stores, shares and protects
          personal data when you use Rodwork websites, mobile
          applications and related services (together, “Rodwork”).
        </p>

        <p>
          We approach privacy and data protection in accordance with
          the Nigeria Data Protection Act 2023 (NDPA), applicable
          Nigeria Data Protection Commission requirements and other
          relevant laws. Our approach is based on transparency,
          purpose limitation, data minimisation, appropriate security
          and respect for individuals' data protection rights.
        </p>

        <h2>1. Who we are</h2>

        <p>
          Rodwork is a product operated by {COMPANY.legalName},
          Nigeria.
        </p>

        <p>
          We operate Rodwork as a discovery and direct-connection
          marketplace that helps customers discover service providers
          and initiate contact with them. Rodwork facilitates
          discovery and communication but does not replace the
          independent relationship between customers and providers.
        </p>

        <p>
          For privacy, data protection and support enquiries, please
          use the contact details provided in section 15 of this
          Policy.
        </p>

        <h2>2. Scope of this Policy</h2>

        <p>
          This Policy applies to customers, guests, service providers
          and other individuals who interact with Rodwork.
        </p>

        <p>
          It covers personal data processed through:
        </p>

        <ul>
          <li>Website and application access.</li>
          <li>Account registration and phone OTP authentication.</li>
          <li>Customer and provider profiles.</li>
          <li>Service discovery, search and location-based features.</li>
          <li>Provider contact initiation and authorised calling flows.</li>
          <li>Customer reviews and provider responses.</li>
          <li>Reporting, blocking and moderation.</li>
          <li>Provider onboarding and account management.</li>
          <li>Customer support and administrative operations.</li>
        </ul>

        <h2>3. Personal data we collect</h2>

        <h3>3.1 Account and identity information</h3>

        <p>
          Depending on how you use Rodwork, we may collect:
        </p>

        <ul>
          <li>Phone numbers used for account registration and OTP authentication.</li>
          <li>Account identifiers, status and authentication records.</li>
          <li>Names and display names where provided.</li>
          <li>Provider recovery email addresses and verification status.</li>
          <li>Profile photographs, business names and business identity information submitted by providers.</li>
          <li>Provider profile information, service categories and business descriptions.</li>
        </ul>

        <h3>3.2 Location and discovery information</h3>

        <p>
          Rodwork processes location-related information to support
          relevant service discovery and location-aware features.
          Depending on the feature used, this may include:
        </p>

        <ul>
          <li>Locations selected or permitted by customers when searching for services.</li>
          <li>Approximate distances and geographic representations used for discovery.</li>
          <li>Provider business addresses, premises locations and service coverage information.</li>
          <li>Mobile provider location observations used to determine eligibility for live-nearby discovery.</li>
          <li>Temporary customer live-location information where the customer explicitly enables location sharing.</li>
        </ul>

        <p>
          Location information is processed according to the purpose
          of the feature and the applicable consent and access
          controls. Rodwork is designed to avoid exposing providers'
          exact live GPS coordinates to customers through ordinary
          discovery interfaces.
        </p>

        <h3>3.3 Usage, device and technical information</h3>

        <p>
          We may collect technical information necessary to operate,
          secure and improve Rodwork, including:
        </p>

        <ul>
          <li>IP addresses and technical connection information.</li>
          <li>Device, browser and application version information.</li>
          <li>Application and website activity logs.</li>
          <li>Security, authentication and system event records.</li>
          <li>Diagnostic information and error reports.</li>
        </ul>

        <h3>3.4 Communications and trust and safety information</h3>

        <p>
          To support platform integrity and user safety, we may
          process:
        </p>

        <ul>
          <li>Customer reviews and provider responses.</li>
          <li>Customer reports and complaints.</li>
          <li>Provider block-customer records.</li>
          <li>Provider contact-initiation references.</li>
          <li>Moderation records, administrative notes and audit events.</li>
          <li>Customer support correspondence.</li>
        </ul>

        <p>
          Contact-initiation references may be used to support
          legitimate platform functions, including review eligibility
          and trust and safety processes. A call-button interaction
          alone is not treated as proof that a telephone conversation
          actually occurred.
        </p>

        <h3>3.5 Payment information</h3>

        <p>
          Customer payments to service providers for services
          discovered through Rodwork are arranged directly between
          the customer and the provider, outside Rodwork.
        </p>

        <p>
          Rodwork does not act as an intermediary for these
          customer-provider service payments and does not collect
          or route them through its platform as part of its core
          discovery service.
        </p>

        <p>
          Rodwork may introduce platform-owned commercial products
          such as Premium subscriptions, Sponsored Featured
          Promotions and other advertising products. These
          commercial features and their associated payment processing
          remain inactive unless separately introduced and activated.
        </p>

        <p>
          Where platform-owned payments are activated, Paystack is
          the selected default payment gateway. We may process or
          receive transaction information necessary for payment
          confirmation, reconciliation, refunds, accounting,
          security and audit purposes.
        </p>

        <p>
          Payment information for Rodwork-owned transactions will
          be handled through the applicable payment partner and
          according to the relevant transaction terms and privacy
          requirements.
        </p>

        <h2>4. How and why we use personal data</h2>

        <p>
          We process personal data only for legitimate and
          appropriately defined purposes connected with operating
          Rodwork.
        </p>

        <p>These purposes include:</p>

        <ol>
          <li>
            <strong>Service discovery:</strong> Helping customers
            find relevant service providers through search,
            categories, location and provider profiles.
          </li>
          <li>
            <strong>Account authentication:</strong> Verifying
            users through phone OTP authentication and applicable
            account recovery processes.
          </li>
          <li>
            <strong>Provider management:</strong> Supporting
            provider onboarding, profile management, eligibility
            and discoverability.
          </li>
          <li>
            <strong>Communication:</strong> Facilitating authorised
            contact initiation between customers and service
            providers.
          </li>
          <li>
            <strong>Reviews and trust:</strong> Supporting review
            eligibility, reviews, provider responses, reporting
            and blocking.
          </li>
          <li>
            <strong>Safety and moderation:</strong> Investigating
            reports, preventing abuse, managing disputes and
            enforcing platform rules.
          </li>
          <li>
            <strong>Customer support:</strong> Responding to
            enquiries, complaints and technical issues.
          </li>
          <li>
            <strong>Security:</strong> Detecting suspicious
            activity, protecting accounts and maintaining
            platform integrity.
          </li>
          <li>
            <strong>Legal and operational obligations:</strong>
            Maintaining necessary records, responding to lawful
            requests and meeting applicable legal obligations.
          </li>
          <li>
            <strong>Product improvement:</strong> Improving
            reliability, usability, accessibility and service
            quality.
          </li>
        </ol>

        <p>
          We process personal data using applicable lawful bases
          under the NDPA, which may include consent, contractual
          necessity, legitimate interests, legal obligations and
          other lawful bases where applicable.
        </p>

        <p>
          Where processing relies on consent, individuals may
          withdraw that consent. Withdrawal does not affect the
          lawfulness of processing carried out before withdrawal.
          Where another lawful basis applies, withdrawing consent
          does not automatically require the termination of that
          separate processing.
        </p>

        <h2>5. Location privacy and permissions</h2>

        <p>
          Location is an important part of Rodwork's service
          discovery experience. We apply purpose limitation,
          appropriate access restrictions and user-controlled
          permissions when processing location information.
        </p>

        <h3>5.1 Customer location</h3>

        <p>
          Customers may select or permit a location to discover
          service providers within a relevant geographic area.
          Location permissions are used for the relevant discovery
          experience and are subject to the permissions granted
          through the application or device.
        </p>

        <p>
          Ordinary service discovery does not require customers
          to share their exact live location with providers.
        </p>

        <h3>5.2 Temporary customer live-location sharing</h3>

        <p>
          Where temporary customer live-location sharing is
          available, it is an optional feature and requires
          explicit customer consent.
        </p>

        <p>
          The default sharing duration is 30 minutes. Available
          duration options are:
        </p>

        <ul>
          <li>15 minutes.</li>
          <li>30 minutes (default).</li>
          <li>60 minutes.</li>
          <li>120 minutes.</li>
        </ul>

        <p>
          A maximum sharing duration of 120 minutes applies to
          each sharing session.
        </p>

        <p>
          Customer live-location sharing is designed to be:
        </p>

        <ul>
          <li>Explicitly authorised by the customer.</li>
          <li>Limited to the intended recipient.</li>
          <li>Restricted to the selected sharing duration.</li>
          <li>Revocable by the customer.</li>
          <li>Automatically subject to expiry when the authorised duration ends.</li>
        </ul>

        <p>
          Customers may withdraw permission before the selected
          duration expires. Location sharing must not be treated
          as permanent permission to track a customer.
        </p>

        <h3>5.3 Provider live-nearby location</h3>

        <p>
          Mobile service providers may opt in to live location
          functionality to qualify for relevant live-nearby
          discovery features.
        </p>

        <p>
          Live-nearby eligibility uses location observations
          subject to a maximum GPS freshness period of 15 minutes.
          Location information outside the applicable freshness
          requirement may not qualify a provider for live-nearby
          discovery until a sufficiently recent observation is
          available.
        </p>

        <p>
          Provider live location is used to support relevant
          discovery functionality. Customers are not ordinarily
          shown a provider's exact live GPS coordinates.
        </p>

        <h3>5.4 Location permissions and control</h3>

        <p>
          Users may manage device location permissions through
          their device settings and available Rodwork controls.
          Revoking a permission may affect the availability or
          operation of features that depend on that permission.
        </p>

        <p>
          We do not intend to maintain an indefinite archive of
          users' movement histories. Location-related information
          is retained according to its specific operational,
          security and legal purpose.
        </p>

        <h2>6. How we share personal data</h2>

        <p>
          We share personal data only where reasonably necessary
          for the operation of Rodwork, the provision of requested
          services, legitimate platform functions or compliance
          with applicable law.
        </p>

        <p>Depending on the circumstances, information may be shared with:</p>

        <ol>
          <li>
            <strong>Other Rodwork users:</strong> Information
            necessary for public provider profiles, customer
            reviews, provider responses and authorised contact
            or location-sharing features.
          </li>
          <li>
            <strong>Technology and service providers:</strong>
            Trusted service providers supporting hosting,
            infrastructure, SMS and OTP delivery, email,
            analytics, security and technical operations.
          </li>
          <li>
            <strong>Payment partners:</strong> Payment processors,
            including Paystack where activated, for Rodwork-owned
            commercial transactions.
          </li>
          <li>
            <strong>Professional advisers:</strong> Legal,
            accounting, security and other professional advisers
            where reasonably necessary.
          </li>
          <li>
            <strong>Government authorities and regulators:</strong>
            Competent authorities where disclosure is required
            by applicable law or a lawful request.
          </li>
        </ol>

        <p>
          Service providers processing personal data on our behalf
          are expected to operate under appropriate contractual,
          confidentiality and data protection obligations.
        </p>

        <p>
          We do not sell personal data.
        </p>

        <p>
          We do not use private communications, user reports or
          customer live-location sharing history for advertising
          targeting.
        </p>

        <h2>7. International data transfers</h2>

        <p>
          Some of the technology and infrastructure supporting
          Rodwork may involve service providers or systems located
          outside Nigeria.
        </p>

        <p>
          Where personal data is transferred outside Nigeria, we
          will apply the applicable requirements of the NDPA,
          including appropriate transfer safeguards, adequacy
          considerations or other legally recognised transfer
          mechanisms.
        </p>

        <p>
          International transfers will be assessed according to
          the nature of the information, the destination and the
          applicable data protection requirements.
        </p>

        <h2>8. Data retention and account closure</h2>

        <p>
          We retain personal data only for as long as reasonably
          necessary to fulfil the specific purpose for which it
          was collected, meet applicable legal obligations,
          protect platform security or resolve legitimate
          operational and dispute-related matters.
        </p>

        <p>
          Rodwork applies purpose-based and category-specific
          retention rather than indefinite or blanket retention
          of all user information.
        </p>

        <h3>8.1 Contact records</h3>

        <p>
          Provider-facing recent-contact visibility is limited
          to a 30-day period.
        </p>

        <p>
          Ordinary contact-initiation reference records are
          retained for 180 days to support relevant operational,
          trust and safety and review-eligibility functions.
        </p>

        <p>
          A contact-initiation reference does not establish that
          a telephone conversation actually occurred.
        </p>

        <h3>8.2 Location information</h3>

        <p>
          Location-related information is subject to its specific
          operational purpose and applicable access and retention
          restrictions.
        </p>

        <p>
          Temporary customer live-location sharing is subject
          to the selected sharing duration, expiry and revocation
          controls described in section 5.
        </p>

        <p>
          We do not retain indefinite movement-history archives
          or apply blanket retention periods to location data.
        </p>

        <h3>8.3 Reviews, reports and moderation records</h3>

        <p>
          Reviews, reports, blocking records and moderation
          information may be retained for as long as reasonably
          necessary to support platform integrity, user safety,
          dispute handling, auditability and applicable legal
          obligations.
        </p>

        <h3>8.4 Account closure and deletion</h3>

        <p>
          When an account is closed, we take appropriate steps
          to end the associated public discoverability and
          access to account-dependent services, as applicable.
        </p>

        <p>
          Personal data may be deleted, anonymised or restricted
          from ordinary use where appropriate. However, certain
          records may need to be preserved for legitimate legal,
          security, fraud-prevention, dispute-resolution or
          regulatory purposes.
        </p>

        <p>
          Any restricted preservation must have an appropriate
          purpose and must not be used as justification for
          indefinite general-purpose retention.
        </p>

        <p>
          Specific retention periods are determined by the
          applicable data category, operational requirement
          and legal obligations.
        </p>

        <h2>9. Data security</h2>

        <p>
          We implement appropriate technical and organisational
          measures designed to protect personal data against
          unauthorised access, disclosure, alteration, loss,
          destruction and misuse.
        </p>

        <p>These measures may include:</p>

        <ul>
          <li>Access controls and least-privilege permissions.</li>
          <li>Authentication and account security measures.</li>
          <li>Appropriate encryption of information in transit.</li>
          <li>Administrative access restrictions and audit records.</li>
          <li>Security monitoring and incident response procedures.</li>
          <li>Appropriate safeguards for third-party service providers.</li>
        </ul>

        <p>
          No internet-based platform can guarantee absolute
          security. However, we work to maintain safeguards
          appropriate to the nature and risks of the personal
          data we process.
        </p>

        <h2>10. Children and age considerations</h2>

        <p>
          Rodwork is designed for individuals who can lawfully
          use its services and participate in the relevant
          customer-provider relationships.
        </p>

        <p>
          We recognise that additional safeguards may apply
          when personal data relates to children or individuals
          who require parental or guardian authorisation under
          applicable law.
        </p>

        <p>
          Where consent or another form of authorisation is
          legally required for processing a child's personal
          data, the applicable requirements must be satisfied.
        </p>

        <p>
          We do not intend to knowingly process children's
          personal data in a manner that violates applicable
          data protection requirements.
        </p>

        <h2>11. Your data protection rights</h2>

        <p>
          Subject to applicable law and relevant exemptions,
          individuals whose personal data is processed by
          Rodwork may exercise the following rights:
        </p>

        <ul>
          <li>
            <strong>Right to be informed:</strong> To receive
            information about how personal data is collected
            and processed.
          </li>
          <li>
            <strong>Right of access:</strong> To request access
            to personal data held about you.
          </li>
          <li>
            <strong>Right to rectification:</strong> To request
            correction of inaccurate or incomplete personal
            data.
          </li>
          <li>
            <strong>Right to erasure:</strong> To request
            deletion of personal data where the applicable
            legal conditions are satisfied.
          </li>
          <li>
            <strong>Right to restriction:</strong> To request
            restriction of certain processing activities.
          </li>
          <li>
            <strong>Right to object:</strong> To object to
            certain processing activities where the law
            provides that right.
          </li>
          <li>
            <strong>Right to withdraw consent:</strong> To
            withdraw consent where processing is based on
            consent.
          </li>
          <li>
            <strong>Right to data portability:</strong> To
            request applicable personal data in a structured,
            commonly used and machine-readable format where
            legally available.
          </li>
        </ul>

        <p>
          These rights are subject to applicable legal
          conditions and exemptions. For example, we may
          need to preserve certain records where required
          by law or where a legitimate and legally recognised
          preservation ground applies.
        </p>

        <p>
          To exercise your rights, contact us using the
          information provided in section 15.
        </p>

        <p>
          You also have the right to lodge a complaint with
          the Nigeria Data Protection Commission (NDPC)
          where you believe your personal data has been
          processed in violation of applicable data
          protection law.
        </p>

        <h2>12. Cookies and similar technologies</h2>

        <p>
          Rodwork's informational website and digital services
          may use cookies and similar technologies to support
          essential functionality, security, user preferences
          and limited analytics.
        </p>

        <p>
          Strictly necessary technologies may be used where
          required for the proper operation and security of
          the website or application.
        </p>

        <p>
          Where non-essential cookies or similar technologies
          are introduced, appropriate information and consent
          controls will be provided in accordance with
          applicable requirements.
        </p>

        <h2>13. Personal data breaches</h2>

        <p>
          We maintain procedures for identifying, assessing,
          managing and responding to suspected or confirmed
          personal data breaches.
        </p>

        <p>
          Where a personal data breach occurs, we will assess
          its nature, scope, potential impact and applicable
          notification requirements.
        </p>

        <p>
          Where required by applicable law, we will notify
          the Nigeria Data Protection Commission and affected
          individuals within the relevant statutory timelines.
        </p>

        <p>
          We may also take appropriate steps to contain the
          incident, mitigate potential harm, investigate its
          cause and strengthen relevant security controls.
        </p>

        <h2>14. Changes to this Privacy Policy</h2>

        <p>
          We may update this Privacy Policy as Rodwork's
          features, operations, technology and applicable
          legal requirements evolve.
        </p>

        <p>
          Where material changes are made, we will take
          appropriate steps to communicate them through
          relevant website or product notices.
        </p>

        <p>
          The effective date displayed at the beginning
          of this Policy indicates when the current version
          takes effect.
        </p>

        <h2>15. Contact and privacy enquiries</h2>

        <p>
          If you have questions about this Privacy Policy,
          wish to exercise your data protection rights or
          have concerns about how Rodwork processes your
          personal data, please contact us:
        </p>

        <p>
          <strong>Company:</strong> {COMPANY.legalName}
          <br />
          <strong>Product:</strong> Rodwork
          <br />
          <strong>Email:</strong> {COMPANY.supportEmail}
          <br />
          <strong>Phone:</strong> {COMPANY.supportPhone}
          <br />
          <strong>Address:</strong> {COMPANY.addressLine}
        </p>

        <p>
          We will review and respond to privacy enquiries
          in accordance with applicable data protection
          requirements.
        </p>
      </div>
    </>
  )
}
