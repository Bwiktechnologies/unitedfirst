import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="page-transition">
      <section className="section" style={{ paddingTop: '8rem', paddingBottom: '6rem', position: 'relative' }}>
        
        {/* Watermark Logo */}
        <div style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '80vw',
          maxWidth: '600px',
          aspectRatio: '1 / 1',
          backgroundImage: "url('/united first.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          borderRadius: '50%',
          opacity: 0.04,
          zIndex: 0,
          pointerEvents: 'none',
          overflow: 'hidden'
        }} />

        <div className="container" style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          
          <div style={{ textAlign: 'center', marginBottom: '4rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '3rem' }}>
            <h1 className="editorial-header" style={{ fontSize: '3.5rem', marginBottom: '0.5rem', border: 'none', padding: 0 }}>
              Privacy Policy
            </h1>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1.25rem', color: 'var(--primary)', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              United First
            </p>
            <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--text-secondary)' }}>
              Last Updated: June 2026
            </p>
          </div>

          <div className="article-text" style={{ fontSize: '1.1rem', lineHeight: 1.8 }}>
            <p className="drop-cap" style={{ marginBottom: '1.5rem' }}>
              United First respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, store, and protect information when you visit our website, participate in our programs, register for events, volunteer, donate, or engage with any initiative associated with United First.
            </p>
            <p style={{ marginBottom: '3rem' }}>
              By accessing or using our website, you agree to the practices described in this Privacy Policy.
            </p>

            <h2 className="editorial-header" style={{ fontSize: '2rem', border: 'none', padding: 0, marginBottom: '1.5rem', marginTop: '3rem' }}>1. Information We Collect</h2>
            <p style={{ marginBottom: '1.5rem' }}>We may collect information including but not limited to:</p>
            
            <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.1rem', fontWeight: 600, color: 'var(--primary)', marginBottom: '0.5rem' }}>Personal Information</h3>
            <ul style={{ marginBottom: '1.5rem', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>Full Name</li>
              <li>Email Address</li>
              <li>Phone Number</li>
              <li>City, State, and Country</li>
              <li>Organization Name</li>
            </ul>

            <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.1rem', fontWeight: 600, color: 'var(--primary)', marginBottom: '0.5rem' }}>Professional & Engagement Information</h3>
            <ul style={{ marginBottom: '1.5rem', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>Volunteer Information</li>
              <li>Internship Application Information</li>
              <li>Donation Information</li>
              <li>Event Registration Information</li>
            </ul>

            <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.1rem', fontWeight: 600, color: 'var(--primary)', marginBottom: '0.5rem' }}>Technical Information</h3>
            <ul style={{ marginBottom: '3rem', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>IP Address</li>
              <li>Browser Type</li>
              <li>Device Information</li>
              <li>Website Usage Data</li>
              <li>Cookies and Analytics Information</li>
            </ul>

            <h2 className="editorial-header" style={{ fontSize: '2rem', border: 'none', padding: 0, marginBottom: '1.5rem', marginTop: '3rem' }}>2. How We Use Your Information</h2>
            <p style={{ marginBottom: '1.5rem' }}>Your information may be used to:</p>
            <ul style={{ marginBottom: '3rem', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>Process registrations and applications</li>
              <li>Facilitate volunteer and internship participation</li>
              <li>Respond to inquiries and requests</li>
              <li>Share updates regarding United First initiatives</li>
              <li>Manage events and programs</li>
              <li>Improve website performance and user experience</li>
              <li>Generate impact reports and analytics</li>
              <li>Comply with legal and regulatory obligations</li>
            </ul>

            <h2 className="editorial-header" style={{ fontSize: '2rem', border: 'none', padding: 0, marginBottom: '1.5rem', marginTop: '3rem' }}>3. Information Sharing</h2>
            <p style={{ marginBottom: '1.5rem', fontWeight: 600 }}>United First does not sell, rent, or trade personal information.</p>
            <p style={{ marginBottom: '1rem' }}>Information may be shared only:</p>
            <ul style={{ marginBottom: '3rem', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>With authorized implementation partners</li>
              <li>With service providers supporting operations</li>
              <li>When required by law or government authorities</li>
              <li>To protect legal rights, safety, and security</li>
              <li>With user consent</li>
            </ul>

            <h2 className="editorial-header" style={{ fontSize: '2rem', border: 'none', padding: 0, marginBottom: '1.5rem', marginTop: '3rem' }}>4. Data Security</h2>
            <p style={{ marginBottom: '1rem' }}>We implement reasonable technical and organizational measures to safeguard personal information against unauthorized access, misuse, alteration, or disclosure.</p>
            <p style={{ marginBottom: '3rem' }}>However, no online system can guarantee absolute security.</p>

            <h2 className="editorial-header" style={{ fontSize: '2rem', border: 'none', padding: 0, marginBottom: '1.5rem', marginTop: '3rem' }}>5. Cookies</h2>
            <p style={{ marginBottom: '1rem' }}>Our website may use cookies and analytics tools to improve functionality, measure performance, and enhance user experience.</p>
            <p style={{ marginBottom: '3rem' }}>Users may disable cookies through browser settings, although certain website features may not function properly.</p>

            <h2 className="editorial-header" style={{ fontSize: '2rem', border: 'none', padding: 0, marginBottom: '1.5rem', marginTop: '3rem' }}>6. Third-Party Links</h2>
            <p style={{ marginBottom: '1rem' }}>Our website may contain links to third-party websites.</p>
            <p style={{ marginBottom: '1rem' }}>United First is not responsible for the privacy practices, content, or policies of external websites.</p>
            <p style={{ marginBottom: '3rem' }}>Users should review the privacy policies of any external website they visit.</p>

            <h2 className="editorial-header" style={{ fontSize: '2rem', border: 'none', padding: 0, marginBottom: '1.5rem', marginTop: '3rem' }}>7. Children's Privacy</h2>
            <p style={{ marginBottom: '1rem' }}>Certain programs may involve students and youth participants.</p>
            <p style={{ marginBottom: '3rem' }}>Where required, information related to minors shall be collected with appropriate parental, guardian, institutional, or organizational consent.</p>

            <h2 className="editorial-header" style={{ fontSize: '2rem', border: 'none', padding: 0, marginBottom: '1.5rem', marginTop: '3rem' }}>8. Communication Preferences</h2>
            <p style={{ marginBottom: '3rem' }}>Users may opt out of promotional communications at any time by contacting us or following unsubscribe instructions provided in communications.</p>

            <h2 className="editorial-header" style={{ fontSize: '2rem', border: 'none', padding: 0, marginBottom: '1.5rem', marginTop: '3rem' }}>9. Updates to this Policy</h2>
            <p style={{ marginBottom: '1rem' }}>United First reserves the right to modify this Privacy Policy at any time.</p>
            <p style={{ marginBottom: '3rem' }}>Updated versions shall be published on this page with the revised effective date.</p>

            <h2 className="editorial-header" style={{ fontSize: '2rem', border: 'none', padding: 0, marginBottom: '1.5rem', marginTop: '3rem' }}>10. Contact Information</h2>
            <p style={{ marginBottom: '1.5rem' }}>For privacy-related questions or requests, please contact:</p>
            <div style={{ padding: '2.5rem', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-light)', marginBottom: '3rem', textAlign: 'center' }}>
              <p style={{ margin: 0, fontWeight: 600, fontFamily: 'var(--font-sans)', fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--primary)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>United First</p>
              <p style={{ margin: 0, marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>Ahmedabad, Gujarat, India</p>
              <p style={{ margin: 0, marginBottom: '0.5rem' }}><strong>Email:</strong> info@unitedfirst.in</p>
              <p style={{ margin: 0 }}><strong>Phone:</strong> +91 8511363376</p>
            </div>

            <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.25rem', textAlign: 'center', borderTop: '1px solid var(--border-light)', paddingTop: '3rem', marginTop: '4rem', color: 'var(--primary)' }}>
              By using this website, you acknowledge and agree to this Privacy Policy.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
