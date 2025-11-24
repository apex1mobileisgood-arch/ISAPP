import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-icon">💰</span>
              <span className="logo-text">Budget Buddy</span>
            </div>
            <p className="footer-tagline">
              Empowering teens to take control of their financial future.
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-section">
              <h4>Connect</h4>
              <a href="https://www.instagram.com/arya_rasiwasia/" target="_blank" rel="noopener noreferrer" className="footer-link">
                Instagram
              </a>
              <a href="https://tiktok.com/@urfavaashiq" target="_blank" rel="noopener noreferrer" className="footer-link">
                TikTok
              </a>
            </div>

            <div className="footer-section">
              <h4>Contact</h4>
              <a href="mailto:134836@secondary.isalmere.nl" className="footer-link">
                134836@secondary.isalmere.nl
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Budget Buddy. There are no rights reserved as it's just a project ;) har har har</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
