import Seo from '../components/Seo'
import { COMPANY } from '../lib/site'

export default function TermsPage() {
  return (
    <>
      <Seo
        title="Terms & Conditions"
        description="Terms and Conditions for using Rodwork, operated by Raslordeck Limited."
        path="/terms"
      />
      <div className="section page-hero">
        <h1>Terms &amp; Conditions</h1>
        <p>
          Draft for qualified Nigerian legal review. Effective date to be
          confirmed on publication. Operator: {COMPANY.legalName}.
        </p>
      </div>
      <div className="section legal" style={{ paddingTop: 0 }}>
        <h2>1. Introduction</h2>
        <p>
          These Terms &amp; Conditions (“Terms”) govern access to and use of
          Rodwork websites, mobile applications and related services operated by{' '}
          {COMPANY.legalName} (“Rodwork”, “we”, “us”, “our”). By creating an
          account or using Rodwork, you agree to these Terms and our Privacy
          Policy.
        </p>
        <p>
          These Terms are a first draft for Nigerian counsel review. They are not
          final legal advice and do not waive non-waivable statutory rights.
        </p>

        <h2>2. Definitions</h2>
        <ol>
          <li>
            <strong>Customer</strong> means a person who uses Rodwork to discover
            or contact providers.
          </li>
          <li>
            <strong>Provider</strong> means an individual or business that
            creates a provider profile to become discoverable for local services.
          </li>
          <li>
            <strong>Call initiation</strong> means a customer’s deliberate use of
            Rodwork’s call action to open the device dialler for a provider.
          </li>
          <li>
            <strong>Platform</strong> means Rodwork’s software, content and
            related services.
          </li>
        </ol>

        <h2>3. Nature of the Platform</h2>
        <p>
          Rodwork is a discovery and direct-contact platform. Rodwork helps
          customers find relevant providers and initiate phone calls. Rodwork
          does not itself book, manage, allocate, monitor, certify completion of,
          or process payment for customer–provider jobs. Negotiation, service
          delivery and payment occur between the customer and the provider.
        </p>

        <h2>4. Eligibility</h2>
        <p>
          You must be legally capable of entering into these Terms and of using
          telephony services in Nigeria. Exact minimum age and capacity
          requirements should be confirmed by counsel before publication.
        </p>

        <h2>5. Accounts and registration</h2>
        <ol>
          <li>Guests may browse and search public information without an account.</li>
          <li>
            Calling a provider requires lightweight phone OTP registration and a
            deliberate second call action after sign-in.
          </li>
          <li>
            Providers must complete required onboarding steps, including truthful
            profile information and verified recovery email before public
            discoverability.
          </li>
          <li>
            You are responsible for the accuracy of information you submit and
            for safeguarding access to your device and OTP codes.
          </li>
        </ol>

        <h2>6. Customer obligations</h2>
        <ol>
          <li>Use Rodwork lawfully and respectfully.</li>
          <li>Do not harass providers or misuse reporting tools.</li>
          <li>
            Understand that a call initiation is not proof that a call was
            answered, a job was completed, or payment occurred.
          </li>
          <li>
            Agree service details and payment directly with the provider outside
            Rodwork’s core discovery flow.
          </li>
        </ol>

        <h2>7. Provider obligations</h2>
        <ol>
          <li>Provide truthful identity, service, coverage and premises information.</li>
          <li>
            Maintain required verification steps and keep availability
            information reasonably accurate.
          </li>
          <li>
            For mobile live-nearby features, opt in knowingly and provide location
            updates consistent with product rules.
          </li>
          <li>
            Do not impersonate others, publish misleading credentials, or misuse
            customer information obtained through Rodwork.
          </li>
          <li>
            Respond to reviews professionally and comply with moderation
            decisions.
          </li>
        </ol>

        <h2>8. Discovery, ranking and communications</h2>
        <p>
          Search and ranking are governed by platform rules including taxonomy,
          coverage, availability and account status. Rodwork may use voice
          transcription and rules-first interpretation to support search. Rodwork
          does not guarantee that any provider will answer, accept work, or meet
          a customer’s expectations.
        </p>

        <h2>9. Reviews, reports and blocking</h2>
        <ol>
          <li>
            Customers may leave reviews where a valid contact-initiation
            reference exists, subject to platform rules.
          </li>
          <li>Providers may post one public response to a review, subject to moderation.</li>
          <li>Customers may report providers; providers may block abusive customers according to product rules.</li>
          <li>
            Rodwork may suspend, reinstate or otherwise act on accounts to protect
            safety and platform integrity.
          </li>
        </ol>

        <h2>10. Fees and commercial products</h2>
        <p>
          Core discovery for customers remains useful without a search fee.
          Optional commercial products (including Premium, Featured Promotions
          and Contextual Ads) and Paystack-processed Rodwork-owned charges remain
          inactive until expressly activated. No purchase of inactive commercial
          products is offered through these Terms until activation and separate
          commercial terms are approved.
        </p>

        <h2>11. Prohibited conduct</h2>
        <p>
          You must not engage in fraud, harassment, hate or violent content,
          scraping or reverse engineering that violates law or security, spam,
          impersonation, or any attempt to circumvent safety, privacy or access
          controls.
        </p>

        <h2>12. Intellectual property</h2>
        <p>
          Rodwork branding, software and platform content are owned by or
          licensed to {COMPANY.legalName}. Users retain rights in their own
          submitted content, and grant Rodwork a licence to host and display that
          content for platform operation.
        </p>

        <h2>13. Platform availability</h2>
        <p>
          We aim to keep Rodwork available and useful, but do not warrant
          uninterrupted or error-free operation. Maintenance, network conditions
          and third-party dependencies may affect availability.
        </p>

        <h2>14. Suspension and termination</h2>
        <p>
          We may suspend or terminate access where reasonably necessary for
          safety, legal compliance, fraud prevention or Terms violations. Users
          may request account closure subject to Privacy Policy retention rules
          and legitimate preservation needs.
        </p>

        <h2>15. Disclaimers and liability</h2>
        <p>
          To the fullest extent permitted by Nigerian law, Rodwork is provided on
          an “as available” basis for discovery and contact facilitation. We are
          not a party to customer–provider service contracts formed outside the
          platform. Nothing in these Terms excludes liability that cannot
          lawfully be excluded.
        </p>
        <p>
          Liability caps, indemnity scope and consumer-law carve-outs require
          counsel drafting before publication.
        </p>

        <h2>16. Complaints and disputes</h2>
        <p>
          Contact us using the details below. Escalation pathways, mediation
          options and jurisdiction clauses should be settled by Nigerian counsel.
          Pending that confirmation, these Terms are intended to be governed by
          the laws of the Federal Republic of Nigeria.
        </p>

        <h2>17. Changes</h2>
        <p>
          We may update these Terms as Rodwork evolves. Material changes will be
          notified through reasonable product or website notices.
        </p>

        <h2>18. Contact</h2>
        <p>
          {COMPANY.legalName}<br />
          {COMPANY.addressLine}<br />
          Email: {COMPANY.supportEmail}<br />
          Phone: {COMPANY.supportPhone}
        </p>
        <p>
          <strong>Legal review flags:</strong> confirm governing law/venue,
          liability caps, consumer rights carve-outs, age eligibility, provider
          category-specific regulatory disclosures, and commercial addenda for
          any activated paid products.
        </p>
      </div>
    </>
  )
}
