import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import StoreBadges from '../components/StoreBadges'

export default function ProvidersPage() {
  return (
    <>
      <Seo
        title="For Providers"
        description="Join Rodwork as a provider. Become discoverable to nearby customers and receive direct calls for your services."
        path="/providers"
      />

      <section className="providers-hero">
        <div className="immersive-inner">
          <p className="eyebrow">For Providers</p>
          <h1>
            More visibility.{' '}
            <span className="accent">Right where customers are searching.</span>
          </h1>
          <p>
            Rodwork helps eligible local providers become discoverable to people
            nearby — then connects those conversations with a direct phone call.
          </p>
          <StoreBadges />
        </div>
      </section>

      <Reveal as="section" className="section">
        <h2 className="section-title">What Rodwork offers providers</h2>
        <p className="section-lead">
          A practical way to show your services, coverage and availability to
          customers who are already looking for help.
        </p>
        <div className="panel-grid two">
          <article className="panel">
            <h3>Get discovered</h3>
            <p>
              Appear in nearby searches when customers look for the services you
              offer.
            </p>
          </article>
          <article className="panel">
            <h3>Control availability</h3>
            <p>
              Go live when you can take work. Pause when you need to focus
              elsewhere.
            </p>
          </article>
          <article className="panel">
            <h3>Receive direct calls</h3>
            <p>
              Talk with interested customers yourself — clear, personal and
              immediate.
            </p>
          </article>
          <article className="panel">
            <h3>Build reputation</h3>
            <p>
              Maintain a clear profile and respond to reviews that help customers
              understand your work.
            </p>
          </article>
        </div>
      </Reveal>

      <div className="section-light">
        <Reveal as="section" className="section">
          <div className="split">
            <div>
              <h2 className="section-title">How providers join</h2>
              <div className="panel-grid">
                <article className="panel">
                  <span className="step-num">1</span>
                  <h3>Download Rodwork</h3>
                  <p>Install the app and start provider registration.</p>
                </article>
                <article className="panel">
                  <span className="step-num">2</span>
                  <h3>Complete your profile</h3>
                  <p>
                    Add your services, coverage, availability details and required
                    verification steps, including recovery email before public
                    discoverability.
                  </p>
                </article>
                <article className="panel">
                  <span className="step-num">3</span>
                  <h3>Go live</h3>
                  <p>
                    Become discoverable and start receiving calls from nearby
                    customers.
                  </p>
                </article>
              </div>
            </div>
            <div className="photo-panel">
              <img
                src="/providers/male-solar-installer.jpg"
                alt="Provider preparing for local service work"
                width={900}
                height={1200}
                loading="lazy"
              />
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal as="section" className="section">
        <h2 className="section-title">Who Rodwork is for</h2>
        <p className="section-lead">
          Rodwork is designed for local service providers — including skilled
          tradespeople, mechanics, cleaners, electricians, solar installers,
          plumbers and other eligible professionals. As the platform expands,
          additional local business categories may be supported. Not every
          future category is available today.
        </p>
        <StoreBadges />
      </Reveal>
    </>
  )
}
