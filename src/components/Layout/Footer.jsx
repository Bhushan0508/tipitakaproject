import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const footerStyle = {
    backgroundColor: 'var(--color-primary)',
    color: 'var(--color-bg-main)',
    padding: '3rem 1rem',
    marginTop: 'auto',
  };

  const containerStyle = {
    maxWidth: '1280px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '2rem',
  };

  const columnStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  };

  const headingStyle = {
    color: 'var(--color-accent)',
    fontFamily: 'var(--font-serif)',
    fontSize: '1.1rem',
    marginBottom: '0.5rem',
  };

  const linkStyle = {
    color: 'var(--color-bg-main)',
    opacity: 0.8,
    fontSize: '0.9rem',
  };

  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        <div style={columnStyle}>
          <h3 style={headingStyle}>Tipitaka Project</h3>
          <p style={{ opacity: 0.8, fontSize: '0.9rem', maxWidth: '300px' }}>
            A collaborative effort to translate the Pali Canon into modern languages, maintained by the community for the world.
          </p>
        </div>
        
        <div style={columnStyle}>
          <h3 style={headingStyle}>Explore</h3>
          <Link to="/library" style={linkStyle}>Library</Link>
          <Link to="/workspace" style={linkStyle}>Translation Workspace</Link>
          <Link to="/languages" style={linkStyle}>Languages</Link>
          <Link to="/review" style={linkStyle}>Review Changes</Link>
        </div>

        <div style={columnStyle}>
          <h3 style={headingStyle}>Project</h3>
          <Link to="/about" style={linkStyle}>About Us</Link>
          <Link to="/governance" style={linkStyle}>Governance</Link>
          <Link to="/guidelines" style={linkStyle}>Translation Policy</Link>
          <Link to="/contact" style={linkStyle}>Contact</Link>
        </div>

        <div style={columnStyle}>
          <h3 style={headingStyle}>Connect</h3>
          <a href="#" style={linkStyle}>Forum</a>
          <a href="#" style={linkStyle}>GitHub</a>
          <a href="#" style={linkStyle}>Donate</a>
        </div>
      </div>
      <div style={{ maxWidth: '1280px', margin: '2rem auto 0', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem', textAlign: 'center', opacity: 0.6, fontSize: '0.8rem' }}>
        © {new Date().getFullYear()} Tipitaka Project. Content available under open license.
      </div>
    </footer>
  );
};

export default Footer;
