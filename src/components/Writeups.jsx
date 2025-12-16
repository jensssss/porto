import React from 'react';

const Writeups = () => {
  const writeups = [
    {
      title: 'From 403 Forbidden to Time-Based Blind SQLi',
      type: 'WAF Bypass & SQL Injection',
      description: 'A deep dive into bypassing a WAF (403 Forbidden) and exploiting a time-based blind SQL injection vulnerability to extract database information.',
      tech: ['WAF Bypass', 'Time-Based SQLi', 'Burp Suite', 'Python'],
      link: 'https://medium.com/@jensonsantoso19/from-403-forbidden-to-time-based-blind-sqli-a-waf-bypass-case-study-27bdfe99b210'
    },
    {
      title: 'PoC IDOR Leads to XSS on Profile Dashboard',
      type: 'Logic Flaw & Chaining',
      description: 'Demonstrating how an Insecure Direct Object Reference (IDOR) vulnerability was chained to achieve Stored XSS, allowing account takeover potential.',
      tech: ['IDOR', 'Stored XSS', 'Access Control', 'Chaining'],
      link: 'https://medium.com/@jensonsantoso19/poc-idor-leads-to-xss-on-profile-dashboard-f4356a17aea7'
    }
  ];

  return (
    <section id="writeups" className="section-padding">
      <div className="container">
        <h2 className="section-header">
          <span className="mono-text">02.</span> Technical Write-ups & PoCs
        </h2>
        <div className="projects-grid">
          {writeups.map((post, index) => (
            <a href={post.link} target="_blank" rel="noopener noreferrer" key={index} className="project-card writeup-card">
              <div className="project-content">
                <span className="project-type">{post.type}</span>
                <h3 className="project-title">{post.title}</h3>
                <div className="project-description">
                  <p>{post.description}</p>
                </div>
                <ul className="project-tech">
                  {post.tech.map(tech => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                <div className="project-links">
                  <span className="project-link">Read on Medium</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

      <style>{`
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        @media (max-width: 640px) {
          .projects-grid {
             grid-template-columns: 1fr;
          }
        }

        .project-card {
          background: var(--bg-secondary);
          border-radius: var(--radius-lg);
          padding: 2rem;
          border: 1px solid rgba(255, 255, 255, 0.05);
          transition: all 0.3s ease;
          height: 100%;
          display: flex;
          flex-direction: column;
        }
        
        .writeup-card {
            text-decoration: none;
            cursor: pointer;
        }

        .project-card:hover {
          border-color: var(--accent-cyan);
          background: rgba(17, 24, 39, 0.8);
          transform: translateY(-5px);
        }

        .project-type {
          font-family: var(--font-mono);
          color: var(--accent-cyan);
          font-size: 0.8rem;
          margin-bottom: 0.5rem;
          display: block;
        }

        .project-title {
          font-size: 1.5rem;
          color: var(--text-primary);
          margin-bottom: 1rem;
        }

        .project-description {
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          font-size: 1rem;
          line-height: 1.6;
          flex-grow: 1;
        }

        .project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          list-style: none;
          margin-bottom: 2rem;
        }

        .project-tech li {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-primary);
          background: rgba(59, 130, 246, 0.1);
          padding: 0.25rem 0.75rem;
          border-radius: 99px;
        }

        .project-links {
          display: flex;
          align-items: center;
          margin-top: auto;
        }

        .project-link {
          color: var(--text-primary);
          font-weight: 600;
          font-size: 0.9rem;
          position: relative;
        }

        .project-link::after {
          content: '→';
          margin-left: 0.5rem;
          transition: margin-left 0.2s;
        }

        .project-card:hover .project-link::after {
          margin-left: 0.75rem;
          color: var(--accent-cyan);
        }
      `}</style>
    </section>
  );
};

export default Writeups;
