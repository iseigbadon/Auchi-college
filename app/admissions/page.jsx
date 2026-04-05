export default function AdmissionsPage() {
  return (
    <>
      <section>
        <div className="container">
          <h1 style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span className="gradient-text">Join ACA Schools</span>
          </h1>

          <h2 style={{ textAlign: 'center', marginBottom: '60px' }}>Application Process</h2>
          <div className="grid cols-4">
            {[
              { step: '1', title: 'Register', desc: 'Create account on portal' },
              { step: '2', title: 'Upload', desc: 'Submit academic records' },
              { step: '3', title: 'Assessment', desc: 'Complete exam' },
              { step: '4', title: 'Admission', desc: 'Receive letter' },
            ].map((item, i) => (
              <div key={i} className="card" style={{ textAlign: 'center' }}>
                <div style={{ width: '48px', height: '48px', background: '#D4AF37', color: '#0f0f0f', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.5rem', margin: '0 auto 16px' }}>
                  {item.step}
                </div>
                <h3>{item.title}</h3>
                <p style={{ color: '#aaa', fontSize: '0.9rem', marginTop: '8px' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="container">
          <div className="grid cols-2">
            <div>
              <h2 style={{ marginBottom: '24px' }}>Requirements</h2>
              <ul style={{ color: '#ccc' }}>
                <li style={{ marginBottom: '12px' }}>✓ Valid birth certificate / ID</li>
                <li style={{ marginBottom: '12px' }}>✓ Recent school report card</li>
                <li style={{ marginBottom: '12px' }}>✓ Parent/Guardian contact</li>
                <li style={{ marginBottom: '12px' }}>✓ Medical examination</li>
                <li style={{ marginBottom: '12px' }}>✓ Character reference (optional)</li>
              </ul>
            </div>
            <div>
              <h2 style={{ marginBottom: '24px' }}>Important Dates</h2>
              <div style={{ color: '#ccc' }}>
                <div style={{ marginBottom: '20px', paddingBottom: '20px', borderBottom: '1px solid #333' }}>
                  <div style={{ color: '#D4AF37', fontWeight: 'bold' }}>April 15, 2026</div>
                  <p>Application Deadline</p>
                </div>
                <div style={{ marginBottom: '20px', paddingBottom: '20px', borderBottom: '1px solid #333' }}>
                  <div style={{ color: '#D4AF37', fontWeight: 'bold' }}>April 20, 2026</div>
                  <p>Entrance Exam</p>
                </div>
                <div style={{ marginBottom: '20px', paddingBottom: '20px', borderBottom: '1px solid #333' }}>
                  <div style={{ color: '#D4AF37', fontWeight: 'bold' }}>May 5, 2026</div>
                  <p>Results Released</p>
                </div>
                <div>
                  <div style={{ color: '#D4AF37', fontWeight: 'bold' }}>May 20, 2026</div>
                  <p>Academic Year Begins</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ marginBottom: '24px' }}>Ready to Apply?</h2>
          <p style={{ marginBottom: '32px', fontSize: '1.1rem' }}>Start your journey to excellence. Support: admissions@acaschools.ng</p>
          <button className="btn btn-primary">Launch Application Portal</button>
        </div>
      </section>
    </>
  )
}
