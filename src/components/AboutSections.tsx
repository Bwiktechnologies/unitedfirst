import React from 'react';

export const Vision = () => {
  return (
    <section className="section section-dark" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background Image Layer */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: "url('/2030.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.25, // Adjusted to keep the white text perfectly legible
          zIndex: 0
        }}
      />
      
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h2 className="editorial-header" style={{ color: 'var(--bg-base)', borderColor: 'rgba(255,255,255,0.2)' }}>Vision 2030</h2>
          <p className="article-text drop-cap" style={{ color: 'var(--bg-base)', textAlign: 'left', marginBottom: '3rem', fontSize: '1.125rem', lineHeight: 1.8 }}>
              By 2030, United First aims to impact 100 million lives, build India's largest SDG Internship Network, create over 10,000 community leaders, and collaborate with thousands of organizations. We seek to expand across every state of India and establish global chapters to accelerate progress towards the Sustainable Development Goals.
          </p>
          <div style={{ padding: '2.5rem 2rem', borderTop: '1px solid rgba(255,255,255,0.2)', borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
            <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '2rem', color: 'var(--bg-base)', margin: 0, fontWeight: 300 }}>
              "We are not building a project. We are building a movement."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="grid grid-cols-2 gap-12">
          <div>
            <h2 className="editorial-header">The World's Platform For Change</h2>
            <p className="article-text drop-cap" style={{ marginBottom: '1.5rem' }}>
              United First aims to become the world's platform for change. Millions of people are already working toward positive transformation in their communities. Our mission is to connect these efforts, amplify their impact, and create opportunities for collaboration at local, national, and global levels.
            </p>
            <p className="article-text">
              Implemented through Live to Inspire Charitable Trust, United First creates measurable impact through education, sustainability, social innovation, partnerships, and community engagement.
            </p>
          </div>

          <div style={{ borderLeft: '1px solid var(--border-light)', paddingLeft: '3rem' }}>
            <div style={{ marginBottom: '3rem' }}>
              <h3 className="editorial-header" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Our Vision</h3>
              <p className="article-text">
                To uplift humanity by creating a world where individuals, communities, institutions, and nations work together to build a sustainable, compassionate, equitable, and prosperous future.
              </p>
            </div>
            <div>
              <h3 className="editorial-header" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Our Mission</h3>
              <p className="article-text">
                To connect people and world leaders across geographical and cultural boundaries, enabling collective action that creates measurable impact and accelerates progress toward the United Nations Sustainable Development Goals 2030.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Founder = () => {
  return (
    <section className="section section-alt">
      <div className="container">
        <h2 className="editorial-header" style={{ textAlign: 'center', marginBottom: '4rem' }}>Meet Our Founder</h2>

        <div className="grid grid-cols-2 gap-12" style={{ alignItems: 'center', maxWidth: '1000px', margin: '0 auto' }}>
          {/* Left Text Side */}
          <div>
            <div style={{ marginBottom: '2rem' }}>
              <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.75rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>Sajan Shah</p>
              <p style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
                Memory Man of India • Motivational Speaker • Social Entrepreneur • philanthropist
              </p>
            </div>

            <p className="article-text drop-cap" style={{ marginBottom: '1.5rem' }}>
              For more than 16 years, Sajan Shah has inspired and empowered millions of students, parents, teachers, professionals, and communities across India.
            </p>
            <p className="article-text" style={{ marginBottom: '2rem' }}>
              Driven by a vision of collective progress, he founded United First to create a common platform where humanity can unite to solve society's greatest challenges and accelerate sustainable development. His philosophy is deeply rooted in the belief that human potential, when channeled collectively, is limitless.
            </p>
          </div>

          {/* Right Image Side */}
          <div style={{ position: 'relative' }}>
            <div style={{ backgroundColor: '#ffffff', padding: '1rem', boxShadow: '0 15px 35px rgba(0,0,0,0.06)', borderRadius: '4px', transform: 'rotate(1.5deg)' }}>
              <img
                src="/sajan sir.jpeg"
                alt="Sajan Shah - Founder"
                style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '2px', filter: 'grayscale(100%)' }}
              />
            </div>
            {/* Decorative element */}
            <div style={{ position: 'absolute', bottom: '-20px', left: '-20px', width: '100px', height: '100px', borderBottom: '2px solid var(--accent)', borderLeft: '2px solid var(--accent)', zIndex: -1 }}></div>
          </div>
        </div>

        <div style={{ textAlign: 'center', padding: '4rem 0 0', marginTop: '4rem', borderTop: '1px solid var(--border-light)', maxWidth: '800px', margin: '4rem auto 0' }}>
          <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '2rem', color: 'var(--primary)', margin: 0 }}>
            "When humanity unites, impossible becomes achievable."
          </p>
        </div>
      </div>
    </section>
  );
};

export const WhyUnited = () => {
  return (
    <section className="section">
      <div className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h2 className="editorial-header" style={{ display: 'inline-block' }}>Why United First</h2>

          <p className="article-text" style={{ fontSize: '1.5rem', fontFamily: 'var(--font-serif)', fontStyle: 'italic', marginBottom: '3rem' }}>
            United First is more than an organization. It is a movement.
          </p>

          <ul style={{ listStyle: 'none', padding: 0, margin: 0, textAlign: 'left' }}>
            {[
              "A movement that transforms people into changemakers.",
              "A movement that transforms responsibility into action.",
              "A movement that transforms hope into measurable impact."
            ].map((text, i) => (
              <li key={i} style={{ padding: '1.5rem 0', borderTop: '1px solid var(--border-light)', fontSize: '1.25rem', color: 'var(--text-secondary)' }}>
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export const ReelsSection = () => {
  const reels = [
    "DGNWNOJznU9",
    "C8LzM_8JJDB",
    "C7TFMy3pQBt",
    "C5JBa56JGgQ",
    "C4BHKlZth7H"
  ];
  
  // Duplicate for seamless infinite loop
  const seamlessReels = [...reels, ...reels, ...reels];
  
  const [activeReel, setActiveReel] = React.useState<number | null>(null);

  return (
    <section className="section section-alt">
      <div style={{ maxWidth: '100%', overflow: 'hidden' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 className="editorial-header" style={{ display: 'inline-block' }}>Social Impact Highlights</h2>
        </div>
        
        <div className="marquee-container" style={{ paddingBottom: '2rem' }}>
          <div className="marquee-track" style={{ gap: '1.5rem', animationDuration: '60s' }}>
            {seamlessReels.map((id, index) => (
              <div 
                key={`${id}-${index}`} 
                style={{ 
                  position: 'relative', 
                  width: '320px', 
                  minWidth: '320px',
                  height: '540px',
                  flexShrink: 0,
                  borderRadius: '8px',
                  overflow: 'hidden',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                }}
                onClick={() => setActiveReel(index)}
              >
                <iframe
                  src={`https://www.instagram.com/p/${id}/embed`}
                  width="320"
                  height="540"
                  frameBorder="0"
                  scrolling="no"
                  allowTransparency={true}
                  style={{
                    filter: activeReel === index ? 'none' : 'grayscale(100%)',
                    transition: 'filter 0.3s ease',
                    pointerEvents: activeReel === index ? 'auto' : 'none',
                    border: 'none',
                    overflow: 'hidden'
                  }}
                />
                {activeReel !== index && (
                  <div style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    background: 'rgba(0,0,0,0.2)',
                    cursor: 'pointer',
                    zIndex: 10
                  }}>
                    <div style={{ width: '60px', height: '60px', background: 'rgba(0,0,0,0.7)', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', backdropFilter: 'blur(4px)' }}>
                      <div style={{ width: 0, height: 0, borderTop: '12px solid transparent', borderBottom: '12px solid transparent', borderLeft: '18px solid white', marginLeft: '6px' }} />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
