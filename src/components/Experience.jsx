import React from 'react';

const Experience = () => {
  return (
    <section id="experience" className="section-padding">
      <div className="container">
        <h2 className="section-header">
          <span className="mono-text">01.</span> Professional Experience
        </h2>

        <div className="experience-timeline">
          <div className="timeline-item">
            <div className="timeline-marker"></div>
            <div className="timeline-content">
              <div className="job-header">
                <div>
                  <h3 className="job-title">Cyber Security Consultant Intern</h3>
                  <a href="#" className="company-name">PT Alpha Citra Siber Indonesia (ACSI)</a>
                </div>
                <span className="job-date">Feb 2025 – Present</span>
              </div>

              <div className="job-metrics">
                <div className="metric">
                  <span className="metric-value">33</span>
                  <span className="metric-label">Engagements</span>
                </div>
                <div className="metric">
                  <span className="metric-value">127</span>
                  <span className="metric-label">Findings</span>
                </div>
                <div className="metric">
                  <span className="metric-value">100%</span>
                  <span className="metric-label">Fixed</span>
                </div>
              </div>

              <ul className="job-description">
                <li>
                  Delivered <strong>end-to-end Vulnerability Assessment & Penetration Testing (VAPT)</strong> across 33 enterprise engagements in Banking, Fintech, Automotive, and Capital Markets.
                </li>
                <li>
                  Uncovered <strong>127 validated security findings</strong> (including 2 Critical & 7 High), identifying key vulnerabilities such as IDOR/BOLA, WAF bypass (SQLi), and JWT Misconfiguration.
                </li>
                <li>
                  Conducted advanced <strong>mobile application security testing</strong>, bypassing SSL Pinning and Root/Jailbreak Detection using Frida and Objection.
                </li>
                <li>
                  Performed <strong>infrastructure vulnerability assessments</strong> on AWS EC2, identifying misconfigurations and insecure services.
                </li>
                <li>
                  Led remediation verification for 181 findings, achieving a <strong>100% closure rate</strong> for Critical/High severity issues.
                </li>
                <li>
                  Collaborated directly with client engineering teams to validate logic flaws and complex vulnerabilities, providing <strong>code-level remediation</strong>  guidance that accelerated the patch cycle for critical findings.
                </li>
                <li>
                  Authored high-quality technical reports with <strong>CVSS scoring</strong> and actionable remediation guidance for C-level stakeholders.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .section-padding {
          padding: 6rem 0;
        }

        .section-header {
          font-size: 2rem;
          margin-bottom: 4rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .section-header::after {
          content: "";
          flex: 1;
          height: 1px;
          background: rgba(255, 255, 255, 0.1);
          max-width: 300px;
        }

        .mono-text {
          font-family: var(--font-mono);
          color: var(--accent-cyan);
          font-size: 1.5rem;
        }

        .experience-timeline {
          position: relative;
          padding-left: 2rem;
          border-left: 1px solid rgba(255, 255, 255, 0.1);
        }

        .timeline-item {
          position: relative;
          margin-bottom: 4rem;
        }

        .timeline-marker {
          position: absolute;
          left: -2.35rem; /* Adjust based on padding/border */
          top: 0.5rem;
          width: 12px;
          height: 12px;
          background: var(--bg-primary);
          border: 2px solid var(--accent-blue);
          border-radius: 50%;
          box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
        }

        .job-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .job-title {
          font-size: 1.5rem;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .company-name {
          color: var(--accent-cyan);
          font-family: var(--font-mono);
          font-size: 1rem;
        }

        .job-date {
          font-family: var(--font-mono);
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .job-metrics {
          display: flex;
          gap: 2rem;
          margin-bottom: 1.5rem;
          background: rgba(255, 255, 255, 0.03);
          padding: 1rem;
          border-radius: var(--radius-md);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .metric {
          display: flex;
          flex-direction: column;
        }

        .metric-value {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .metric-label {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .job-description {
          list-style: none;
        }

        .job-description li {
          position: relative;
          padding-left: 1.5rem;
          margin-bottom: 1rem;
          color: var(--text-secondary);
        }

        .job-description li::before {
          content: "▹";
          position: absolute;
          left: 0;
          color: var(--accent-blue);
        }

        .job-description strong {
          color: var(--text-primary);
        }

        @media (max-width: 768px) {
          .experience-timeline {
            padding-left: 1rem;
            border-left: none;
          }
          
          .timeline-marker {
            display: none;
          }

          .job-metrics {
            justify-content: flex-start;
            flex-wrap: wrap;
            gap: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Experience;
