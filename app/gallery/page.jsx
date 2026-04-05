export default function GalleryPage() {
  const news = [
    {
      date: 'April 6, 2026',
      title: 'Official Commissioning: Auchi College Reborn',
      category: 'Major Event',
      desc: 'Governor Monday Okpebholo officially inaugurates the transformed Auchi College.',
    },
    {
      date: 'April 1, 2026',
      title: 'ICT Centre Opens for Student Training',
      category: 'Facilities',
      desc: 'State-of-the-art technology hub with 320 computers now operational.',
    },
    {
      date: 'March 25, 2026',
      title: 'Alumni Mobilization: From Vision to Reality',
      category: 'Alumni',
      desc: 'The Association of Great Achievers Class of 1991 shares their journey.',
    },
    {
      date: 'March 15, 2026',
      title: 'Science Labs Ready for Academic Excellence',
      category: 'Academics',
      desc: 'Physics, Chemistry, and Biology labs equipped with modern apparatus.',
    },
  ]

  return (
    <>
      <section>
        <div className="container">
          <h1 style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span className="gradient-text">Gallery & News</span>
          </h1>

          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            {news.map((item, i) => (
              <div key={i} className="card" style={{ marginBottom: '24px', cursor: 'pointer' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                  <span style={{ background: 'rgba(212, 175, 55, 0.2)', color: '#D4AF37', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                    {item.category}
                  </span>
                  <span style={{ color: '#888', fontSize: '0.9rem' }}>{item.date}</span>
                </div>
                <h2 style={{ marginBottom: '12px', fontSize: '1.5rem' }}>{item.title}</h2>
                <p style={{ color: '#ccc' }}>{item.desc}</p>
                <p style={{ color: '#D4AF37', fontWeight: 'bold', marginTop: '12px' }}>Read Full Story →</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ marginBottom: '24px' }}>Stay Updated</h2>
          <p style={{ marginBottom: '32px', fontSize: '1.1rem' }}>Subscribe for the latest news and announcements.</p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', maxWidth: '400px', margin: '0 auto', flexWrap: 'wrap' }}>
            <input type="email" placeholder="Your email" style={{ flex: 1, padding: '12px 16px', borderRadius: '8px', border: 'none', background: '#1a1a1a', color: '#fff', minWidth: '200px' }} />
            <button className="btn btn-primary">Subscribe</button>
          </div>
        </div>
      </section>
    </>
  )
}
