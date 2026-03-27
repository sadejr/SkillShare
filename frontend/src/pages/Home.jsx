import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

function Home() {
  const { user } = useSelector((state) => state.auth)

  return (
    <div>
      <div className="hero">
        <h1>Exchange Skills,<br />Grow Together</h1>
        <p>
          Connect with people who have the skills you want to learn, and
          share your own expertise in return — no money needed.
        </p>
        <div className="hero-actions">
          <Link to="/listings" className="btn btn-primary">Browse Listings</Link>
          {!user && (
            <Link to="/register" className="btn btn-outline">Get Started Free</Link>
          )}
        </div>
      </div>

      <div className="features">
        <div className="feature-card">
          <div className="icon">🔍</div>
          <h3>Find Skills</h3>
          <p>Browse listings from people offering to teach what you want to learn.</p>
        </div>
        <div className="feature-card">
          <div className="icon">🤝</div>
          <h3>Make a Swap</h3>
          <p>Request a skill exchange and connect with like-minded learners.</p>
        </div>
        <div className="feature-card">
          <div className="icon">⭐</div>
          <h3>Build Reputation</h3>
          <p>Give and receive reviews to build trust in the community.</p>
        </div>
      </div>
    </div>
  )
}

export default Home
