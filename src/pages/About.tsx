import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <section className="page-hero">
        <div className="page-hero-container">
          <h1>About Budget Buddy</h1>
          <p>Empowering the next generation to build better financial habits.</p>
        </div>
      </section>

      <section className="about-content">
        <div className="about-container">
          <div className="about-section">
            <div className="about-icon">🎯</div>
            <h2>Our Mission</h2>
            <p>
              To help teenagers become financially confident and independent. We believe that learning to manage money shouldn't be complicated or intimidating. Budget Buddy makes financial literacy accessible, engaging, and relevant for teens navigating their first experiences with money.
            </p>
            <p>
              Every feature is designed with one goal in mind: to help young people develop the skills and habits they need to make smart financial decisions today and build a secure future tomorrow.
            </p>
          </div>

          <div className="about-section">
            <div className="about-icon">💡</div>
            <h2>The Inspiration</h2>
            <p>
              Budget buddy was born from a passion for business and finance, combined with the understanding of the challenges teens face when first learning to manage money. Many young people receive their first income from part-time jobs, allowances, or gifts, but lack the tools and financial knowledge to make the most of their money.
            </p>
            <p>
              Traditional banking apps are often way too complex for teenagers just getting into making their own financial decisions, while other basic budgeting apps lack the engagement and values that us teens require. Budget buddy helps bridge these gaps by combining powerful financial tracking technology with game like technology (Gamification), education, and a user experience designed SPECIFICALLY for teenagers.
            </p>
          </div>

          <div className="about-section creator-section">
            <div className="creator-card">
              <img src="/arya-profile.jpg" alt="Arya Rasiwasia" className="creator-avatar-img" />
              <div className="creator-info">
                <h2>Arya Rasiwasia</h2>
                <p className="creator-role">Designer & Developer</p>
                <p>
                  As a student passionate about business, finance, and technology, I created Budget Buddy to solve a problem which I have seen firsthand: Teens wanting to be financially responsible but lacking the tools to do so. This project combines all of my interests in a teenager-friendly design and creating technology that can help make a real difference in people's lives.
                </p>
                <p>
                  Through weeks of research and development, Budget Buddy has evolved into a great solution that doesn't just track money, it teaches smarter financial habits in an engaging and age-appropriate way.
                </p>
              </div>
            </div>
          </div>

          <div className="about-section">
            <div className="about-icon">📚</div>
            <h2>IB Personal Project</h2>
            <p>
              Budget Buddy was developed as an IB Personal Project by Me (Arya Rasiwasia), representing weeks of hard and dedicated research, design, and development work. The project provided me an opportunity to explore the world of finance and digital product design whie developing actual practical skills in user research, UI design, and app development.
            </p>
            <p>
              Through this project, I've learnt that creating meaningful and impactful technology requires understanding the needs of the target audience, adapting based on feedback, and maintaining a clear focus on solving real world prolems. The result I got was an app that not only fulfills the requirements of this IB project but also shows a genuine need in our community of teenagers that requires more attention.
            </p>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="values-container">
          <h2 className="section-title">Our Core Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🎓</div>
              <h3>Education First</h3>
              <p>We believe no matter the age, being able to conrol your finances is a fundamental skill that everone should have access to.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🔒</div>
              <h3>Privacy & Security</h3>
              <p>Your financial data is personal. We prioritize security and never share your information because then we'd lose aura.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">✨</div>
              <h3>Simplicity</h3>
              <p>Money management should low-key be straighforward, not overwhelming. We keep things simple and easy.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🚀</div>
              <h3>Empowerment</h3>
              <p>We give teens the tools and confidence to take control of their financial future.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
