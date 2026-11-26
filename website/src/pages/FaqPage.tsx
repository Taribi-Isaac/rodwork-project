const FAQS = [
  {
    q: 'What is Rodwork?',
    a: 'Rodwork is a Nigerian app that helps you find skilled artisans near you and call them directly — by voice or text search.',
  },
  {
    q: 'How do I find an artisan?',
    a: 'Open Rodwork, search by voice or text for the service you need, review nearby options, then tap to call the artisan you choose.',
  },
  {
    q: 'How much does it cost?',
    a: 'Customers can search and discover for free. Artisans can join and become discoverable for free.',
  },
  {
    q: 'How do I become a provider?',
    a: 'Download Rodwork when it launches, register your services and coverage, then go live to start receiving calls from nearby customers.',
  },
  {
    q: 'Does voice search understand Pidgin?',
    a: 'Yes. Rodwork is built for English and Nigerian Pidgin, so you can ask for help the way you naturally speak.',
  },
  {
    q: 'How do payments work?',
    a: 'Payment and booking happen directly between you and the artisan after you connect by phone.',
  },
]

export default function FaqPage() {
  return (
    <div className="section page-hero">
      <h1>FAQ</h1>
      <p className="lead">Clear answers about finding artisans and joining Rodwork.</p>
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
