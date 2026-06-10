import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [helpMessage, setHelpMessage] = useState("");

  const navLinkStyle = ({ isActive }: { isActive: boolean }) => ({
    color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
    textDecoration: 'none',
    fontWeight: isActive ? 700 : 500,
    fontSize: '0.95rem',
    borderBottom: isActive ? '2px solid var(--accent)' : '2px solid transparent',
    paddingBottom: '0.25rem',
    transition: 'all 0.2s ease',
    display: 'inline-block'
  });

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      background: '#ffffff',
      padding: '1rem 0',
      transition: 'all 0.3s ease',
      borderBottom: '1px solid var(--border-light)'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        
        {/* Logo Section */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'var(--primary)' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <img src="/united first.png" alt="UF" style={{ height: '40px', width: '40px', borderRadius: '50%', objectFit: 'cover', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '0.95rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>United First</span>
            <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>initiative</span>
          </div>
        </Link>
        
        {/* Desktop Navigation Links */}
        <div style={{ display: 'none', gap: '2rem', alignItems: 'center' }} className="md-flex">
          <NavLink to="/" style={navLinkStyle}>Home</NavLink>
          <NavLink to="/about" style={navLinkStyle}>About</NavLink>
          <NavLink to="/impact" style={navLinkStyle}>Impact</NavLink>
          <NavLink to="/volunteer" style={navLinkStyle}>Movement</NavLink>
          <NavLink to="/festival" style={navLinkStyle}>Festival</NavLink>
          <NavLink to="/contact" style={navLinkStyle}>Contact</NavLink>
        </div>

        {/* Desktop Action Buttons */}
        <div style={{ display: 'none', gap: '1rem', alignItems: 'center' }} className="md-flex">
          <a href="/Donate%20Now.jpeg" target="_blank" rel="noopener noreferrer" className="btn-teal-offset">
            Donate Now<span>&rarr;</span>
          </a>
          <button onClick={() => setIsHelpOpen(true)} className="circle-icon" title="Help" style={{ cursor: 'pointer', outline: 'none', padding: 0 }}>
            ?
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          className="mobile-only"
          onClick={() => setIsOpen(!isOpen)}
          style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--primary)' }}
        >
          {isOpen ? '✕' : '☰'}
        </button>

      </div>
      
      {/* Mobile Nav Menu Overlay */}
      {isOpen && (
        <div className="mobile-only" style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: '#ffffff',
          padding: '1.5rem 2rem',
          borderBottom: '1px solid var(--border-light)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
          boxShadow: '0 10px 20px rgba(0,0,0,0.05)'
        }}>
          <NavLink to="/" style={navLinkStyle} onClick={() => setIsOpen(false)}>Home</NavLink>
          <NavLink to="/about" style={navLinkStyle} onClick={() => setIsOpen(false)}>About</NavLink>
          <NavLink to="/impact" style={navLinkStyle} onClick={() => setIsOpen(false)}>Impact</NavLink>
          <NavLink to="/volunteer" style={navLinkStyle} onClick={() => setIsOpen(false)}>Volunteer</NavLink>
          <NavLink to="/festival" style={navLinkStyle} onClick={() => setIsOpen(false)}>Festival</NavLink>
          <NavLink to="/contact" style={navLinkStyle} onClick={() => setIsOpen(false)}>Contact</NavLink>
          
          <a href="/Donate%20Now.jpeg" target="_blank" rel="noopener noreferrer" className="btn-teal-offset" style={{ marginTop: '1rem', justifyContent: 'center' }} onClick={() => setIsOpen(false)}>
            Donate Now
          </a>
        </div>
      )}
      
      {/* Help Modal */}
      {isHelpOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 9999
        }}>
          <div style={{
            background: '#ffffff',
            padding: '3rem 2.5rem',
            borderRadius: '24px',
            width: '90%',
            maxWidth: '450px',
            position: 'relative',
            border: '2px solid #000',
            boxShadow: '8px 8px 0px 0px rgba(0,0,0,1)'
          }}>
            <button 
              onClick={() => setIsHelpOpen(false)}
              style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: '#f5f5f5', border: '1.5px solid #000', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', cursor: 'pointer', color: '#000', transition: 'all 0.2s' }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#e0e0e0'; e.currentTarget.style.transform = 'scale(1.05)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#f5f5f5'; e.currentTarget.style.transform = 'scale(1)'; }}
            >
              ✕
            </button>
            <h3 className="editorial-header" style={{ fontSize: '2rem', marginBottom: '0.5rem', borderBottom: 'none', paddingBottom: 0 }}>How can we help?</h3>
            <p className="article-text" style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1rem' }}>Send us a message and we'll get back to you directly via WhatsApp.</p>
            
            <textarea 
              value={helpMessage}
              onChange={(e) => setHelpMessage(e.target.value)}
              placeholder="Type your message here..."
              style={{
                width: '100%',
                height: '140px',
                padding: '1.25rem',
                borderRadius: '16px',
                border: '2px solid #000',
                marginBottom: '2rem',
                fontFamily: 'var(--font-sans)',
                fontSize: '1rem',
                resize: 'none',
                outline: 'none',
                boxShadow: 'inset 2px 2px 6px rgba(0,0,0,0.05)',
                backgroundColor: '#fefefe'
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
              onBlur={(e) => e.currentTarget.style.borderColor = '#000'}
            />
            
            <a 
              href={`https://wa.me/918511363376?text=${encodeURIComponent(helpMessage)}`}
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-teal-offset"
              style={{ 
                display: 'flex', 
                width: '100%', 
                justifyContent: 'center', 
                fontSize: '1.1rem',
                padding: '1rem'
              }}
              onClick={() => {
                setIsHelpOpen(false);
                setHelpMessage("");
              }}
            >
              Send via WhatsApp <span>&rarr;</span>
            </a>
          </div>
        </div>
      )}
      
      <style>{`
        @media (min-width: 768px) {
          .md-flex { display: flex !important; }
          .mobile-only { display: none !important; }
        }
        @media (max-width: 767px) {
          .mobile-only { display: flex; }
          nav .mobile-only.mobile-nav-overlay { display: flex !important; }
        }
        .md-flex a:hover:not(.btn) { color: var(--secondary) !important; }
      `}</style>
    </nav>
  );
};

export default Navbar;
