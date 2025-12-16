import React from 'react';
import ccepCert from '../assets/certs/ccep_cert.jpg';
import capCert from '../assets/certs/cap_cert.jpg';

const Certifications = () => {
  return (
    <section id="certifications" className="section-padding">
      <div className="container">
        <h2 className="section-header main-header">
          <span className="mono-text">05.</span> Education & Certifications
        </h2>
        <div className="grid-layout">
          {/* Education Column */}
          <div className="column">
            <h2 className="column-header">Education</h2>
            <div className="card education-card">
              <div className="school-header">
                <div>
                  <h3>Binus University</h3>
                  <p className="location">Jakarta, Indonesia</p>
                </div>
                <span className="grad-date">Expected 2026</span>
              </div>
            </div>
            <div className="card education-card">
              <div className="school-header">
                <div>
                  <h3>BlockDevId</h3>
                  <p className="location">Intensive Blockchain Developer Bootcamp</p>
                </div>
                <span className="grad-date">Oct - Nov 2025</span>
              </div>
            </div>
          </div>

          {/* Certifications Column */}
          <div className="column">
            <h2 className="column-header">Certifications</h2>
            <a href={capCert} target="_blank" rel="noopener noreferrer" className="card cert-card">
              <div className="cert-image-container">
                <img src={capCert} alt="Certified AppSec Practitioner" className="cert-image" />
              </div>
              <div className="cert-details">
                <h3>Certified AppSec Practitioner</h3>
                <p>The SecOps Group</p>
              </div>
            </a>
            <a href={ccepCert} target="_blank" rel="noopener noreferrer" className="card cert-card">
              <div className="cert-image-container">
                <img src={ccepCert} alt="Certified Cyber Security Educator Professional" className="cert-image" />
              </div>
              <div className="cert-details">
                <h3>Certified Cyber Security Educator Professional</h3>
                <p>Red Team Leaders</p>
              </div>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .grid-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
        }

        .section-header {
          font-size: 2rem;
          margin-bottom: 4rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          color: var(--text-primary);
        }

        @media (max-width: 768px) {
          .section-header {
             font-size: 1.75rem;
             flex-direction: column;
             align-items: flex-start;
             gap: 0.5rem;
          }

          .section-header::after {
            display: none;
          }
        }

        .section-header::after {
          content: "";
          flex: 1;
          height: 1px;
          background: rgba(255, 255, 255, 0.1);
          max-width: 300px;
        }

        .column-header {
          font-size: 1.5rem;
          color: var(--text-primary);
          margin-bottom: 1.5rem;
        }

        .card {
          background: var(--bg-secondary);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: var(--radius-md);
          padding: 1.5rem;
          margin-bottom: 1rem;
          display: block;
          text-decoration: none;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5);
            border-color: rgba(255, 255, 255, 0.1);
        }

        .education-card h3 {
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .location {
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .grad-date {
          font-family: var(--font-mono);
          color : var(--accent-cyan);
          font-size: 0.85rem;
        }

        .school-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .cert-card {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          cursor: pointer;
        }

        .cert-image-container {
          width: 80px;
          height: 60px;
          border-radius: var(--radius-sm);
          overflow: hidden;
          flex-shrink: 0;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .cert-image {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.3s ease;
        }

        .cert-card:hover .cert-image {
            transform: scale(1.1);
        }

        .cert-details h3 {
          font-size: 1.1rem;
          color: var(--text-primary);
          margin-bottom: 0.2rem;
        }

        .cert-details p {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        @media (max-width: 768px) {
          .grid-layout {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Certifications;
