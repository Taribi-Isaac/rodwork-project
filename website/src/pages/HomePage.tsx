import { Link } from 'react-router-dom'
import ComingSoonCta from '../components/ComingSoonCta'

const SERVICES = [
  {
    name: 'Electrician',
    icon: '⚡',
    description: 'Wiring, faults, installations, and power fixes.',
  },
  {
    name: 'Plumber',
    icon: '🔧',
    description: 'Leaks, pipes, water heaters, and bathroom work.',
  },
  {
    name: 'Mechanic',
    icon: '🚗',
    description: 'Vehicle diagnosis, repairs, and roadside help.',
  },
  {
    name: 'Cleaner',
    icon: '✨',
    description: 'Home and office cleaning when you need it.',
  },
  {
    name: 'AC Technician',
    icon: '❄️',
    description: 'AC install, gas refill, and cooling repairs.',
  },
  {
    name: 'Carpenter',
    icon: '🪵',
    description: 'Furniture, fittings, doors, and woodwork.',
  },
]

export default function HomePage() {
  return (
    <>
      <section className="home-hero" aria-label="Rodwork hero">
        <div className="home-hero-copy">
          <h1>Find a skilled artisan near you. Call them directly.</h1>
          <p>
            Rodwork helps you discover trusted electricians, plumbers, mechanics
            and more — right where you are.
          </p>
          <ComingSoonCta label="Get the App" />
          <div className="cta-row" style={{ marginTop: '0.75rem' }}>
            <Link className="btn btn-secondary" to="/artisans">
              Become a Provider
            </Link>
          </div>
        </div>
        <div className="home-hero-media">
          <img
            src="/artisans/female-artisan-on-vest.jpg"
            alt="A skilled artisan ready for work"
            width={810}
            height={1080}
          />
        </div>
      </section>

      <section className="section">
        <h2>Built for customers and artisans</h2>
        <p className="lead">
          One app. Two clear experiences. Fast discovery for customers, more
          calls for skilled people who do the work.
        </p>
        <div className="value-grid">
          <article className="card">
            <h3>For Customers: Find who you need. Fast.</h3>
            <ul>
              <li>Search by voice or text</li>
              <li>See available artisans nearby</li>
              <li>Call directly — talk person to person</li>
              <li>Free to use</li>
            </ul>
          </article>
          <article className="card">
            <h3>For Artisans: Get more calls. Grow your business.</h3>
            <ul>
              <li>Get discovered by nearby customers</li>
              <li>Go live with one tap</li>
              <li>Respond to reviews</li>
              <li>Free to join</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="section">
        <h2>How it works</h2>
        <p className="lead">
          From search to conversation in three clear steps.
        </p>
        <div className="steps-grid">
          <article className="card">
            <span className="step-num">1</span>
            <h3>Find</h3>
            <p>
              Search by voice or text. We show you artisans available near you
              right now.
            </p>
          </article>
          <article className="card">
            <span className="step-num">2</span>
            <h3>Connect</h3>
            <p>
              Tap to call. Talk directly to the artisan — clear, fast, and
              personal.
            </p>
          </article>
          <article className="card">
            <span className="step-num">3</span>
            <h3>Get the job done</h3>
            <p>
              Agree on the details and price directly with the artisan. Payment
              and booking happen directly between you and the artisan.
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <h2>Popular services</h2>
        <p className="lead">
          Start with the trades people look for most in Nigerian cities.
        </p>
        <div className="services-grid">
          {SERVICES.map((service) => (
            <article className="card" key={service.name}>
              <div className="service-icon" aria-hidden="true">
                {service.icon}
              </div>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Why Rodwork</h2>
        <div className="trust-grid">
          <article className="card">
            <h3>Built for Nigeria</h3>
            <p>Works on affordable Android phones and everyday networks.</p>
          </article>
          <article className="card">
            <h3>Voice Search</h3>
            <p>Speak English or Pidgin. Find what you need in seconds.</p>
          </article>
          <article className="card">
            <h3>Direct Connection</h3>
            <p>
              Talk to the artisan yourself. Clear communication from the first
              call.
            </p>
          </article>
        </div>
      </section>

      <section className="final-cta">
        <div className="final-cta-inner">
          <h2>Ready to find your next artisan?</h2>
          <div
            className="cta-row"
            style={{ justifyContent: 'center', marginBottom: '1rem' }}
          >
            <Link className="btn btn-ghost-on-dark" to="/artisans">
              Become a Provider
            </Link>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <ComingSoonCta label="Get the App" dark />
          </div>
        </div>
      </section>
    </>
  )
}
