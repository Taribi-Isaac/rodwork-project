import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import StoreBadges from '../components/StoreBadges'

export default function HowItWorksPage() {
  return (
    <>
      <Seo
        title="How it works"
        description="Learn how customers discover providers on Rodwork and how providers become discoverable and receive calls."
        path="/how-it-works"
      />

      <section className="how-hero">
        <div className="immersive-inner">
          <p className="eyebrow">How it works</p>
          <h1>
            Simple for customers.{' '}
            <span className="accent">Clear for providers.</span>
          </h1>
          <p>
            Rodwork is built around discovery and direct calling — so people can
            find local help and speak with providers without unnecessary
            complexity.
          </p>
        </div>
      </section>

      <Reveal as="section" className="section">
        <h2 className="section-title">For customers</h2>
        <div className="split">
          <div className="panel-grid">
            <article className="panel">
              <span className="step-num">1</span>
              <h3>Choose your area</h3>
              <p>
                Allow location or select an area so Rodwork can show relevant
                nearby providers.
              </p>
            </article>
            <article className="panel">
              <span className="step-num">2</span>
              <h3>Search by voice or text</h3>
              <p>
                Describe what you need. Review and edit voice transcripts when
                needed.
              </p>
            </article>
            <article className="panel">
              <span className="step-num">3</span>
              <h3>Inspect providers</h3>
              <p>
                Open profiles to understand services, coverage signals and
                reviews.
              </p>
            </article>
            <article className="panel">
              <span className="step-num">4</span>
              <h3>Call when ready</h3>
              <p>
                Complete a quick phone OTP if you are new, then place a deliberate
                call to the provider.
              </p>
            </article>
          </div>
          <div className="phone-frame">
            <img
              src="/screens/login-screen.png"
              alt="Rodwork login screen"
              width={280}
              height={560}
              loading="lazy"
            />
          </div>
        </div>
      </Reveal>

      <div className="section-light">
        <Reveal as="section" className="section">
          <h2 className="section-title">For providers</h2>
          <div className="panel-grid three">
            <article className="panel">
              <span className="step-num">1</span>
              <h3>Register</h3>
              <p>Sign up with phone OTP and begin your provider profile.</p>
            </article>
            <article className="panel">
              <span className="step-num">2</span>
              <h3>Complete baseline details</h3>
              <p>
                Add services, coverage, availability, imagery and verify your
                recovery email before public discoverability.
              </p>
            </article>
            <article className="panel">
              <span className="step-num">3</span>
              <h3>Go live and take calls</h3>
              <p>
                Become discoverable, manage availability, and respond when
                customers call.
              </p>
            </article>
          </div>
        </Reveal>
      </div>

      <Reveal as="section" className="section">
        <h2 className="section-title">What happens after the call</h2>
        <p className="section-lead">
          Rodwork helps you discover and connect. Scope, timing, pricing and
          payment are agreed directly between the customer and the provider.
        </p>
        <StoreBadges />
      </Reveal>
    </>
  )
}
