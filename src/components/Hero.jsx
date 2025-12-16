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
          <img
            src="/jenson-sofa-cropped.png"
            alt="Jenson Carlton Santoso"
            className="hero-image"
          />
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

        .btn-secondary {
          background: transparent;
          color: var(--text-primary);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .btn-secondary:hover {
          border-color: var(--text-primary);
        }

        /* Hero Image - Visual Visual */
        .hero-image {
          width: 100%;
          max-width: 550px;
          height: auto;
          max-height: 450px;
          object-fit: contain;
          display: block;
          filter: drop-shadow(0 0 20px rgba(59, 130, 246, 0.2));
          
          /* Fade all 4 edges: Top, Bottom, Left, Right */
          -webkit-mask-image: 
            linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%),
            linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%);
          -webkit-mask-composite: source-in;
          mask-image: 
            linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%),
            linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%);
          mask-composite: intersect;
        }

        @media (max-width: 768px) {
          .hero {
            padding-top: 100px; /* More space for fixed navbar */
            min-height: auto;
            padding-bottom: 2rem; /* Reduced padding bottom */
          }

          .hero-content {
            grid-template-columns: 1fr;
            gap: 1.5rem; /* Reduced gap from 3rem */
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
