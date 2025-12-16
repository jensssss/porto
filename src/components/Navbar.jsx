import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Experience', href: '#experience' },
    { name: 'Writeups', href: '#writeups' },
    { name: 'Capabilities', href: '#capabilities' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#certifications' },
  ];

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-content">
        <Link to="/" className="logo">
          Jenson<span className="accent">.Security</span>
        </Link>

        <div className={`hamburger ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(!isOpen)}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>

        <div className={`nav-links ${isOpen ? 'active' : ''}`}>
          {navLinks.map((link) => {
            const isHome = location.pathname === '/';
            return (
              isHome ? (
                <a
                  key={link.name}
                  href={link.href}
                  className="nav-link"
                  onClick={handleNavClick}
                >
                  <span className="mono-prefix">~/</span>{link.name}
                </a>
              ) : (
                <Link
                  key={link.name}
                  to={`/${link.href}`}
                  className="nav-link"
                  onClick={handleNavClick}
                >
                  <span className="mono-prefix">~/</span>{link.name}
                </Link>
              )
            );
          })}
          <Link
            to="/contact"
            className="btn btn-primary"
            onClick={handleNavClick}
          >
            Contact Me
          </Link>
        </div>
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 70px;
          display: flex;
          align-items: center;
          background: rgba(10, 15, 24, 0.8);
          backdrop-filter: blur(10px);
          z-index: 1000;
          border-bottom: 1px solid transparent;
          transition: all 0.3s ease;
        }
        
        .navbar.scrolled {
          background: rgba(10, 15, 24, 0.95);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1.5rem;
          width: 100%;
        }

        .nav-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-family: var(--font-body);
          font-weight: 700;
          font-size: 1.25rem;
          color: var(--text-primary);
          letter-spacing: -0.02em;
          z-index: 1002; /* Ensure logo stays above mobile menu */
          text-decoration: none;
        }

        .accent {
          color: var(--accent-cyan);
        }

        .nav-links {
          display: flex;
          gap: 2rem;
          align-items: center;
        }

        .nav-link {
          color: var(--text-secondary);
          font-size: 0.9rem;
          font-weight: 500;
          text-decoration: none;
        }

        .nav-link:hover {
          color: var(--text-primary);
        }

        .mono-prefix {
          font-family: var(--font-mono);
          color: var(--accent-blue);
          margin-right: 0.25rem;
          opacity: 0.7;
        }

        .btn {
          padding: 0.5rem 1rem;
          border-radius: var(--radius-md);
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.2s;
          text-decoration: none;
        }

        .btn-primary {
          background: var(--accent-blue);
          color: white;
          border: 1px solid var(--accent-blue);
        }

        .btn-primary:hover {
          background: #2563eb;
        }

        /* Hamburger Menu */
        .hamburger {
          display: none;
          cursor: pointer;
          z-index: 1002;
        }

        .bar {
          display: block;
          width: 25px;
          height: 3px;
          margin: 5px auto;
          -webkit-transition: all 0.3s ease-in-out;
          transition: all 0.3s ease-in-out;
          background-color: var(--text-primary);
        }

        @media (max-width: 768px) {
          .hamburger {
            display: block;
          }

          .hamburger.active .bar:nth-child(2) {
            opacity: 0;
          }

          .hamburger.active .bar:nth-child(1) {
            transform: translateY(8px) rotate(45deg);
          }

          .hamburger.active .bar:nth-child(3) {
            transform: translateY(-8px) rotate(-45deg);
          }

          .nav-links {
            position: fixed;
            left: -100%;
            top: 0;
            gap: 0;
            flex-direction: column;
            background-color: var(--bg-primary);
            width: 100%;
            height: 100vh; /* Full viewport height */
            text-align: center;
            transition: 0.3s;
            justify-content: flex-start;
            padding-top: 80px;
            z-index: 1001; /* Below toggle but above content */
          }

          .nav-links.active {
            left: 0;
          }

          .nav-link {
            font-size: 1rem;
            margin: 1rem 0;
          }
          
          .btn-primary {
            margin-top: 1rem;
            width: 80%; /* Wider button on mobile */
            text-align: center;
            display: block;
            margin-left: auto;
            margin-right: auto;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
