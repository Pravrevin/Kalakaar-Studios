import { useState } from 'react'
import './Testimonials.css'

const testimonials = [
  {
    name: 'Priya Mehta',
    role: 'Wedding Planner, Mumbai',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&q=80',
    quote: 'Kalankar transformed our client\'s wedding into an unforgettable night. The Kathak ensemble they arranged was simply breathtaking — professional, punctual, and incredibly talented.',
    stars: 5,
    event: 'Wedding Reception',
  },
  {
    name: 'Rajesh Sharma',
    role: 'Head of Events, TCS',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
    quote: 'We\'ve used Kalankar for three consecutive annual day events. The quality is consistently outstanding. Their roster is unmatched in the industry.',
    stars: 5,
    event: 'Corporate Annual Day',
  },
  {
    name: 'Anjali Desai',
    role: 'Festival Director, Pune Cultural Fest',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
    quote: 'From classical to fusion, Kalankar curated the entire artist lineup for our 3-day festival. Flawless execution and a transparent booking process from start to finish.',
    stars: 5,
    event: 'Cultural Festival',
  },
  {
    name: 'Vikram Nair',
    role: 'CEO, Nair Hospitality Group',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
    quote: 'The Sufi Night we hosted at our resort thanks to Kalankar is still talked about by our guests months later. Truly world-class experience.',
    stars: 5,
    event: 'Resort Entertainment',
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)

  const prev = () => setActive(a => (a - 1 + testimonials.length) % testimonials.length)
  const next = () => setActive(a => (a + 1) % testimonials.length)
  const t = testimonials[active]

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Client Stories</div>
          <h2 className="section-title">
            What Our <span className="gold-text">Clients Say</span>
          </h2>
        </div>

        <div className="testimonials-layout">
          {/* Quote panel */}
          <div className="quote-panel">
            <div className="quote-mark">"</div>
            <p className="quote-text">{t.quote}</p>

            <div className="quote-author">
              <img src={t.avatar} alt={t.name} className="author-avatar" />
              <div className="author-info">
                <div className="author-name">{t.name}</div>
                <div className="author-role">{t.role}</div>
                <div className="author-event">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                    <line x1="16" y1="2" x2="16" y2="6"/>
                    <line x1="8" y1="2" x2="8" y2="6"/>
                    <line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                  {t.event}
                </div>
              </div>
              <div className="stars">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="var(--gold)" stroke="none">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>
            </div>

            <div className="quote-controls">
              <button className="ctrl-btn" onClick={prev} aria-label="Previous">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19 12H5M12 19l-7-7 7-7"/>
                </svg>
              </button>
              <span className="ctrl-counter">{active + 1} / {testimonials.length}</span>
              <button className="ctrl-btn" onClick={next} aria-label="Next">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Thumbnail stack */}
          <div className="thumb-stack">
            {testimonials.map((item, i) => (
              <button
                key={i}
                className={`thumb-item ${i === active ? 'active' : ''}`}
                onClick={() => setActive(i)}
              >
                <img src={item.avatar} alt={item.name} />
                <div className="thumb-info">
                  <span className="thumb-name">{item.name}</span>
                  <span className="thumb-event">{item.event}</span>
                </div>
                <div className="thumb-check">
                  {i === active && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="M20 6L9 17l-5-5"/>
                    </svg>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
