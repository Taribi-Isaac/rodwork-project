import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import StoreBadges from '../components/StoreBadges'

const CATEGORIES = [
  {
    name: 'Electricians',
    copy: 'Faults, wiring and installations near you.',
    image: '/providers/female-artisan-on-vest.jpg',
  },
  {
    name: 'Plumbers',
    copy: 'Leaks, pipes and water system repairs.',
    image: '/providers/female-artisan-on-coverall.jpg',
  },
  {
    name: 'Mechanics',
    copy: 'Vehicle diagnosis and practical repairs.',
    image: '/providers/male-mechanic.jpg',
  },
  {
    name: 'Cleaners',
    copy: 'Home and workspace cleaning help.',
    image: '/providers/female-cleaner.jpg',
  },
  {
    name: 'Solar installers',
    copy: 'Solar setup and related support.',
    image: '/providers/male-solar-installer.jpg',
  },
  {
    name: 'General trades',
    copy: 'Skilled local providers ready to talk.',
    image: '/providers/male-artisan-on-coverall.jpg',
  },
]

export default function HomePage() {
  return (
    <>
      <Seo path="/" />

      <section className="hero" aria-label="Rodwork hero">
        <div className="hero-inner">
          <p className="eyebrow">Local service discovery for Nigeria</p>
          <h1>
            Find the right provider near you.{' '}
            <span className="accent">Call them directly.</span>
          </h1>
          <p>
            Rodwork helps you discover trusted local service providers — then
            connect by phone. Search by voice or text. Talk person to person.
          </p>
          <div className="hero-actions">
            <StoreBadges />
            <div className="cta-row">
              <Link className="btn btn-ghost" to="/providers">
                Become a Provider
              </Link>
              <Link className="btn btn-ghost" to="/how-it-works">
                How it works
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Reveal as="section" className="section">
        <p className="eyebrow">Why Rodwork</p>
        <h2 className="section-title">Local help should be easier to find</h2>
        <p className="section-lead">
          When something breaks or a job needs doing, you should be able to find
          a relevant provider nearby and speak with them quickly — without
          unnecessary layers between you.
        </p>
        <div className="panel-grid three">
          <article className="panel">
            <h3>Discover nearby</h3>
            <p>
              Search by voice or text and see providers who can serve your area.
            </p>
          </article>
          <article className="panel">
            <h3>Call directly</h3>
            <p>
              Tap to call on your phone. Agree the details in a real
              conversation.
            </p>
          </article>
          <article className="panel">
            <h3>Built for Nigeria</h3>
            <p>
              Designed for everyday Android use, local speech patterns, and
              practical service discovery.
            </p>
          </article>
        </div>
      </Reveal>

      <div className="section-light">
        <Reveal as="section" className="section">
          <p className="eyebrow">How it works</p>
          <h2 className="section-title">From search to conversation</h2>
          <p className="section-lead">
            A clear path for customers — and a clear path for providers who want
            to be found.
          </p>
          <div className="panel-grid three">
            <article className="panel">
              <span className="step-num">1</span>
              <h3>Find</h3>
              <p>
                Choose your area, search by voice or text, and review nearby
                providers.
              </p>
            </article>
            <article className="panel">
              <span className="step-num">2</span>
              <h3>Connect</h3>
              <p>
                Sign in with a quick phone OTP when you are ready to call, then
                place the call yourself.
              </p>
            </article>
            <article className="panel">
              <span className="step-num">3</span>
              <h3>Arrange the work</h3>
              <p>
                Discuss scope, timing and payment directly with the provider.
              </p>
            </article>
          </div>
          <div className="cta-row" style={{ marginTop: '1.5rem' }}>
            <Link className="btn btn-navy" to="/how-it-works">
              See the full journey
            </Link>
          </div>
        </Reveal>
      </div>

      <Reveal as="section" className="section">
        <div className="split">
          <div>
            <p className="eyebrow">For customers</p>
            <h2 className="section-title">Find who you need. Fast.</h2>
            <div className="panel">
              <ul>
                <li>Browse and search without creating an account first</li>
                <li>Use voice or text to describe what you need</li>
                <li>See availability and coverage that matches your area</li>
                <li>Call eligible providers directly from the app</li>
                <li>Leave reviews and report problems when needed</li>
              </ul>
            </div>
          </div>
          <div className="phone-frame">
            <img
              src="/screens/discover-screen.png"
              alt="Rodwork discover screen on a mobile phone"
              width={280}
              height={560}
              loading="lazy"
            />
          </div>
        </div>
      </Reveal>

      <div className="section-light">
        <Reveal as="section" className="section">
          <div className="split">
            <div className="photo-panel">
              <img
                src="/providers/female-cleaner.jpg"
                alt="A local service provider ready for work"
                width={900}
                height={1100}
                loading="lazy"
              />
            </div>
            <div>
              <p className="eyebrow">For providers</p>
              <h2 className="section-title">Be discoverable where customers are looking</h2>
              <div className="panel">
                <ul>
                  <li>Create a clear profile for your services and coverage</li>
                  <li>Go live when you can take work</li>
                  <li>Receive calls from nearby customers</li>
                  <li>Respond to reviews and manage your presence</li>
                </ul>
              </div>
              <div className="cta-row" style={{ marginTop: '1.25rem' }}>
                <Link className="btn btn-navy" to="/providers">
                  Explore provider benefits
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal as="section" className="section">
        <p className="eyebrow">Categories</p>
        <h2 className="section-title">Providers across everyday services</h2>
        <p className="section-lead">
          Rodwork is built for local service discovery — from skilled trades to
          other eligible providers as the platform expands.
        </p>
        <div className="category-grid">
          {CATEGORIES.map((item) => (
            <article
              key={item.name}
              className="category-card"
              style={{ backgroundImage: `url(${item.image})` }}
            >
              <div>
                <h3>{item.name}</h3>
                <p>{item.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="band">
        <div className="section">
          <p className="eyebrow">Product experience</p>
          <h2 className="section-title">Built around real conversations</h2>
          <p className="section-lead">
            Rodwork focuses on discovery and direct calling. Once you connect,
            you and the provider handle the details together.
          </p>
          <div className="panel-grid two">
            <article className="panel">
              <h3>Voice-first search</h3>
              <p>
                Speak in English or Pidgin, review the transcript, and refine
                your request before you choose who to call.
              </p>
            </article>
            <article className="panel">
              <h3>Truthful availability</h3>
              <p>
                Results reflect coverage, availability and account status — so
                you can focus on providers who can actually help.
              </p>
            </article>
          </div>
        </div>
      </Reveal>

      <div className="section-light">
        <Reveal as="section" className="section">
          <p className="eyebrow">FAQ</p>
          <h2 className="section-title">Quick answers</h2>
          <div className="faq">
            <details>
              <summary>Is Rodwork free to search?</summary>
              <p>
                Yes. Customers can browse and search without paying to discover
                providers.
              </p>
            </details>
            <details>
              <summary>Do I need an account to browse?</summary>
              <p>
                No. Guests can search and view public provider details. A quick
                phone OTP sign-in is required before placing a call.
              </p>
            </details>
            <details>
              <summary>How do payments work?</summary>
              <p>
                Payment and booking arrangements happen directly between you and
                the provider after you connect by phone.
              </p>
            </details>
          </div>
          <div className="cta-row" style={{ marginTop: '1.25rem' }}>
            <Link className="btn btn-navy" to="/faq">
              View all FAQs
            </Link>
          </div>
        </Reveal>
      </div>

      <section className="download-band" id="download">
        <div className="section">
          <p className="eyebrow">Get the app</p>
          <h2 className="section-title">Start discovering providers on your phone</h2>
          <p className="section-lead">
            Download Rodwork and find local providers when you need them.
          </p>
          <StoreBadges />
        </div>
      </section>
    </>
  )
}
