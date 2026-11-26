const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.rodworkapp'

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-label="Rodwork hero">
        <div className="hero-inner">
          <h1 className="hero-brand">Rodwork</h1>
          <p className="hero-copy">
            Find trusted local artisans in Nigeria by voice or text — then call
            them directly.
          </p>
          <div className="cta-row">
            <a className="btn btn-primary" href={PLAY_STORE_URL}>
              Download the App
            </a>
            <a className="btn btn-ghost" href="#how-it-works">
              How it works
            </a>
          </div>
        </div>
      </section>

      <section className="section" id="how-it-works">
        <h2>Built for real work, nearby</h2>
        <p className="lead">
          Rodwork helps customers discover eligible providers around them and
          connect with a phone call — without chat clutter or opaque matching.
        </p>
        <div className="feature-list">
          <article className="feature-item">
            <h3>Voice-first search</h3>
            <p>
              Speak in English or Pidgin. Rodwork turns your request into a clear
              shortlist of nearby providers.
            </p>
          </article>
          <article className="feature-item">
            <h3>Direct calling</h3>
            <p>
              When a provider is eligible, you call them on the phone you already
              trust — no in-app messaging maze.
            </p>
          </article>
          <article className="feature-item">
            <h3>Local coverage</h3>
            <p>
              Results respect service categories, availability, and area coverage
              so you see people who can actually help.
            </p>
          </article>
        </div>
      </section>
    </>
  )
}
