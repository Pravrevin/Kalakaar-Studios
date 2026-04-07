import './Categories.css'

const categories = [
  { icon: '🎸', name: 'Live Bands', count: 85 },
  { icon: '🎵', name: 'Classical Music', count: 120 },
  { icon: '💃', name: 'Dance Performers', count: 95 },
  { icon: '🎤', name: 'Singers', count: 210 },
  { icon: '🥁', name: 'Percussionists', count: 60 },
  { icon: '🎭', name: 'Theater & Drama', count: 45 },
  { icon: '🎻', name: 'String Ensembles', count: 38 },
  { icon: '🪗', name: 'Folk Artists', count: 72 },
  { icon: '🎹', name: 'Keyboard Artists', count: 55 },
  { icon: '🕺', name: 'Celebrity Artists', count: 30 },
  { icon: '🌙', name: 'Sufi & Qawwali', count: 48 },
  { icon: '🎺', name: 'Jazz & Blues', count: 25 },
]

export default function Categories() {
  return (
    <section id="categories" className="categories">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Browse By</div>
          <h2 className="section-title">
            Artist <span className="gold-text">Categories</span>
          </h2>
          <p className="section-subtitle">
            Whatever the occasion, we have the perfect artist. Explore our curated categories spanning every genre and performance style.
          </p>
        </div>

        <div className="categories-grid">
          {categories.map((cat, i) => (
            <a key={i} href="#" className="category-card">
              <div className="cat-icon">{cat.icon}</div>
              <div className="cat-info">
                <h3 className="cat-name">{cat.name}</h3>
                <span className="cat-count">{cat.count} Artists</span>
              </div>
              <div className="cat-arrow">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
              <div className="cat-glow" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
