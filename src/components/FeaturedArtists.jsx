import { useState } from 'react'
import './FeaturedArtists.css'

const artists = [
  {
    id: 1,
    name: 'Ravi Shankar Legacy',
    genre: 'Sitar / Classical',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
    rating: 4.9,
    events: 320,
    tag: 'Featured',
  },
  {
    id: 2,
    name: 'Shreya Ghoshal',
    genre: 'Bollywood Playback',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&q=80',
    rating: 5.0,
    events: 850,
    tag: 'Top Artist',
  },
  {
    id: 3,
    name: 'A.R. Rahman Tribute',
    genre: 'Fusion / Live Orchestra',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80',
    rating: 4.8,
    events: 540,
    tag: 'Popular',
  },
  {
    id: 4,
    name: 'Kathak Ensemble',
    genre: 'Classical Dance',
    image: 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=600&q=80',
    rating: 4.9,
    events: 210,
    tag: 'New',
  },
  {
    id: 5,
    name: 'Sufi Night Band',
    genre: 'Sufi / Qawwali',
    image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&q=80',
    rating: 4.7,
    events: 390,
    tag: 'Featured',
  },
  {
    id: 6,
    name: 'Fusion Percussion',
    genre: 'Tabla / Percussion',
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600&q=80',
    rating: 4.8,
    events: 175,
    tag: 'Rising Star',
  },
]

const filters = ['All', 'Classical', 'Bollywood', 'Dance', 'Sufi', 'Fusion']

export default function FeaturedArtists() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [hoveredId, setHoveredId] = useState(null)

  return (
    <section id="artists" className="featured-artists">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Our Roster</div>
          <h2 className="section-title">
            Featured <span className="gold-text">Artists</span>
          </h2>
          <p className="section-subtitle">
            Handpicked performers who redefine excellence — each vetted for quality, professionalism, and the ability to create unforgettable moments.
          </p>
        </div>

        {/* Filters */}
        <div className="filter-bar">
          {filters.map(f => (
            <button
              key={f}
              className={`filter-btn ${activeFilter === f ? 'active' : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="artists-grid">
          {artists.map(artist => (
            <div
              key={artist.id}
              className={`artist-card ${hoveredId === artist.id ? 'hovered' : ''}`}
              onMouseEnter={() => setHoveredId(artist.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="card-image-wrap">
                <img src={artist.image} alt={artist.name} className="card-image" />
                <div className="card-overlay" />

                <span className="card-tag">{artist.tag}</span>

                <div className="card-hover-content">
                  <button className="card-book-btn">
                    Book Artist
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </button>
                  <button className="card-info-btn">View Profile</button>
                </div>

                <div className="card-plus">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 5v14M5 12h14"/>
                  </svg>
                </div>
              </div>

              <div className="card-body">
                <div className="card-meta">
                  <span className="card-genre">{artist.genre}</span>
                  <div className="card-rating">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--gold)" stroke="none">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                    {artist.rating}
                  </div>
                </div>
                <h3 className="card-name">{artist.name}</h3>
                <div className="card-footer">
                  <span className="card-events">{artist.events}+ Events</span>
                  <span className="card-arrow">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="view-all-wrap">
          <a href="#" className="btn-outline">
            View All 500+ Artists
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
