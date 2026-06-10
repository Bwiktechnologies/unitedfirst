import React from 'react';

const TermsOfUse = () => {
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
              Terms & Conditions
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
              These Terms & Conditions govern access to and use of the United First website, programs, initiatives, events, internships, volunteer opportunities, and related services.
            </p>
            <p style={{ marginBottom: '3rem' }}>
              By accessing or using this website, you agree to comply with these Terms & Conditions.
            </p>

            <h2 className="editorial-header" style={{ fontSize: '2rem', border: 'none', padding: 0, marginBottom: '1.5rem', marginTop: '3rem' }}>1. Acceptance of Terms</h2>
            <p style={{ marginBottom: '1rem' }}>By accessing this website, you agree to be legally bound by these Terms & Conditions and all applicable laws and regulations.</p>
            <p style={{ marginBottom: '3rem' }}>If you do not agree, please discontinue use of the website.</p>

            <h2 className="editorial-header" style={{ fontSize: '2rem', border: 'none', padding: 0, marginBottom: '1.5rem', marginTop: '3rem' }}>2. About United First</h2>
            <p style={{ marginBottom: '1rem' }}>United First is a global social impact movement dedicated to accelerating progress toward the United Nations Sustainable Development Goals (SDGs) 2030 through education, partnerships, sustainability initiatives, leadership development, volunteer engagement, and community impact programs.</p>
            <p style={{ marginBottom: '3rem' }}>Implementation and execution may be carried out through authorized partners, including Live to Inspire Charitable Trust.</p>

            <h2 className="editorial-header" style={{ fontSize: '2rem', border: 'none', padding: 0, marginBottom: '1.5rem', marginTop: '3rem' }}>3. Website Usage</h2>
            <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.1rem', fontWeight: 600, color: 'var(--primary)', marginBottom: '0.5rem' }}>Users agree to:</h3>
            <ul style={{ marginBottom: '1.5rem', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>Use the website lawfully and responsibly</li>
              <li>Provide accurate information when submitting forms</li>
              <li>Respect intellectual property rights</li>
              <li>Avoid activities that disrupt website functionality</li>
              <li>Refrain from unauthorized access attempts</li>
            </ul>

            <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.1rem', fontWeight: 600, color: 'var(--primary)', marginBottom: '0.5rem' }}>Users must not:</h3>
            <ul style={{ marginBottom: '3rem', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>Upload harmful content</li>
              <li>Engage in fraudulent activity</li>
              <li>Misrepresent their identity</li>
              <li>Use website content for unlawful purposes</li>
            </ul>

            <h2 className="editorial-header" style={{ fontSize: '2rem', border: 'none', padding: 0, marginBottom: '1.5rem', marginTop: '3rem' }}>4. Intellectual Property</h2>
            <p style={{ marginBottom: '1rem' }}>All website content including text, graphics, logos, designs, videos, images, publications, reports, and branding materials are owned by or licensed to United First unless otherwise stated.</p>
            <p style={{ marginBottom: '3rem' }}>Unauthorized copying, distribution, modification, reproduction, or commercial use is prohibited without prior written permission.</p>

            <h2 className="editorial-header" style={{ fontSize: '2rem', border: 'none', padding: 0, marginBottom: '1.5rem', marginTop: '3rem' }}>5. Volunteer Participation</h2>
            <p style={{ marginBottom: '1rem' }}>Volunteer participation is voluntary.</p>
            <p style={{ marginBottom: '3rem' }}>United First reserves the right to approve, reject, suspend, or terminate volunteer participation where necessary to protect organizational values, safety, operations, or community interests.</p>

            <h2 className="editorial-header" style={{ fontSize: '2rem', border: 'none', padding: 0, marginBottom: '1.5rem', marginTop: '3rem' }}>6. Internship Programs</h2>
            <p style={{ marginBottom: '1rem' }}>Participation in internships does not guarantee employment, financial compensation, certification, recommendation, placement, or future opportunities unless explicitly stated.</p>
            <p style={{ marginBottom: '3rem' }}>Specific internship guidelines may apply separately.</p>

            <h2 className="editorial-header" style={{ fontSize: '2rem', border: 'none', padding: 0, marginBottom: '1.5rem', marginTop: '3rem' }}>7. Donations</h2>
            <p style={{ marginBottom: '1rem' }}>Donations made through Live to Inspire Charitable Trust, the official implementation partner associated with United First, are voluntary contributions made in support of charitable, educational, social impact, sustainability, and community development initiatives.</p>
            <p style={{ marginBottom: '1rem' }}>Unless otherwise required under applicable law.</p>
            <p style={{ marginBottom: '1rem' }}>Official donation receipts and applicable tax benefit documentation shall be issued by Live to Inspire Charitable Trust in accordance with prevailing legal and regulatory requirements.</p>
            <p style={{ marginBottom: '3rem' }}>United First serves as a platform for awareness, engagement, and impact creation, while all donations are processed, managed, and utilized by Live to Inspire Charitable Trust for approved charitable purposes.</p>

            <h2 className="editorial-header" style={{ fontSize: '2rem', border: 'none', padding: 0, marginBottom: '1.5rem', marginTop: '3rem' }}>8. Event Participation</h2>
            <p style={{ marginBottom: '1rem' }}>Participation in events, conferences, webinars, festivals, and related activities may be subject to separate registration requirements and event-specific guidelines.</p>
            <p style={{ marginBottom: '3rem' }}>United First reserves the right to modify schedules, speakers, venues, formats, or event details without prior notice.</p>

            <h2 className="editorial-header" style={{ fontSize: '2rem', border: 'none', padding: 0, marginBottom: '1.5rem', marginTop: '3rem' }}>9. Limitation of Liability</h2>
            <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.1rem', fontWeight: 600, color: 'var(--primary)', marginBottom: '0.5rem' }}>United First shall not be liable for:</h3>
            <ul style={{ marginBottom: '1.5rem', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>Indirect losses</li>
              <li>Consequential damages</li>
              <li>Data loss</li>
              <li>Service interruptions</li>
              <li>Website downtime</li>
              <li>Technical issues beyond reasonable control</li>
            </ul>
            <p style={{ marginBottom: '3rem' }}>Users access and use the website at their own risk.</p>

            <h2 className="editorial-header" style={{ fontSize: '2rem', border: 'none', padding: 0, marginBottom: '1.5rem', marginTop: '3rem' }}>10. Third-Party Services</h2>
            <p style={{ marginBottom: '1rem' }}>The website may include links, integrations, payment gateways, or services provided by third parties.</p>
            <p style={{ marginBottom: '3rem' }}>United First is not responsible for the content, policies, practices, or availability of third-party services.</p>

            <h2 className="editorial-header" style={{ fontSize: '2rem', border: 'none', padding: 0, marginBottom: '1.5rem', marginTop: '3rem' }}>11. Media Consent</h2>
            <p style={{ marginBottom: '3rem' }}>By participating in United First programs, events, campaigns, internships, or volunteer activities, participants may be photographed, filmed, or recorded for educational, promotional, reporting, or impact documentation purposes unless otherwise prohibited by law.</p>

            <h2 className="editorial-header" style={{ fontSize: '2rem', border: 'none', padding: 0, marginBottom: '1.5rem', marginTop: '3rem' }}>12. Modifications</h2>
            <p style={{ marginBottom: '3rem' }}>United First reserves the right to modify, suspend, discontinue, or update any part of the website, programs, initiatives, or these Terms & Conditions at any time without prior notice.</p>

            <h2 className="editorial-header" style={{ fontSize: '2rem', border: 'none', padding: 0, marginBottom: '1.5rem', marginTop: '3rem' }}>13. Governing Law</h2>
            <p style={{ marginBottom: '1rem' }}>These Terms & Conditions shall be governed by and interpreted in accordance with the laws of India.</p>
            <p style={{ marginBottom: '3rem' }}>Any disputes arising from the use of this website shall be subject to the jurisdiction of courts located in Ahmedabad, Gujarat, India.</p>

            <h2 className="editorial-header" style={{ fontSize: '2rem', border: 'none', padding: 0, marginBottom: '1.5rem', marginTop: '3rem' }}>14. Contact Information</h2>
            <p style={{ marginBottom: '1.5rem' }}>For questions regarding these Terms & Conditions, please contact:</p>
            <div style={{ padding: '2.5rem', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-light)', marginBottom: '3rem', textAlign: 'center' }}>
              <p style={{ margin: 0, fontWeight: 600, fontFamily: 'var(--font-sans)', fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--primary)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>United First</p>
              <p style={{ margin: 0, marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>Ahmedabad, Gujarat, India</p>
              <p style={{ margin: 0, marginBottom: '0.5rem' }}><strong>Email:</strong> info@unitedfirst.in</p>
              <p style={{ margin: 0 }}><strong>Phone:</strong> +91 8511363376</p>
            </div>

            <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.25rem', textAlign: 'center', borderTop: '1px solid var(--border-light)', paddingTop: '3rem', marginTop: '4rem', color: 'var(--primary)' }}>
              By accessing or using this website, you acknowledge that you have read, understood, and agreed to these Terms & Conditions.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsOfUse;
