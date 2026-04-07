import './HowItWorks.css'

const steps = [
  {
    number: '01',
    title: 'Browse & Discover',
    description: 'Explore our curated roster of 500+ verified artists across 25+ categories. Filter by genre, location, budget, and event type.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Request a Quote',
    description: 'Submit your event details — date, venue, audience size — and receive a customized quote from the artist\'s management within 24 hours.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
        <polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Confirm & Contract',
    description: 'Review the proposal, negotiate terms, and sign a transparent contract — all handled through our secure platform with zero hidden fees.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
        <polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Experience Excellence',
    description: 'Your artist arrives prepared and performs flawlessly. Our event coordinators ensure everything runs smoothly from setup to curtain call.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ),
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="how-it-works">
      {/* Background image strip */}
      <div className="hiw-bg-strip">
        <img
          src="https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=1920&q=60"
          alt=""
          className="hiw-bg-img"
        />
        <div className="hiw-bg-overlay" />
      </div>

      <div className="container hiw-inner">
        <div className="section-header hiw-header">
          <div className="section-label">Simple Process</div>
          <h2 className="section-title">
            How It <span className="gold-text">Works</span>
          </h2>
          <p className="section-subtitle">
            From discovery to performance — our streamlined booking process makes finding and hiring world-class artists effortless.
          </p>
        </div>

        <div className="steps-grid">
          {steps.map((step, i) => (
            <div key={i} className="step-card">
              <div className="step-number">{step.number}</div>
              <div className="step-icon">{step.icon}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.description}</p>
              {i < steps.length - 1 && (
                <div className="step-connector">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
