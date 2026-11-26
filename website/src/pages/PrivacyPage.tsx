export default function PrivacyPage() {
  return (
    <div className="section page-hero">
      <h1>Privacy Policy</h1>
      <div className="prose">
        <p>
          This page is a public summary placeholder for Rodwork’s privacy
          posture. Final legal text will replace this draft before public launch.
        </p>
        <h2>What we collect</h2>
        <p>
          Account details such as phone number for OTP login, search location
          needed to check coverage, and optional feedback such as reviews and
          reports.
        </p>
        <h2>What we do not expose</h2>
        <p>
          Customer apps do not receive raw provider phone numbers until a call is
          authorised, and do not receive exact live GPS coordinates of providers.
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
