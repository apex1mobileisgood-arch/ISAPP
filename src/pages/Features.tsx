import { Link } from 'react-router-dom';
import './Features.css';

const Features = () => {
  return (
    <div className="features-page">
      <section className="page-hero">
        <div className="page-hero-container">
          <h1>Powerful Features for Smart Money Management</h1>
          <p>Everything you need to take control of your finances in one simple app.</p>
        </div>
      </section>

      <section className="features-section">
        <div className="features-content">
          <div className="feature-block">
            <div className="feature-block-content">
              <div className="feature-badge">Track</div>
              <h2>Expense Tracker</h2>
              <p>
                Know exactly where your money goes. Budget Buddy automatically categorizes your spending so you can see patterns and make smarter decisions.
              </p>
              <ul className="feature-list">
                <li>Visual charts and graphs</li>
                <li>Automatic categorization</li>
                <li>Weekly and monthly summaries</li>
                <li>Spending alerts and notifications</li>
              </ul>
            </div>
            <div className="feature-block-visual">
              <div className="screenshot">
                <div className="screenshot-header">
                  <span>Expense Tracker</span>
                </div>
                <div className="screenshot-content">
                  <div className="expense-item">
                    <span className="expense-icon">🍕</span>
                    <div className="expense-info">
                      <span className="expense-name">Food & Dining</span>
                      <span className="expense-amount">€127</span>
                    </div>
                  </div>
                  <div className="expense-item">
                    <span className="expense-icon">🎮</span>
                    <div className="expense-info">
                      <span className="expense-name">Entertainment</span>
                      <span className="expense-amount">€85</span>
                    </div>
                  </div>
                  <div className="expense-item">
                    <span className="expense-icon">👕</span>
                    <div className="expense-info">
                      <span className="expense-name">Shopping</span>
                      <span className="expense-amount">€203</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="feature-block feature-block-reverse">
            <div className="feature-block-content">
              <div className="feature-badge">Save</div>
              <h2>Savings Goals</h2>
              <p>
                Set goals for the things you want and watch your progress grow. Budget Buddy helps you visualize your savings journey and stay motivated.
              </p>
              <ul className="feature-list">
                <li>Create unlimited savings goals</li>
                <li>Visual progress tracking</li>
                <li>Milestone celebrations</li>
                <li>Smart saving recommendations</li>
              </ul>
            </div>
            <div className="feature-block-visual">
              <div className="screenshot">
                <div className="screenshot-header">
                  <span>My Goals</span>
                </div>
                <div className="screenshot-content">
                  <div className="goal-card">
                    <div className="goal-title">
                      <span>📱 New Phone</span>
                      <span className="goal-percentage">70%</span>
                    </div>
                    <div className="goal-progress">
                      <div className="goal-progress-bar" style={{ width: '70%' }}></div>
                    </div>
                    <div className="goal-amounts">
                      <span>€700 / €1,000</span>
                    </div>
                  </div>
                  <div className="goal-card">
                    <div className="goal-title">
                      <span>✈️ Summer Trip</span>
                      <span className="goal-percentage">45%</span>
                    </div>
                    <div className="goal-progress">
                      <div className="goal-progress-bar" style={{ width: '45%' }}></div>
                    </div>
                    <div className="goal-amounts">
                      <span>€450 / €1,000</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="feature-block">
            <div className="feature-block-content">
              <div className="feature-badge">Learn</div>
              <h2>Smart Tips & Education</h2>
              <p>
                Build better money habits with daily tips, reminders, and educational content tailored for teens. Learn while you manage your money.
              </p>
              <ul className="feature-list">
                <li>Daily financial tips</li>
                <li>Budgeting best practices</li>
                <li>Saving strategies</li>
                <li>Interactive learning modules</li>
              </ul>
            </div>
            <div className="feature-block-visual">
              <div className="screenshot">
                <div className="screenshot-header">
                  <span>Today's Tip</span>
                </div>
                <div className="screenshot-content">
                  <div className="tip-card">
                    <div className="tip-icon">💡</div>
                    <h3>The 50/30/20 Rule</h3>
                    <p>Try spending 50% on needs, 30% on wants, and saving 20% for your goals.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="feature-block feature-block-reverse">
            <div className="feature-block-content">
              <div className="feature-badge">Earn</div>
              <h2>Gamification & Rewards</h2>
              <p>
                Stay motivated with badges, streaks, and achievements. Turn saving money into a fun challenge and celebrate your wins.
              </p>
              <ul className="feature-list">
                <li>Earn badges for milestones</li>
                <li>Track saving streaks</li>
                <li>Level up your money skills</li>
                <li>Share achievements with friends</li>
              </ul>
            </div>
            <div className="feature-block-visual">
              <div className="screenshot">
                <div className="screenshot-header">
                  <span>Achievements</span>
                </div>
                <div className="screenshot-content">
                  <div className="badges-grid">
                    <div className="badge">
                      <span className="badge-icon">🏆</span>
                      <span className="badge-name">First Goal</span>
                    </div>
                    <div className="badge">
                      <span className="badge-icon">🔥</span>
                      <span className="badge-name">7-Day Streak</span>
                    </div>
                    <div className="badge">
                      <span className="badge-icon">💎</span>
                      <span className="badge-name">Save $500</span>
                    </div>
                    <div className="badge badge-locked">
                      <span className="badge-icon">⭐</span>
                      <span className="badge-name">Save $1000</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-container">
          <h2>Ready to Start Your Financial Journey?</h2>
          <p>Join thousands of teens who are already taking control of their money.</p>
          <Link to="/app" className="btn btn-primary">Try Budget Buddy</Link>
        </div>
      </section>
    </div>
  );
};

export default Features;
