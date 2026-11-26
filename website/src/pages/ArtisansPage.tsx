import ComingSoonCta from '../components/ComingSoonCta'

export default function ArtisansPage() {
  return (
    <>
      <section className="artisans-hero" aria-label="For artisans">
        <div className="artisans-hero-copy">
          <h1>More customers. Right where you are.</h1>
          <p>
            Rodwork connects skilled artisans with customers looking for help —
            right now.
          </p>
          <ComingSoonCta label="Download Rodwork" />
        </div>
        <div className="artisans-hero-media">
          <img
            src="/artisans/male-artisan-on-coverall.jpg"
            alt="Artisan ready to take customer calls"
            width={720}
            height={1080}
          />
        </div>
      </section>

      <section className="section">
        <h2>Why artisans join Rodwork</h2>
        <p className="lead">
          Stay discoverable, stay in control, and build a stronger local
          reputation.
        </p>
        <div className="benefits-grid">
          <article className="card">
            <h3>Get discovered</h3>
            <p>
              Appear in nearby searches when customers need your trade — voice
              or text.
            </p>
          </article>
          <article className="card">
            <h3>Control your availability</h3>
            <p>
              Go live when you can take work. Pause when you need to focus
              elsewhere.
            </p>
          </article>
          <article className="card">
            <h3>Respond to reviews</h3>
            <p>
              Reply to customer feedback and show how you handle real work.
            </p>
          </article>
          <article className="card">
            <h3>Build reputation</h3>
            <p>
              Grow trust through clear profile details, coverage, and customer
              reviews.
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <h2>How to join</h2>
        <div className="steps-grid">
          <article className="card">
            <span className="step-num">1</span>
            <h3>Download</h3>
            <p>Install Rodwork on your phone when the app launches.</p>
          </article>
          <article className="card">
            <span className="step-num">2</span>
            <h3>Register your services</h3>
            <p>
              Set up your profile, coverage areas, and the trades you offer.
            </p>
          </article>
          <article className="card">
            <span className="step-num">3</span>
            <h3>Go live and get calls</h3>
            <p>
              Turn on availability and start receiving calls from nearby
              customers.
            </p>
          </article>
        </div>
      </section>

      <section className="final-cta">
        <div className="final-cta-inner">
          <h2>Ready to grow with Rodwork?</h2>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <ComingSoonCta label="Download Rodwork" dark />
          </div>
        </div>
      </section>
    </>
  )
}
