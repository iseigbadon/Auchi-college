import './globals.css'

export const metadata = {
  title: 'ACA Schools | Auchi College - Reborn for Excellence',
  description: 'From Ruins to Renaissance. The digital monument of a legendary comeback.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav>
          <div className="container">
            <h1 style={{ fontSize: '1.5rem' }}>ACA Schools</h1>
            <div style={{ display: 'flex', gap: '32px' }}>
              <a href="/">Home</a>
              <a href="/story">Story</a>
              <a href="/facilities">Facilities</a>
              <a href="/academics">Academics</a>
              <a href="/admissions">Admissions</a>
              <a href="/alumni">Alumni</a>
              <a href="/gallery">Gallery</a>
              <a href="/news">News</a>
            </div>
          </div>
        </nav>
        <main>{children}</main>
        <footer>
          <div className="container">
            <div className="grid cols-3">
              <div>
                <h3>ACA Schools</h3>
                <p>From Ruins to Renaissance. A legendary comeback story.</p>
              </div>
              <div>
                <h3>Quick Links</h3>
                <p><a href="/story">Our Story</a></p>
                <p><a href="/admissions">Apply Now</a></p>
                <p><a href="/alumni">Alumni</a></p>
              </div>
              <div>
                <h3>Contact</h3>
                <p>Auchi, Edo State, Nigeria</p>
                <p>📧 info@acaschools.ng</p>
              </div>
            </div>
            <div style={{ textAlign: 'center', borderTop: '1px solid #333', paddingTop: '20px', marginTop: '40px' }}>
              <p>© 2026 ACA Schools. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
