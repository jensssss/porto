import React from 'react';

const Contact = () => {
  return (
    <section className="contact-page section-padding">
      <div className="container">
        <h2 className="section-header">
          Get In Touch
        </h2>

        <div className="contact-intro">
          <p className="intro-text">
            I am currently open to new opportunities in cybersecurity consulting, penetration testing, and security engineering.
            Feel free to reach out through any of the platforms below.
          </p>
        </div>

        <div className="contact-grid">
          {/* WhatsApp */}
          <a href="https://wa.me/628988899923" target="_blank" rel="noreferrer" className="contact-card">
            <div className="icon-box">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
            </div>
            <h3 className="card-title">WhatsApp</h3>
            <span className="card-value">+62 898 8899 923</span>
          </a>

          {/* Email */}
          <a href="mailto:jensonsantoso19@gmail.com" className="contact-card">
            <div className="icon-box">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
            </div>
            <h3 className="card-title">Email</h3>
            <span className="card-value">jensonsantoso19@gmail.com</span>
          </a>

          {/* LinkedIn */}
          <a href="https://www.linkedin.com/in/jenson-carlton-santoso/" target="_blank" rel="noreferrer" className="contact-card">
            <div className="icon-box">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
            </div>
            <h3 className="card-title">LinkedIn</h3>
            <span className="card-value">jenson-carlton-santoso</span>
          </a>

          {/* GitHub */}
          <a href="https://github.com/jensssss" target="_blank" rel="noreferrer" className="contact-card">
            <div className="icon-box">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
            </div>
            <h3 className="card-title">GitHub</h3>
            <span className="card-value">jensssss</span>
          </a>
        </div>
      </div>

      <style>{`
        .contact-page {
          padding-top: 120px;
          min-height: 80vh;
          display: flex;
          flex-direction: column;
        }

        .section-padding {
          padding: 6rem 0;
        }

        .container {
          flex: 1;
        }

        .section-header {
          font-size: 2rem;
          margin-bottom: 2rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          color: var(--text-primary);
        }

        .section-header::after {
          content: "";
          flex: 1;
          height: 1px;
          background: rgba(255, 255, 255, 0.1);
          max-width: 300px;
        }

        .contact-intro {
          max-width: 600px;
          margin-bottom: 4rem;
        }

        .intro-text {
          color: var(--text-secondary);
          font-size: 1.1rem;
          line-height: 1.6;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }

        .contact-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: var(--radius-lg);
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          text-decoration: none;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .contact-card:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: var(--accent-cyan);
          transform: translateY(-5px);
        }

        .icon-box {
          color: var(--accent-cyan);
          margin-bottom: 1.5rem;
          padding: 1rem;
          background: rgba(6, 182, 212, 0.1);
          border-radius: 50%;
          transition: all 0.3s ease;
        }

        .contact-card:hover .icon-box {
          background: var(--accent-cyan);
          color: var(--bg-primary);
          box-shadow: 0 0 20px rgba(6, 182, 212, 0.4);
        }

        .card-title {
          font-size: 1.25rem;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
          font-weight: 700;
        }

        .card-value {
          font-family: var(--font-mono);
          color: var(--text-secondary);
          font-size: 0.9rem;
          transition: var(--transition);
        }

        .contact-card:hover .card-value {
          color: var(--accent-blue);
        }

        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }

          .contact-card {
            padding: 2rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
