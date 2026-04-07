import './Footer.css'

const footerLinks = {
  'Artists': ['Singers', 'Bands', 'Classical Artists', 'Dance Performers', 'Comedians', 'Celebrity Artists'],
  'Events': ['Weddings', 'Corporate Events', 'Festivals', 'Private Parties', 'Concerts', 'Brand Events'],
  'Company': ['About Us', 'How It Works', 'Blog', 'Careers', 'Press', 'Contact'],
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container footer-top-inner">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-k">K</span>
              <span className="logo-text">ALANKAR</span>
            </div>
            <p className="footer-tagline">
              India's premier artist booking platform — connecting exceptional performers with extraordinary events since 2018.
            </p>
            <div className="footer-socials">
              {['Instagram', 'Facebook', 'YouTube', 'LinkedIn'].map(s => (
                <a key={s} href="#" className="social-link" aria-label={s}>
                  {s[0]}
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="footer-col">
              <h4 className="footer-col-title">{title}</h4>
              <ul>
                {links.map(link => (
                  <li key={link}><a href="#">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer-col footer-contact">
            <h4 className="footer-col-title">Contact</h4>
            <div className="contact-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.6 3.41 2 2 0 0 1 3.56 1.2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              +91 98765 43210
            </div>
            <div className="contact-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              bookings@kalankar.com
            </div>
            <div className="contact-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              Mumbai · Delhi · Bangalore · Pune
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {new Date().getFullYear()} Kalankar Artist Management. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
