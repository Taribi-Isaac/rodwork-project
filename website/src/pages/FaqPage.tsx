import Seo from '../components/Seo'

const GROUPS = [
  {
    title: 'General',
    items: [
      {
        q: 'What is Rodwork?',
        a: 'Rodwork is a Nigerian app that helps people discover local service providers nearby and call them directly.',
      },
      {
        q: 'Who operates Rodwork?',
        a: 'Rodwork is a product of Raslordeck Limited, Nigeria.',
      },
      {
        q: 'Is Rodwork a booking marketplace?',
        a: 'Rodwork focuses on discovery and direct calling. Customers and providers agree job details and payment directly with each other.',
      },
    ],
  },
  {
    title: 'Customers',
    items: [
      {
        q: 'Can I search without an account?',
        a: 'Yes. Guests can browse and search public provider information. A phone OTP sign-in is required before placing a call.',
      },
      {
        q: 'How do I find a provider?',
        a: 'Open Rodwork, choose your area, search by voice or text, review nearby providers, then tap to call the provider you choose.',
      },
      {
        q: 'Does voice search support Pidgin?',
        a: 'Rodwork is designed for English and Nigerian Pidgin intents, with an editable transcript so you can correct recognition before searching.',
      },
      {
        q: 'How much does it cost for customers?',
        a: 'Customers can search and discover providers without paying a search fee.',
      },
    ],
  },
  {
    title: 'Providers',
    items: [
      {
        q: 'How do I become a provider?',
        a: 'Download Rodwork, register with phone OTP, complete your profile and required verification steps, then go live to become discoverable.',
      },
      {
        q: 'What do I need before I appear in search?',
        a: 'Providers complete a practical baseline: services, coverage, availability details, imagery, and a verified recovery email before public discoverability.',
      },
      {
        q: 'Can I control when I receive work?',
        a: 'Yes. Providers manage availability and can go live or pause according to when they can take calls.',
      },
    ],
  },
  {
    title: 'Location and privacy',
    items: [
      {
        q: 'Why does Rodwork ask for location?',
        a: 'Location helps show providers who can serve your area. You can also select an area manually when needed.',
      },
      {
        q: 'Do customers see a provider’s exact live GPS?',
        a: 'Rodwork uses location to support discovery and eligibility while protecting sensitive location exposure in the customer experience.',
      },
    ],
  },
  {
    title: 'Safety and support',
    items: [
      {
        q: 'Can I report a problem?',
        a: 'Signed-in customers can report providers from the app. Rodwork reviews reports through its moderation workflows.',
      },
      {
        q: 'How do I get support?',
        a: 'Use the Contact page for company support channels, or reach the contacts listed there for Raslordeck Limited.',
      },
    ],
  },
]

export default function FaqPage() {
  return (
    <>
      <Seo
        title="FAQ"
        description="Answers about Rodwork for customers and providers — discovery, calling, accounts, location and support."
        path="/faq"
      />
      <div className="section page-hero">
        <h1>Frequently asked questions</h1>
        <p>
          Clear answers based on how Rodwork works today for customers and
          providers.
        </p>
      </div>
      <div className="section" style={{ paddingTop: 0 }}>
        <div className="faq">
          {GROUPS.map((group) => (
            <div className="faq-group" key={group.title}>
              <h2>{group.title}</h2>
              {group.items.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
