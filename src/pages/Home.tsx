import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Take Control of Your Money, One Goal at a Time.
            </h1>
            <p className="hero-subtitle">
              Budget Buddy helps teens save, spend, and grow smarter with easy-to-use tools designed just for you.
            </p>
            <div className="hero-buttons">
              <Link to="/app" className="btn btn-primary">Try the Prototype</Link>
              <button className="btn btn-secondary">Learn More</button>
            </div>
          </div>
          <div className="hero-image">
            <div className="phone-mockup">
              <div className="phone-screen">
                <div className="app-preview">
                  <div className="app-header">
                    <span className="app-logo">💰</span>
                    <span>Budget Buddy</span>
                  </div>
                  <div className="app-card">
                    <div className="balance">
                      <span className="balance-label">Current Balance</span>
                      <span className="balance-amount">€1,247</span>
                    </div>
                  </div>
                  <div className="app-goals">
                    <div className="goal-item">
                      <span>🎯 New Phone</span>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: '70%' }}></div>
                      </div>
                    </div>
                    <div className="goal-item">
                      <span>✈️ Summer Trip</span>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: '45%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features-preview">
        <div className="features-container">
          <h2 className="section-title">Why Choose Budget Buddy?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Track Spending</h3>
              <p>See exactly where your money goes with visual charts and insights.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Set Goals</h3>
              <p>Create and track savings goals for the things you really want.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💡</div>
              <h3>Learn Smart Habits</h3>
              <p>Get daily tips and advice to build better money management skills.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
