import React from 'react';

const EngineeringCapabilities = () => {
  const capabilityMap = {
    'Security Assessment': [
      'Web App Penetration Testing (OWASP TOP 10)',
      'Android & iOS Mobile Security',
      'API Security Assessment',
      'Infrastructure Vulnerability Assessment',
      'Source Code Review'
    ],
    'Offensive Tools': [
      'Burp Suite Professional',
      'Frida & Objection',
      'Metasploit Framework',
      'Nessus / Nuclei',
      'JADX / MobSF'
    ],
    'Full Stack Design': [
      'React.js / Next.js',
      'Python (FastAPI/Flask)',
      'PostgreSQL & Supabase',
      'Solidity (Smart Contracts)',
      'Git / CI/CD Pipelines'
    ]
  };

  return (
    <section id="capabilities" className="section-padding">
      <div className="container">
        <h2 className="section-header">
          <span className="mono-text">03.</span> Engineering Capabilities
        </h2>

        <div className="capabilities-grid">
          {Object.entries(capabilityMap).map(([category, skills]) => (
            <div key={category} className="capability-card">
              <h3 className="category-title">{category}</h3>
              <ul className="skill-list">
                {skills.map((skill) => (
                  <li key={skill} className="skill-item">
                    <span className="bullet">▹</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .capabilities-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 2rem;
        }

        @media (max-width: 640px) {
          .capabilities-grid {
            grid-template-columns: 1fr;
          }
        }

        .capability-card {
          background: rgba(17, 24, 39, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: var(--radius-lg);
          padding: 2rem;
          transition: transform 0.2s, border-color 0.2s;
        }

        .capability-card:hover {
          transform: translateY(-5px);
          border-color: var(--accent-blue);
        }

        .category-title {
          color: var(--text-primary);
          font-size: 1.25rem;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 2px solid var(--accent-cyan);
          display: inline-block;
        }

        .skill-list {
          list-style: none;
        }

        .skill-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
          color: var(--text-secondary);
          font-size: 0.95rem;
        }

        .bullet {
          color: var(--accent-cyan);
          font-family: var(--font-mono);
        }
      `}</style>
    </section>
  );
};

export default EngineeringCapabilities;
