import { useState } from 'react'
import './BookingCTA.css'

export default function BookingCTA() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', event: '', date: '', message: ''
  })

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    alert('Thank you! We\'ll contact you within 24 hours.')
  }

  return (
    <section id="contact" className="booking-cta">
      <div className="cta-bg">
        <img
          src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1920&q=70"
          alt=""
          className="cta-bg-img"
        />
        <div className="cta-bg-overlay" />
      </div>

      <div className="container cta-inner">
        <div className="cta-text">
          <div className="section-label">Get Started</div>
          <h2 className="section-title">
            Book Your<br /><span className="gold-text">Dream Artist</span>
          </h2>
          <p className="cta-desc">
            Tell us about your event and we'll match you with the perfect artists. Our team responds within 24 hours with a curated shortlist and transparent pricing.
          </p>
          <div className="cta-features">
            {['No booking fees', 'Verified artists only', '24hr response guarantee', 'Transparent pricing'].map(f => (
              <div key={f} className="cta-feature">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2.5">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
                {f}
              </div>
            ))}
          </div>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Your Name *</label>
              <input
                id="name" name="name" type="text" required
                placeholder="Rahul Sharma"
                value={form.name} onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                id="email" name="email" type="email" required
                placeholder="rahul@example.com"
                value={form.email} onChange={handleChange}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone" name="phone" type="tel"
                placeholder="+91 98765 43210"
                value={form.phone} onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="event">Event Type *</label>
              <select id="event" name="event" required value={form.event} onChange={handleChange}>
                <option value="">Select event type</option>
                <option>Wedding</option>
                <option>Corporate Event</option>
                <option>Festival</option>
                <option>Private Party</option>
                <option>Concert</option>
                <option>Other</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="date">Event Date</label>
            <input
              id="date" name="date" type="date"
              value={form.date} onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="message">Tell us more about your event</label>
            <textarea
              id="message" name="message" rows="4"
              placeholder="Venue, expected audience size, preferred artists or genres..."
              value={form.message} onChange={handleChange}
            />
          </div>
          <button type="submit" className="btn-primary form-submit">
            Send Booking Request
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </form>
      </div>
    </section>
  )
}
