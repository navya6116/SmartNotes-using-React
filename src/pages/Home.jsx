import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Smart Notes</h1>
          <p>Your intelligent note-taking companion. Organize your thoughts, ideas, and important information effortlessly.</p>
          <div className="hero-buttons">
            <Link to="/create" className="btn btn-primary">
              Start Creating Notes
            </Link>
            <Link to="/about" className="btn btn-secondary">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Why Choose Smart Notes?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3>Fast & Simple</h3>
              <p>Create and access your notes quickly with our intuitive interface.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h3>Beautiful Design</h3>
              <p>Enjoy a clean, modern interface that makes note-taking a pleasure.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Responsive</h3>
              <p>Access your notes from any device, anywhere, anytime.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure</h3>
              <p>Your notes are stored securely and privately.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home