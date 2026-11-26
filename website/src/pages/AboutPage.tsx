import Reveal from '../components/Reveal'
import Seo from '../components/Seo'

export default function AboutPage() {
  return (
    <>
      <Seo
        title="About"
        description="Learn what Rodwork is, why it exists, and how Raslordeck Limited is building local service discovery for Nigeria."
        path="/about"
      />

      <section className="about-hero">
        <div className="immersive-inner">
          <p className="eyebrow">About Rodwork</p>
          <h1>
            Making local providers easier to find —{' '}
            <span className="accent">and easier to reach.</span>
          </h1>
          <p>
            Rodwork is a product of Raslordeck Limited, built for people and
            providers across Nigeria.
          </p>
        </div>
      </section>

      <Reveal as="section" className="section">
        <div className="prose">
          <h2>What Rodwork is</h2>
          <p>
            Rodwork is a marketplace product that helps people discover relevant
            local service providers and contact them directly by phone. Customers
            can search by voice or text, inspect public profiles, and call when
            they are ready.
          </p>
          <h2>The problem we focus on</h2>
          <p>
            Finding trustworthy local help is often slow and uncertain. People
            rely on scattered recommendations, unclear availability, and
            incomplete information. Providers, meanwhile, can struggle to become
            visible to nearby customers who need them right now.
          </p>
          <h2>Our approach</h2>
          <p>
            Rodwork prioritises practical discovery and direct conversation.
            Guests can browse without friction. Calling requires a lightweight
            phone OTP sign-in. Providers complete a clear baseline profile —
            services, coverage, availability and verification steps — before
            becoming publicly discoverable.
          </p>
          <h2>Vision</h2>
          <p>
            We are building Rodwork to make local service discovery simpler and
            more trustworthy. Over time, the platform is designed to support a
            broader local commerce ecosystem of eligible providers — while
            remaining honest about what is available today.
          </p>
          <h2>Mission</h2>
          <p>
            Help customers find the right local providers quickly, and help
            providers become more accessible to the people around them —
            through truthful profiles, useful search and direct calling.
          </p>
        </div>
      </Reveal>
    </>
  )
}
