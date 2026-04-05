export default function AlumniPage() {
  return (
    <>
      <section>
        <div className="container">
          <h1 style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span className="gradient-text">Alumni Network</span>
          </h1>

          <h2 style={{ textAlign: 'center', marginBottom: '60px' }}>ACA Alumni Portal</h2>
          <div className="grid cols-3">
            {[
              { emoji: '👥', title: 'Directory', desc: 'Connect with thousands of alumni worldwide' },
              { emoji: '🤝', title: 'Networking', desc: 'Events, webinars, and professional meetups' },
              { emoji: '💼', title: 'Opportunities', desc: 'Job board and mentorship programs' },
            ].map((item, i) => (
              <div key={i} className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3.5rem', marginBottom: '16px' }}>{item.emoji}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="container">
          <h2style={{ textAlign: 'center', marginBottom: '60px' }}>Notable Alumni</h2>
          <div className="grid cols-2">
            <div className="card">
              <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>👨‍💼</div>
              <h3>Peter Omoh Dunia</h3>
              <p style={{ color: '#D4AF37', fontWeight: 'bold', marginBottom: '12px' }}>Principal, ACA Schools</p>
              <p>A distinguished alumnus who returned to lead the institution through its renaissance.</p>
            </div>
            <div className="card">
              <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>🌟</div>
              <h3>Your Success Story?</h3>
              <p style={{ color: '#D4AF37', fontWeight: 'bold', marginBottom: '12px' }}>Alumni Showcase</p>
              <p>Is your story worth sharing? Nominate yourself for our hall of fame.</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '60px' }}>Give Back to ACA</h2>
          <div className="grid cols-3">
            {[
              { emoji: '🎓', title: 'Sponsor a Student', desc: 'Support deserving students through scholarships' },
              { emoji: '🏗️', title: 'Fund Projects', desc: 'Contribute to infrastructure and innovation' },
              { emoji: '📚', title: 'Mentor', desc: 'Share your expertise with current students' },
            ].map((item, i) => (
              <div key={i} className="card" style={{ textAlign: 'center', cursor: 'pointer' }}>
                <div style={{ fontSize: '3rem', marginBottom: '12px' }}>{item.emoji}</div>
                <h3>{item.title}</h3>
                <p style={{ marginBottom: '12px' }}>{item.desc}</p>
                <p style={{ color: '#D4AF37', fontWeight: 'bold' }}>Learn More →</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ marginBottom: '24px' }}>Register as Alumni</h2>
          <p style={{ marginBottom: '32px', fontSize: '1.1rem' }}>Connect with your ACA family and access exclusive resources.</p>
          <button className="btn btn-primary">Join Alumni Portal</button>
        </div>
      </section>
    </>
  )
}
