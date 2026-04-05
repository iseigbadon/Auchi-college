export default function AcademicsPage() {
  const programs = [
    {
      level: 'Junior Secondary',
      subjects: ['Mathematics', 'English', 'Science', 'Social Studies', 'ICT', 'Vocational Skills'],
      features: ['Foundational STEM', 'Digital Literacy', 'Character Development'],
    },
    {
      level: 'Senior Secondary',
      subjects: ['Physics', 'Chemistry', 'Biology', 'Mathematics', 'English', 'Economics'],
      features: ['Advanced STEM', 'University Preparation', 'Leadership Training'],
    },
  ]

  return (
    <>
      <section>
        <div className="container">
          <h1 style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span className="gradient-text">Academic Excellence</span>
          </h1>

          <div className="grid cols-2">
            {programs.map((prog, i) => (
              <div key={i} className="card">
                <h2 style={{ color: '#D4AF37', marginBottom: '24px' }}>{prog.level}</h2>
                
                <h3 style={{ fontSize: '0.9rem', color: '#aaa', marginBottom: '8px' }}>Core Subjects:</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px', marginBottom: '24px' }}>
                  {prog.subjects.map((subject, j) => (
                    <div key={j} style={{ background: '#0f0f0f', padding: '8px 12px', borderRadius: '6px', fontSize: '0.9rem' }}>
                      {subject}
                    </div>
                  ))}
                </div>

                <h3 style={{ fontSize: '0.9rem', color: '#aaa', marginBottom: '8px' }}>Highlights:</h3>
                <ul>
                  {prog.features.map((feature, j) => (
                    <li key={j} style={{ marginBottom: '8px' }}>• {feature}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '60px' }}>Our Approach</h2>
          <div className="grid cols-3">
            {[
              { emoji: '🖥️', title: 'Digital-First', desc: 'Every learner has access to technology.' },
              { emoji: '🔬', title: 'Hands-On Learning', desc: 'Labs and practical experiments.' },
              { emoji: '🌐', title: 'Global Standard', desc: 'International curriculum alignment.' },
            ].map((item, i) => (
              <div key={i} className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '12px' }}>{item.emoji}</div>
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
