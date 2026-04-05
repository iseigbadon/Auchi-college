export default function StoryPage() {
  const timeline = [
    { year: '2024', title: 'The Fall', desc: 'Auchi College stood abandoned. Years of neglect transformed halls into ruins.' },
    { year: '2024-2025', title: 'The Intervention', desc: 'Association of Great Achievers (Class of 1991) mobilized. Alumni stepped up with vision.' },
    { year: '2025-2026', title: 'The Transformation', desc: 'Multi-billion Naira investment. Modern facilities. World-class infrastructure.' },
    { year: 'April 6, 2026', title: 'The Commissioning', desc: 'Governor Monday Okpebholo officially inaugurates the new Auchi College.' },
  ]

  return (
    <>
      <section>
        <div className="container">
          <h1 style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span className="gradient-text">From Ruins to Renaissance</span>
          </h1>

          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            {timeline.map((item, i) => (
              <div key={i} style={{ marginBottom: '48px', paddingBottom: '48px', borderBottom: '1px solid #333' }}>
                <div style={{ color: '#D4AF37', fontWeight: 'bold', marginBottom: '8px' }}>{item.year}</div>
                <h2 style={{ marginBottom: '12px' }}>{item.title}</h2>
                <p style={{ fontSize: '1.1rem', color: '#ccc' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '60px' }}>Leadership</h2>
          <div className="grid cols-2">
            <div className="card">
              <div style={{ fontSize: '4rem', marginBottom: '16px' }}>👨‍🏫</div>
              <h3>Peter Omoh Dunia</h3>
              <p style={{ color: '#D4AF37', fontWeight: 'bold', marginBottom: '12px' }}>Principal</p>
              <p>Leading the charge in transforming Auchi College into a world-class institution.</p>
            </div>
            <div className="card">
              <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🤝</div>
              <h3>Monday Okpebholo</h3>
              <p style={{ color: '#D4AF37', fontWeight: 'bold', marginBottom: '12px' }}>Governor, Edo State</p>
              <p>Supporting educational excellence and official commissioning partner, April 6, 2026.</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '60px' }}>The Impact</h2>
          <div className="grid cols-3">
            {[
              { icon: '🎓', title: 'Future-Ready Students', desc: 'ICT-driven education for global opportunities.' },
              { icon: '💼', title: 'Economic Growth', desc: 'Employment through vocational training programs.' },
              { icon: '🌍', title: 'National Pride', desc: 'A model public institution showcasing excellence.' },
            ].map((item, i) => (
              <div key={i} className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '16px' }}>{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
