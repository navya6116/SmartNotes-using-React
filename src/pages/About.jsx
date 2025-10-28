import './About.css'

function About() {
  return (
    <div className="about">
      <div className="container">
        <div className="about-header">
          <h1>About Smart Notes</h1>
          <p className="subtitle">Revolutionizing the way you capture and organize your thoughts</p>
        </div>

        <div className="about-content">
          <section className="about-section">
            <h2>Our Mission</h2>
            <p>
              At Smart Notes, we believe that great ideas should never be lost. Our mission is to provide 
              a simple, intuitive, and powerful platform for capturing, organizing, and accessing your 
              thoughts whenever inspiration strikes.
            </p>
          </section>

          <section className="about-section">
            <h2>What We Offer</h2>
            <div className="features-list">
              <div className="feature-item">
                <h3>📝 Simple Note Creation</h3>
                <p>Create beautiful notes with just a few clicks. No complicated formatting needed.</p>
              </div>
              <div className="feature-item">
                <h3>🎯 Quick Organization</h3>
                <p>Keep your notes organized and easily accessible with our smart categorization.</p>
              </div>
              <div className="feature-item">
                <h3>🚀 Instant Access</h3>
                <p>Access your notes from any device, anywhere in the world.</p>
              </div>
              <div className="feature-item">
                <h3>🔍 Smart Search</h3>
                <p>Find exactly what you're looking for with our powerful search functionality.</p>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>Our Story</h2>
            <p>
              Smart Notes was born from a simple observation: people struggle to keep track of their 
              brilliant ideas. Whether it's a sudden inspiration, meeting notes, or personal reminders, 
              we wanted to create a solution that's as smart as the ideas it helps preserve.
            </p>
            <p>
              Built with modern web technologies and a focus on user experience, Smart Notes continues 
              to evolve with feedback from our amazing community of users.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

export default About