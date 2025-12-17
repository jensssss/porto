import React from 'react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-content">
        <div className="hero-text">
          <div className="badge">
            <span className="indicator"></span>
            Available for Engagements
          </div>
          <h1>
            Cyber Security Consultant <br />
            <span className="text-gradient">& Full Stack Engineer</span>
          </h1>
          <p className="subtitle">
            Bridging the gap between <strong>Offensive Security</strong> and <strong>Secure Architecture</strong>.
            Delivering 33+ penetration testing engagements with a business-first approach.
          </p>

          <div className="cta-group">
            <a href="/CV_Jenson_Carlton_Santoso.pdf" target="_blank" rel="noopener noreferrer" download className="btn btn-primary">Download CV</a>
            <a href="#writeups" className="btn btn-secondary">View Case Studies</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-container">
            <img
              src="/jenson-sofa-cropped.png"
              alt="Jenson Carlton Santoso"
              className="hero-image"
            />
          </div>
        </div>
      </div>

      <style>{`
        .hero {
          min-height: 90vh;
          display: flex;
          margin-bottom: 5rem;
          align-items: center;
          position: relative;
          padding-top: 80px;
          background: radial-gradient(circle at 10% 20%, rgba(6, 182, 212, 0.05) 0%, transparent 40%),
                      radial-gradient(circle at 90% 80%, rgba(59, 130, 246, 0.05) 0%, transparent 40%);
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: end; /* Align items to the bottom */
        }

        .badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.2);
          border-radius: 20px;
          color: var(--accent-success);
          font-size: 0.875rem;
          font-weight: 500;
          margin-bottom: 1.5rem;
        }

        .indicator {
          width: 8px;
          height: 8px;
          background: var(--accent-success);
          border-radius: 50%;
          box-shadow: 0 0 8px var(--accent-success);
        }

        h1 {
          font-size: 3.5rem;
          line-height: 1.1;
          margin-bottom: 1.5rem;
        }

        .text-gradient {
          background: linear-gradient(to right, var(--accent-cyan), var(--accent-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .subtitle {
          font-size: 1.125rem;
          color: var(--text-secondary);
          max-width: 500px;
          margin-bottom: 2rem;
        }

        .subtitle strong {
          color: var(--text-primary);
        }

        .cta-group {
          display: flex;
          gap: 1rem;
        }

        .btn {
          padding: 0.75rem 1.75rem;
          border-radius: 8px;
          font-weight: 600;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          font-size: 1rem;
          letter-spacing: 0.5px;
        }

        .btn-primary {
          background: linear-gradient(135deg, var(--accent-cyan), var(--accent-blue));
          color: #ffffff;
          box-shadow: 0 4px 15px rgba(6, 182, 212, 0.4); /* Neon Glow */
          border: none;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(6, 182, 212, 0.6);
        }

        .btn-secondary {
          background: transparent;
          color: var(--accent-cyan);
          border: 1px solid rgba(6, 182, 212, 0.5);
        }

        .btn-secondary:hover {
          background: rgba(6, 182, 212, 0.1);
          border-color: var(--accent-cyan);
          box-shadow: 0 0 15px rgba(6, 182, 212, 0.2);
          color: #fff;
        }

        /* Hero Image - Neon Gradient Ring */
        .hero-image-container {
          position: relative;
          display: inline-block;
          margin: 0 auto;
          padding: 6px; /* Width of the gradient border */
          border-radius: 50%; /* Circular */
          background: linear-gradient(135deg, var(--accent-cyan), var(--accent-blue));
          box-shadow: 0 0 40px rgba(6, 182, 212, 0.3); /* Outer glow */
          transform: translateX(30px); /* Nudge right */
        }

        .hero-image {
          width: 100%;
          max-width: 380px; /* Slightly smaller to fit */
          height: 380px;
          display: block;
          border-radius: 50%;
          object-fit: cover;
          background: #0f172a; /* Match page bg or slight contrast behind image */
          border: 4px solid #0f172a; /* Gap between image and gradient ring */
        }

        @media (max-width: 768px) {
          .hero {
             padding-top: 100px;
             min-height: auto;
             padding-bottom: 2rem;
          }

          .hero-content {
            grid-template-columns: 1fr;
            gap: 1.5rem;
            text-align: center;
          }

          h1 {
            font-size: 2.5rem;
          }

          .subtitle {
             margin-left: auto;
             margin-right: auto;
          }

          .cta-group {
            justify-content: center;
          }

          .hero-visual {
            transform: scale(1);
            margin-bottom: 0;
            width: 100%;
            display: flex;
            justify-content: center;
          }

          .hero-image {
            max-height: 80vh; /* Allow it to be very tall */
            width: auto; /* Let width adjust to maintain aspect ratio */
            max-width: 100%; /* But don't overflow width */
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
