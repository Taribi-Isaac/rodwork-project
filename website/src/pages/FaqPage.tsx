const FAQS = [
  {
    q: 'Is Rodwork free to search?',
    a: 'Yes. Customers can discover providers and browse profiles without paying to search.',
  },
  {
    q: 'Do I chat with providers in the app?',
    a: 'No. Rodwork is call-first. When a provider is eligible, you place a phone call through the normal dialler.',
  },
  {
    q: 'Does voice search understand Pidgin?',
    a: 'Voice search is designed for English and Nigerian Pidgin intents. Accuracy continues to improve with real-device testing.',
  },
  {
    q: 'How do providers appear in results?',
    a: 'Providers must complete onboarding and meet eligibility rules such as coverage, availability, and account status before they can be discoverable.',
  },
  {
    q: 'How do I report a problem?',
    a: 'Signed-in customers can report a provider from the app. Our moderation team reviews pending reports in the admin panel.',
  },
]

export default function FaqPage() {
  return (
    <div className="section page-hero">
      <h1>FAQ</h1>
      <p className="lead">Short answers to common questions about Rodwork.</p>
      <div className="faq">
        {FAQS.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  )
}
