import './ClientLogos.css'

const clients = [
  'Taj Hotels', 'HDFC Bank', 'Infosys', 'Reliance', 'ITC Hotels',
  'Marriott', 'Tata Group', 'Wipro', 'Oberoi Hotels', 'Mahindra',
]

export default function ClientLogos() {
  return (
    <section className="client-logos">
      <div className="container">
        <p className="logos-label">Trusted by India's Most Prestigious Brands</p>
        <div className="logos-track-wrap">
          <div className="logos-track">
            {[...clients, ...clients].map((client, i) => (
              <div key={i} className="logo-item">
                <span>{client}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
