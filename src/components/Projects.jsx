import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: 'SIGNET | Decentralized Content Protection',
      type: 'AI + Blockchain Security',
      description: (
        <>
          Engineered a <strong>tamper-evident forensic system</strong> using <strong>Perceptual Hashing</strong> to detect deepfakes, anchoring proofs on Lisk Blockchain to enforce <strong>immutability</strong> and <strong>data integrity</strong>.
        </>
      ),
      tech: ['Solidity', 'Foundry', 'Python FastAPI', 'OpenCV', 'Lisk Blockchain', 'Perceptual Hash'],
      link: 'https://github.com/jensssss/SIGNETV2'
    },
    {
      title: 'CarbonFi | RWA Tokenization Marketplace',
      type: 'Web3 Security',
      description: (
        <>
          Architected a secure Factory Pattern on Lisk Blockchain to mitigate <strong>Broken Access Control</strong> and <strong>double-spending</strong>, utilizing an immutable <strong>ERC-721 Proof of Retirement</strong> for integrity.
        </>
      ),
      tech: ['Solidity', 'Hardhat', 'ERC-1155', 'ERC-721', 'Access Control', 'Lisk Blockchain'],
      link: 'https://github.com/jensssss/PORCE'
    }
  ];

  return (
    <section id="projects" className="section-padding">
      <div className="container">
        <h2 className="section-header">
          <span className="mono-text">04.</span> Featured Implementations
        </h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-content">
                <span className="project-type">{project.type}</span>
                <h3 className="project-title">{project.title}</h3>
                <div className="project-description">
                  <p>{project.description}</p>
                </div>
                <ul className="project-tech">
                  {project.tech.map(tech => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                <div className="project-links">
                  <a href={project.link} className="project-link">View Analysis</a>
                </div>
              </div>
            </div>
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

export default Projects;
