import Seo from '../components/Seo'
import { COMPANY } from '../lib/site'

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact"
        description="Contact Raslordeck Limited for Rodwork support, partnerships and general enquiries."
        path="/contact"
      />
      <div className="section page-hero">
        <h1>Contact</h1>
        <p>
          Reach Raslordeck Limited for Rodwork support and business enquiries.
          Dedicated Rodwork-branded support channels may be published as
          operations mature.
        </p>
      </div>
      <div className="section" style={{ paddingTop: 0 }}>
        <div className="contact-grid">
          <article className="panel contact-card">
            <h3>Support</h3>
            <p>
              Email:{' '}
              <a href={`mailto:${COMPANY.supportEmail}`}>{COMPANY.supportEmail}</a>
            </p>
            <p>
              Phone:{' '}
              <a href={`tel:${COMPANY.supportPhone}`}>{COMPANY.supportPhone}</a>
            </p>
          </article>
          <article className="panel contact-card">
            <h3>Company</h3>
            <p>{COMPANY.legalName}</p>
            <p>{COMPANY.addressLine}</p>
            <p>
              Office:{' '}
              <a href={`tel:${COMPANY.officePhone}`}>{COMPANY.officePhone}</a>
            </p>
          </article>
        </div>
      </div>
    </>
  )
}
