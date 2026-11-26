export default function PrivacyPage() {
  return (
    <div className="section page-hero">
      <h1>Privacy Policy</h1>
      <div className="prose">
        <p>
          This page is a public summary placeholder for Rodwork’s privacy
          posture. Final legal text will replace this draft after Product Owner
          and legal review.
        </p>
        <h2>What we collect</h2>
        <p>
          We collect the information needed to run Rodwork well: phone numbers
          for secure OTP login, location used to show relevant nearby artisans,
          and optional feedback such as reviews and reports.
        </p>
        <h2>How we protect people on the platform</h2>
        <p>
          We keep sensitive connection details controlled. Calls are authorised
          through a deliberate customer action, and provider location is handled
          to support discovery without exposing exact live GPS to customers.
        </p>
        <h2>Contact</h2>
        <p>
          Privacy questions can be sent to{' '}
          <a href="mailto:privacy@rodwork.com">privacy@rodwork.com</a>.
        </p>
      </div>
    </div>
  )
}
