export default function FacilitiesPage() {
  const facilities = [
    { emoji: '💻', title: 'ICT / CBT Centre', specs: ['320 Computers', 'Digital Library', 'High-speed Internet', 'Video conferencing'] },
    { emoji: '🧪', title: 'Science Laboratories', specs: ['Physics Lab', 'Chemistry Lab', 'Biology Lab', 'Modern Equipment'] },
    { emoji: '⚽', title: 'Sports Complex', specs: ['Synthetic Football Field', 'Basketball Court', 'Track & Field', 'Training Facilities'] },
    { emoji: '🏢', title: 'Event Centre', specs: ['1000-Capacity Hall', 'Professional Acoustics', 'Modern Stage', 'Multi-function'] },
    { emoji: '⚡', title: 'Sustainability', specs: ['20KVA Solar Power', '10,000L Borehole', 'Street Lighting', '24/7 Power'] },
    { emoji: '🔐', title: 'Security', specs: ['6 CCTV Cameras', 'Perimeter Fencing', 'Gatehouse', '24/7 Monitoring'] },
  ]

  return (
    <section>
      <div className="container">
        <h1 style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span className="gradient-text">World-Class Facilities</span>
        </h1>

        <div className="grid cols-3">
          {facilities.map((fac, i) => (
            <div key={i} className="card">
              <div style={{ fontSize: '3rem', marginBottom: '16px' }}>{fac.emoji}</div>
              <h3>{fac.title}</h3>
              <ul style={{ marginTop: '16px', color: '#aaa' }}>
                {fac.specs.map((spec, j) => (
                  <li key={j} style={{ marginBottom: '8px' }}>✓ {spec}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
