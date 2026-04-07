import { useState, useEffect } from 'react'
import './Hero.css'

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      type: 'video',
      src: 'https://www.w3schools.com/html/mov_bbb.mp4',
      title: 'Book World-Class Artists',
      subtitle: 'Elevate Every Event',
      description: 'From classical maestros to contemporary performers — discover and book India\'s finest artists for your next extraordinary event.',
    },
    {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1920&q=80',
      title: 'Classical Music Masters',
      subtitle: 'Timeless Performances',
      description: 'Experience the depth of Indian classical music with renowned artists who have captivated audiences worldwide.',
    },
    {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1920&q=80',
      title: 'Spectacular Live Shows',
      subtitle: 'Unforgettable Moments',
      description: 'Transform your corporate events, weddings and festivals into legendary experiences with our curated artists.',
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="hero">
      {/* Slides */}
      {slides.map((slide, i) => (
        <div key={i} className={`hero-slide ${i === currentSlide ? 'active' : ''}`}>
          {slide.type === 'video' ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              className="hero-media"
            >
              <source src={slide.src} type="video/mp4" />
            </video>
          ) : (
            <img src={slide.src} alt={slide.title} className="hero-media" />
          )}
          <div className="hero-overlay" />
        </div>
      ))}

      {/* Decorative elements */}
      <div className="hero-deco deco-1" />
      <div className="hero-deco deco-2" />

      {/* Content */}
      <div className="hero-content container">
        <div className="hero-badge">
          <span className="badge-dot" />
          Premier Artist Management
        </div>

        <h1 className="hero-title">
          {slides[currentSlide].subtitle}<br />
          <span className="gold-text">{slides[currentSlide].title}</span>
        </h1>

        <p className="hero-desc">{slides[currentSlide].description}</p>

        <div className="hero-actions">
          <a href="#artists" className="btn-primary">
            Explore Artists
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
          <a href="#contact" className="btn-outline">Book Now</a>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">500<span className="gold-text">+</span></span>
            <span className="stat-label">Artists</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-number">10K<span className="gold-text">+</span></span>
            <span className="stat-label">Events Booked</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-number">25<span className="gold-text">+</span></span>
            <span className="stat-label">Categories</span>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="hero-indicators">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`indicator ${i === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll hint */}
      <div className="scroll-hint">
        <div className="scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  )
}
