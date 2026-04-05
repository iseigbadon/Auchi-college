export default function HomePage() {
  const stats = [
    { label: 'Computers (ICT)', value: 320, icon: '💻' },
    { label: 'Event Centre Capacity', value: 1000, icon: '🏢' },
    { label: 'Solar Street Lights', value: 40, icon: '⚡' },
    { label: 'CCTV Cameras', value: 6, icon: '📹' },
  ]

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>
            Auchi College
            <br />
            <span className="gradient-text">Reborn for Excellence</span>
          </h1>
          <p>A legacy restored by the power of its people.</p>
          <p style={{ fontSize: '0.9rem', color: '#888' }}>From Ruins to Renaissance</p>
          <div style={{ marginTop: '40px', display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/story" className="btn btn-primary">Explore Our Story</a>
            <a href="/admissions" className="btn btn-secondary">Apply Now</a>
            <a href="/alumni" className="btn btn-secondary">Join Alumni</a>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="alt">
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '60px' }}>The Transformation by Numbers</h2>
          <div className="grid cols-4">
            {stats.map((stat, i) => (
              <div key={i} className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '16px' }}>{stat.icon}</div>
                <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#D4AF37', marginBottom: '8px' }}>
                  {stat.value.toLocaleString()}
                </div>
                <p style={{ color: '#aaa' }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUICK ACCESS */}
      <section>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '60px' }}>Explore Everything</h2>
          <div className="grid cols-4">
            {[
              { title: 'Academics', href: '/academics', emoji: '📚' },
              { title: 'Admissions', href: '/admissions', emoji: '📝' },
              { title: 'Alumni', href: '/alumni', emoji: '👥' },
              { title: 'Facilities', href: '/facilities', emoji: '🏢' },
            ].map((item, i) => (
              <a key={i} href={item.href} className="card" style={{ textAlign: 'center', cursor: 'pointer' }}>
                <div style={{ fontSize: '3rem', marginBottom: '16px' }}>{item.emoji}</div>
                <h3>{item.title}</h3>
                <p style={{ color: '#888', marginTop: '8px' }}>Explore →</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="alt">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>Be Part of Our Legacy</h2>
          <p style={{ marginBottom: '40px', fontSize: '1.1rem' }}>Join the ACA family and become part of our transformation.</p>
          <a href="/admissions" className="btn btn-primary">Start Your Application Today</a>
        </div>
      </section>
    </>
  )
}
