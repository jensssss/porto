import React, { useEffect, useRef } from 'react';
import { useInView, useMotionValue, useSpring } from 'framer-motion';

const AnimatedValue = ({ value }) => {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 3000 });
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      // Extract number from string (e.g., "33+" -> 33)
      const number = parseInt(value.replace(/[^0-9]/g, ''));
      if (!isNaN(number)) {
        motionValue.set(number);
      }
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        // Keep the non-numeric suffix if present (e.g., "+", "%")
        const suffix = value.replace(/[0-9]/g, '');
        ref.current.textContent = Math.floor(latest) + suffix;
      }
    });
  }, [springValue, value]);

  return <h3 ref={ref} className="stat-value">0</h3>;
};

const SecurityStats = () => {
  const stats = [
    { label: 'Engagements Delivered', value: '33+', sub: 'Banking, Fintech, Auto' },
    { label: 'Vulnerabilities Found', value: '127+', sub: 'Web, Mobile, API, Infra' },
    { label: 'Critical & High Severity Closure Rate', value: '100%', sub: 'Remediation Verified' },
  ];

  return (
    <section className="stats-section">
      <div className="container stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <AnimatedValue value={stat.value} />
            <p className="stat-label">{stat.label}</p>
            <span className="stat-sub">{stat.sub}</span>
          </div>
        ))}
      </div>

      <style>{`
        .stats-section {
          background: var(--bg-secondary);
          padding: 3rem 0;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
          text-align: center;
        }

        .stat-card {
          padding: 1rem;
          position: relative;
        }

        .stat-card::after {
          content: '';
          position: absolute;
          right: 0;
          top: 20%;
          height: 60%;
          width: 1px;
          background: rgba(255, 255, 255, 0.1);
        }

        .stat-card:last-child::after {
          display: none;
        }

        .stat-value {
          font-family: var(--font-mono);
          font-size: 2.5rem;
          color: var(--accent-cyan);
          margin-bottom: 0.5rem;
        }

        .stat-label {
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .stat-sub {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        @media (max-width: 768px) {
          .stat-card::after {
            display: none;
          }
          
          .stats-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 480px) {
          .stats-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default SecurityStats;
