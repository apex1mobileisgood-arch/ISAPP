import { useState, type FormEvent } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="contact-page">
      <section className="page-hero">
        <div className="page-hero-container">
          <h1>Get In Touch</h1>
          <p>Have questions or feedback? We'd love to hear from you!</p>
        </div>
      </section>

      <section className="contact-content">
        <div className="contact-container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2>Let's Connect</h2>
              <p>
                Whether you have a question about Budget Buddy, want to share feedback, or just want to say hi, we're here to help. Fill out the form and we'll get back to you as soon as possible.
              </p>

              <div className="contact-methods">
                <div className="contact-method">
                  <div className="method-icon">📧</div>
                  <div className="method-info">
                    <h3>Email</h3>
                    <a href="mailto:134836@secondary.isalmere.nl">134836@secondary.isalmere.nl</a>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-icon">📱</div>
                  <div className="method-info">
                    <h3>Social Media</h3>
                    <div className="social-links">
                      <a href="https://www.instagram.com/arya_rasiwasia/" target="_blank" rel="noopener noreferrer">
                        Instagram
                      </a>
                      <span>•</span>
                      <a href="https://tiktok.com/@urfavaashiq" target="_blank" rel="noopener noreferrer">
                        TikTok
                      </a>
                    </div>
                  </div>
                </div>

                <div className="contact-method">
                  <div className="method-icon">🔗</div>
                  <div className="method-info">
                    <h3>Prototype</h3>
                    <p>Try out the app prototype and see Budget Buddy in action.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form-wrapper">
              <form className="contact-form" onSubmit={handleSubmit}>
                <h2>Send Us a Message</h2>

                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="Tell us what's on your mind..."
                  />
                </div>

                <button type="submit" className="btn btn-primary" disabled={submitted}>
                  {submitted ? 'Message Sent!' : 'Send Message'}
                </button>

                {submitted && (
                  <div className="success-message">
                    Thank you for reaching out! We'll get back to you soon.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
