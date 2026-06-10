import React from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaFacebook, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer style={{ background: 'var(--bg-base)', padding: '6rem 0 2rem', color: 'var(--text-primary)', borderTop: '1px solid var(--border-light)', position: 'relative', zIndex: 1 }}>
      <div className="container" style={{ maxWidth: '1200px' }}>
        <div className="grid grid-cols-4 gap-12" style={{ marginBottom: '4rem' }}>
          
          {/* Column 1: Logo & Actions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Logo */}
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'var(--primary)' }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <img src="/united first.png" alt="UF" style={{ height: '40px', width: '40px', borderRadius: '50%', objectFit: 'cover', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
                <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '0.95rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>United First</span>
                <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>initiative</span>
              </div>
            </Link>

            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1.25rem', color: 'var(--text-primary)', lineHeight: 1.4 }}>
              Get directions on the road to impact.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
              <Link to="/volunteer" className="btn-teal-offset" style={{ width: '100%', maxWidth: '240px' }}>
                Join the movement <span>&rarr;</span>
              </Link>
              <Link to="/impact" className="btn-teal-offset" style={{ width: '100%', maxWidth: '240px' }}>
                View our impact <span>&rarr;</span>
              </Link>
              <Link to="/festival" className="btn-teal-offset" style={{ width: '100%', maxWidth: '240px' }}>
                Festival updates <span>&rarr;</span>
              </Link>
            </div>
            
            <div style={{ marginTop: 'auto', paddingTop: '4rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              <p>&copy; {new Date().getFullYear()}, United First. All Rights Reserved.</p>
              <p style={{ marginTop: '0.5rem' }}>
                <Link to="/privacy-policy" style={{ color: 'var(--text-secondary)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>Privacy Policy</Link>
                {' and '}
                <Link to="/terms-of-use" style={{ color: 'var(--text-secondary)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>Terms of Use</Link>
              </p>
            </div>
          </div>

          {/* Column 2: Initiatives & Programs */}
          <div>
            <h3 className="editorial-header" style={{ fontSize: '1.75rem', marginBottom: '1.5rem', paddingBottom: '1rem' }}>Initiatives</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><a href="https://sol.sajanshah.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-primary)', fontSize: '0.95rem', textDecoration: 'none' }}>Season Of Learning</a></li>
              {/* <li><span style={{ color: 'var(--text-primary)', fontSize: '0.95rem' }}>Social Internship</span></li> */}
              <li><a href="https://forms.gle/xd2iQYnz83PZtmKV8" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-primary)', fontSize: '0.95rem', textDecoration: 'none' }}>CSR Transformation</a></li>
              <li><a href="https://forms.gle/JCknfaZdeokBgmH88" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-primary)', fontSize: '0.95rem', textDecoration: 'none' }}>ESG For Tomorrow</a></li>
            </ul>
            
            <h3 className="editorial-header" style={{ fontSize: '1.75rem', marginTop: '3rem', marginBottom: '1.5rem', paddingBottom: '1rem' }}>Programs</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><span style={{ color: 'var(--text-primary)', fontSize: '0.95rem' }}>Volunteer Network</span></li>
              <li><span style={{ color: 'var(--text-primary)', fontSize: '0.95rem' }}>SDG Action</span></li>
            </ul>
          </div>

          {/* Column 3: About & Network */}
          <div>
            <h3 className="editorial-header" style={{ fontSize: '1.75rem', marginBottom: '1.5rem', paddingBottom: '1rem' }}>About</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><Link to="/about" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '0.95rem' }}>About United First</Link></li>
              <li><Link to="/impact" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '0.95rem' }}>Our Impact</Link></li>
              <li><Link to="/festival" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '0.95rem' }}>Festival 2027</Link></li>
            </ul>

            <h3 className="editorial-header" style={{ fontSize: '1.75rem', marginTop: '3rem', marginBottom: '1.5rem', paddingBottom: '1rem' }}>Network</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><a href="/#partners" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '0.95rem' }}>Partners</a></li>
              <li><a href="/impact#ambassadors" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '0.95rem' }}>Ambassadors</a></li>
            </ul>
          </div>

          {/* Column 4: Contact & Socials */}
          <div>
            <h3 className="editorial-header" style={{ fontSize: '1.75rem', marginBottom: '1.5rem', paddingBottom: '1rem' }}>Contact</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '3rem' }}>
              <li style={{ color: 'var(--text-primary)', fontSize: '0.95rem' }}>Email: info@unitedfirst.in</li>
              <li style={{ color: 'var(--text-primary)', fontSize: '0.95rem' }}>Phone: +91 8511363376</li>
            </ul>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <a href="https://www.linkedin.com/in/sajan-shah-7840244a/" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'var(--primary)' }}>
                <div className="circle-icon" style={{ width: '36px', height: '36px' }}>
                  <FaLinkedin size={16} />
                </div>
                <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.25rem' }}>Linkedin</span>
              </a>
              <a href="https://www.facebook.com/SajanShahPage" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'var(--primary)' }}>
                <div className="circle-icon" style={{ width: '36px', height: '36px' }}>
                  <FaFacebook size={16} />
                </div>
                <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.25rem' }}>Facebook</span>
              </a>
              <a href="https://www.instagram.com/sajan_shahh/" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'var(--primary)' }}>
                <div className="circle-icon" style={{ width: '36px', height: '36px' }}>
                  <FaInstagram size={16} />
                </div>
                <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.25rem' }}>Instagram</span>
              </a>
              <a href="https://x.com/sajanofficial" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'var(--primary)' }}>
                <div className="circle-icon" style={{ width: '36px', height: '36px' }}>
                  <FaTwitter size={16} />
                </div>
                <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.25rem' }}>Twitter</span>
              </a>
            </div>
          </div>

        </div>
      </div>
      <style>{`
        @media (max-width: 1024px) {
          .grid-cols-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 768px) {
          .grid-cols-4 { grid-template-columns: 1fr; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
