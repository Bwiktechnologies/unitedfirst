import React from 'react';
import { Link } from 'react-router-dom';

export const Contribution = () => {
  const contributions = [
    {
      title: 'Season Of Learning',
      desc: 'Empowering students, teachers, and parents through education, confidence building, emotional intelligence, leadership development, and life skills.',
      stat: '8+ Million Lives Impacted'
    },
    {
      title: 'Social Internship For SDGs',
      desc: 'A large-scale internship initiative empowering students to develop real-world skills while contributing toward global impact aligned with the Sustainable Development Goals.',
      stat: '2,300+ Students Annually'
    },
    {
      title: 'CSR Transformation',
      desc: 'Helping organizations convert CSR commitments into meaningful and measurable community impact through education, sustainability, awareness, and social development.',
      stat: '168+ Corporate Partnerships'
    },
    {
      title: 'ESG For Tomorrow',
      desc: 'Supporting organizations in building ethical, sustainable, and measurable ESG initiatives aligned with global sustainability frameworks.',
      stat: '73+ ESG Collaborations'
    }
  ];

  return (
    <section id="report" className="section section-alt">
      <div className="container" style={{ maxWidth: '900px' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '2.75rem', fontWeight: 400, color: 'var(--primary)', margin: 0 }}>
            Measurable Impact
          </h2>
        </div>
        
        <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '2rem', marginBottom: '3rem' }}>
          <p className="article-text drop-cap" style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto', fontSize: '1.05rem', lineHeight: 1.8 }}>
            Every initiative undertaken through United First contributes toward building stronger communities and accelerating progress toward the Sustainable Development Goals. This is the tangible evidence of a movement in motion.
          </p>
        </div>
        
        <div className="grid grid-cols-2 gap-12" style={{ borderTop: '1px solid var(--border-light)', paddingTop: '3rem', marginBottom: '4rem' }}>
          {contributions.map((item, i) => (
            <div key={i} style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '2rem' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.5rem', fontWeight: 400, color: 'var(--primary)', marginBottom: '1.25rem' }}>
                {item.title}
              </h3>
              <p className="article-text" style={{ marginBottom: '1.5rem', minHeight: '80px' }}>{item.desc}</p>
              <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--text-primary)', fontWeight: 600, margin: 0 }}>
                — {item.stat.split('+')[0]}<em>+</em>{item.stat.split('+')[1]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const SDGCommitment = () => {
  return (
    <section className="section" style={{ borderTop: '1px solid var(--border-light)', backgroundColor: 'var(--bg-surface)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
          <h3 className="editorial-header" style={{ fontSize: '2rem' }}>The SDG Commitment</h3>
          <p className="article-text" style={{ marginBottom: '2rem' }}>
            Addressing No Poverty, Zero Hunger, Good Health, Quality Education, Gender Equality, Economic Growth, Reduced Inequalities, Sustainable Cities, Climate Action, Peace & Justice, and Partnerships.
          </p>
          <a href="/Live to Inspire.pdf" download="Live_to_Inspire_Report.pdf" className="btn btn-outline" style={{ marginTop: '1rem', display: 'inline-block' }}>
            Download Contribution Report
          </a>
        </div>
      </div>
    </section>
  );
};

export const CaseStudies = () => {
  const studies = [
    {
      title: "5 Million Plantable Pencils",
      desc: "5 Million Opportunities to Change India's Future. What if a simple pencil could become a tool for climate action?",
      linkText: "Read Full Story",
      link: "/story/plantable-pencils"
    },
    {
      title: "15 Million Lives Impacted. Season of Learning",
      desc: "One Mission: Preparing India for 2030 through neuroscience-based education and social transformation.",
      linkText: "Read Full Story",
      link: "/story/season-of-learning"
    },
    {
      title: "50,000 UV Protection Glasses",
      desc: "How Live to Inspire Charitable Trust Is Supporting India's Frontline Sanitation Workers.",
      linkText: "Read Full Story",
      link: "/story/uv-protection-glasses"
    }
  ];

  return (
    <section className="section" style={{ backgroundColor: 'var(--bg-base)', borderTop: '1px solid var(--border-light)' }}>
      <div className="container">
        <div style={{ marginBottom: '4rem' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.15em', display: 'block', marginBottom: '1rem' }}>
            Impact Stories
          </span>
          <h2 className="editorial-header" style={{ borderBottom: 'none', paddingBottom: 0, marginBottom: 0 }}>Case Studies</h2>
        </div>
        
        <div className="grid grid-cols-3 gap-8">
          {studies.map((study, i) => (
            <div key={i} style={{ 
              backgroundColor: 'var(--bg-surface)', 
              borderRadius: '16px', 
              padding: '2.5rem',
              boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
              border: '1px solid var(--border-light)',
              display: 'flex',
              flexDirection: 'column',
              height: '100%',
              transition: 'transform 0.3s ease'
            }}>
              <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.75rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '1.5rem', fontStyle: 'normal', lineHeight: 1.2, textTransform: 'uppercase' }}>
                {study.title}
              </h3>
              <p className="article-text" style={{ fontSize: '1.05rem', marginBottom: '2rem', flexGrow: 1 }}>
                {study.desc}
              </p>
              <Link to={study.link} style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', fontWeight: 700, color: 'var(--primary)', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {study.linkText} <span>&rarr;</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const PartnershipModels = () => {
  const models = [
    {
      type: "School Partners",
      title: "Academic",
      desc: "Neuroscience-backed workshops and student development programs.",
      highlight: false,
      href: "/volunteer#esg"
    },
    {
      type: "CSR Partners",
      title: "Corporate",
      desc: "Employee engagement and dedicated CSR initiatives.",
      highlight: false,
      href: "/volunteer#csr"
    },
    {
      type: "NGO Partners",
      title: "Social Organization",
      desc: "Collaborations for large-scale social welfare and advocacy.",
      highlight: true,
      href: "/volunteer#volunteer"
    }
  ];

  return (
    <section className="section" style={{ backgroundColor: 'var(--bg-surface)', borderTop: '1px solid var(--border-light)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.15em', display: 'block', marginBottom: '1rem' }}>
            Collaborations
          </span>
          <h2 className="editorial-header" style={{ borderBottom: 'none', paddingBottom: 0, marginBottom: '1rem', display: 'inline-block' }}>Partnership Models</h2>
          <p className="article-text" style={{ fontStyle: 'italic', color: 'var(--text-secondary)' }}>
            We work with schools, corporations, and NGOs to scale our social impact globally.
          </p>
        </div>
        
        <div className="grid grid-cols-3 gap-6">
          {models.map((model, i) => (
            <div key={i} style={{ 
              backgroundColor: model.highlight ? 'var(--primary)' : 'var(--bg-base)', 
              borderRadius: '24px', 
              padding: '3rem 2rem',
              border: model.highlight ? 'none' : '1px solid var(--border-light)',
              display: 'flex',
              flexDirection: 'column',
              transition: 'transform 0.3s ease'
            }}>
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', fontWeight: 700, color: model.highlight ? 'rgba(255,255,255,0.7)' : 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '1rem' }}>
                {model.type}
              </span>
              <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '2rem', fontWeight: 700, color: model.highlight ? '#ffffff' : 'var(--primary)', marginBottom: '1.5rem', fontStyle: 'normal' }}>
                {model.title}
              </h3>
              <p className="article-text" style={{ fontSize: '1.1rem', color: model.highlight ? 'rgba(255,255,255,0.9)' : 'var(--text-secondary)', marginBottom: '3rem', flexGrow: 1 }}>
                {model.desc}
              </p>
              <a href={model.href} style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', fontWeight: 700, color: model.highlight ? '#ffffff' : 'var(--primary)', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'inline-block', borderBottom: `2px solid ${model.highlight ? '#ffffff' : 'var(--primary)'}`, paddingBottom: '0.25rem', width: 'max-content' }}>
                Partner With Us
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const WhyWeContribute = () => {
  return (
    <section className="section" style={{ backgroundColor: 'var(--bg-base)', borderTop: '1px solid var(--border-light)', overflow: 'hidden' }}>
      <div className="container">
        <div className="grid grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Image */}
          <div style={{ position: 'relative' }}>
            <div style={{ borderRadius: '24px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
              <img 
                src="/about 3.jpeg" 
                alt="Sajan Shah Speaking" 
                style={{ width: '100%', height: 'auto', display: 'block', filter: 'grayscale(100%)' }} 
              />
            </div>
            
            {/* Overlay Badge */}
            <div style={{ 
              position: 'absolute', 
              bottom: '-20px', 
              right: '-20px', 
              backgroundColor: 'var(--primary)', 
              color: '#ffffff', 
              padding: '1.5rem 2rem', 
              borderRadius: '16px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
              zIndex: 10
            }}>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontStyle: 'italic', margin: 0, fontWeight: 600 }}>
                "Real education is giving back."
              </p>
            </div>
          </div>
          
          {/* Right Column - Text */}
          <div className="mobile-no-pl mobile-mt-2" style={{ paddingLeft: '2rem' }}>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.15em', display: 'block', marginBottom: '1rem' }}>
              Leadership Philosophy
            </span>
            <h2 className="editorial-header" style={{ borderBottom: 'none', paddingBottom: 0, marginBottom: '2rem', fontStyle: 'normal', fontWeight: 800, textTransform: 'uppercase', lineHeight: 1 }}>
              Why We <br/>Contribute
            </h2>
            
            <div style={{ borderLeft: '3px solid var(--primary)', paddingLeft: '1.5rem', marginBottom: '2.5rem' }}>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', fontStyle: 'italic', color: 'var(--text-primary)', lineHeight: 1.6, margin: 0 }}>
                "Social responsibility is not an option; it's a debt we owe to the future. Our contribution model, aligned with the UNSDG 2030 India vision, is built on three pillars: Neuroscience, Sustainable Education, and Global Empowerment."
              </p>
            </div>
            
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 3rem 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                "Pillar 1: Data-Driven Cognitive Empowerment",
                "Pillar 2: Environmental Awareness through Learning",
                "Pillar 3: Grassroots Level Institutional Training"
              ].map((pillar, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                  <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--primary)' }}></span>
                  {pillar}
                </li>
              ))}
            </ul>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', cursor: 'pointer' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-light)', display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
                <div style={{ width: 0, height: 0, borderTop: '8px solid transparent', borderLeft: '12px solid var(--primary)', borderBottom: '8px solid transparent', marginLeft: '4px' }}></div>
              </div>
              <div>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block' }}>Watch Leadership Message</span>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Sajan Shah - Founder</span>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export const SupportiveOrganizations = () => {
  return (
    <section id="ambassadors" className="section" style={{ padding: '4rem 0', backgroundColor: 'var(--bg-base)' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2 className="editorial-header" style={{ display: 'inline-block', borderBottom: 'none', paddingBottom: 0, marginBottom: 0 }}>
          Our Supportive Organizations
        </h2>
      </div>
      <div style={{ width: '100%', overflow: 'hidden' }}>
        <img 
          src="/CONTRIBUTIONS LOGO.png" 
          alt="Supportive Organizations" 
          style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'contain' }} 
        />
      </div>
    </section>
  );
};

export const InTheNews = () => {
  const articles = [
    {
      source: "TRIBUNE INDIA",
      title: "Sajan Shah's Visionary Leadership Empowers the Future of India's Yout...",
      desc: "Sajan Shah, known as the 'Memory Man of India,' led a transformative 2-day workshop at Tata Chemicals' Mithapur aimed at...",
      link: "https://www.tribuneindia.com/news/business/sajan-shahs-visionary-leadership-empowers-the-future-of-indias-youth-at-tata-chemicals/amp",
      img: "https://www.tribuneindia.com/sortd-service/imaginary/v22-01/jpg/large/high?url=dGhldHJpYnVuZS1zb3J0ZC1wcm8tcHJvZC1zb3J0ZC9tZWRpYWZiZWM4ZGMwLWQ0OWUtMTFlZi1hNTlkLWM5MTkxMTVjNDM0NC5qcGc="
    },
    {
      source: "BUSINESS STANDARD",
      title: "Sajan Shah Ventures into Public Relations to Bridge Gap Between...",
      desc: "India's renowned motivational speaker Sajan Shah launches a new platform to manage corporate communication and PR,...",
      link: "https://www.business-standard.com/amp/content/press-releases-ani/india-s-leading-motivational-speaker-sajan-shah-ventures-into-the-field-of-public-relations-to-bridge-gap-between-brands-and-communication-121103000981_1.html",
      img: "https://bsmedia.business-standard.com/_media/bs/img/article/2021-10/30/full/20211030154239.jpg?im=FeatureCrop,size=(400,225)"
    },
    {
      source: "ONEINDIA",
      title: "Youth Peace Ambassador Sajan Shah Becomes a Torchbearer for Millions",
      desc: "Sajan Shah, Youth Peace Ambassador and TEDx Speaker, inspires millions through leadership, memory training, and SDG-...",
      link: "https://www.oneindia.com/india/youth-peace-ambassador-sajan-shah-becomes-a-torchbearer-for-millions-3315148.html",
      img: "https://imagesvs.oneindia.com/webp/img/2021/09/sajan-shah-1632464780.jpg"
    },
    {
      source: "ANI NEWS",
      title: "Janmejay Patel-Led Youth Initiatives Expand Through Strategic Social...",
      desc: "Youth-led social impact initiatives expand through collaborations with Live to Inspire Charitable Trust, SRK Foundation, and Saja...",
      link: "https://www.aninews.in/news/business/janmejay-patel-led-youth-initiatives-expand-through-strategic-social-impact-partnerships20260218174718/",
      img: "https://d3lzcn6mbbadaf.cloudfront.net/media/details/ANI-20260218120346.jpg"
    }
  ];

  return (
    <section className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p style={{ fontFamily: 'var(--font-sans)', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.875rem', marginBottom: '1rem', color: 'var(--text-muted)' }}>
            Media Coverage
          </p>
          <h2 className="editorial-header" style={{ display: 'inline-block' }}>In the News</h2>
          <p className="article-text">
            Featured articles highlighting our initiatives and impact across India.
          </p>
        </div>

        <div className="grid grid-cols-4 gap-6">
          {articles.map((article, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-surface)' }}>
              {/* Cover Image */}
              <div style={{ width: '100%', height: '200px', backgroundColor: 'var(--bg-alt)', borderBottom: '1px solid var(--border-light)', overflow: 'hidden' }}>
                <img src={article.img} alt={article.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <p style={{ fontFamily: 'var(--font-sans)', color: 'var(--accent)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.05em', marginBottom: '1rem' }}>
                  📄 {article.source}
                </p>
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--primary)', marginBottom: '1rem', lineHeight: 1.4, fontStyle: 'italic' }}>
                  {article.title}
                </h4>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6, flexGrow: 1 }}>
                  {article.desc}
                </p>
                
                <a href={article.link} target="_blank" rel="noopener noreferrer" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--primary)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
                  Read More <span>↗</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Volunteer = () => {
  return (
    <section id="volunteer" className="section section-dark" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background Image Layer */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: "url('/Volunteer.jpeg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.35, // Ensures text remains highly legible
          zIndex: 0
        }}
      />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
          <h2 className="editorial-header" style={{ color: 'var(--bg-base)', borderColor: 'rgba(255,255,255,0.2)' }}>The Call To Volunteer</h2>
          <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.75rem', color: 'var(--bg-base)', marginBottom: '2.5rem' }}>
            "Be the reason someone's tomorrow is better."
          </p>
          <p className="article-text drop-cap" style={{ color: 'var(--bg-base)', textAlign: 'left', marginBottom: '1.5rem' }}>
            Every great movement is powered by ordinary people who choose to create extraordinary impact. The true strength of United First lies in the hands of those willing to serve.
          </p>
          <p className="article-text" style={{ color: 'rgba(255,255,255,0.85)', textAlign: 'left', marginBottom: '3rem' }}>
            Join United First as a volunteer and contribute your time, talent, skills, and passion toward building a better future. Whether you are a student, teacher, professional, entrepreneur, or retiree, there is a place for you in this story.
          </p>
          <button className="btn btn-outline" style={{ borderColor: 'var(--bg-base)', color: 'var(--bg-base)', padding: '1rem 3rem' }}>
            Join The Movement
          </button>
        </div>
      </div>
    </section>
  );
};

export const Festival = () => {
  const stageImages = [
    "/Live from the Stage/2.jpeg",
    "/Live from the Stage/3.jpeg",
    "/Live from the Stage/4.png",
    "/Live from the Stage/8.jpeg",
    "/Live from the Stage/10.png",
    "/Live from the Stage/11.png",
    "/Live from the Stage/12.jpeg",
    "/Live from the Stage/Autographs sir.jpeg"
  ];
  
  const seamlessImages = [...stageImages, ...stageImages];

  return (
    <section id="festival" className="section">
      <div className="container" style={{ maxWidth: '100%', overflow: 'hidden', padding: 0 }}>
        <div className="grid grid-cols-2 gap-12" style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 2rem' }}>
          <div>
            <p style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              Coming January 2027 • Ahmedabad, India
            </p>
            <h2 className="editorial-header">United First Festival</h2>
            <p className="article-text drop-cap" style={{ marginBottom: '1.5rem' }}>
              A historic movement is about to begin. The United First Festival is envisioned as one of the world's largest humanitarian gatherings, bringing together world leaders, visionaries, educators, innovators, entrepreneurs, policymakers, youth leaders, corporations, NGOs, artists, and changemakers on one stage.
            </p>
            <p className="article-text" style={{ marginBottom: '2rem' }}>
              This is not just a festival. This is a celebration of humanity. A platform for inspiration. A catalyst for collaboration. A movement for impact.
            </p>
            {/* <button className="btn btn-primary">
              Receive Festival Updates
            </button> */}
          </div>
          
          <div style={{ borderLeft: '1px solid var(--border-light)', paddingLeft: '3rem' }}>
            <h3 className="editorial-header" style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>Festival Pillars</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {[
                "Global Leadership & Vision",
                "Inspirational Talks",
                "Social Impact Initiatives", 
                "Youth Leadership Development",
                "SDG Innovation & Action",
                "Cultural Experiences"
              ].map((item, i) => (
                <li key={i} style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '1rem', fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--text-primary)' }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{ marginTop: '8rem', padding: '0 2rem', maxWidth: '1000px', margin: '8rem auto 0', textAlign: 'center' }}>
          <h3 className="editorial-header" style={{ fontSize: '2.5rem', marginBottom: '4rem', display: 'inline-block' }}>Live From The Stage</h3>
        </div>
        
        <div className="marquee-container" style={{ paddingBottom: '2rem' }}>
          <div className="marquee-track" style={{ gap: '1.5rem', animationDuration: '60s' }}>
            {seamlessImages.map((src, index) => (
              <div key={index} style={{
                width: '400px',
                height: '260px',
                flexShrink: 0,
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                cursor: 'pointer'
              }}>
                <img 
                  src={encodeURI(src)} 
                  alt={`Stage moment ${index + 1}`} 
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover', 
                    filter: 'grayscale(100%)',
                    transition: 'filter 0.5s ease, transform 0.5s ease'
                  }} 
                  onMouseEnter={(e) => { e.currentTarget.style.filter = 'grayscale(0%)'; e.currentTarget.style.transform = 'scale(1.05)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.filter = 'grayscale(100%)'; e.currentTarget.style.transform = 'scale(1)'; }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export const Contact = () => {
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
          backgroundImage: "url('/Contact.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.35, // Ensures text remains highly legible against dark bg
          zIndex: 0
        }}
      />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className="editorial-header" style={{ display: 'inline-block', color: 'var(--bg-base)', borderColor: 'rgba(255,255,255,0.2)' }}>Correspond With Us</h2>
          <p className="article-text" style={{ color: 'rgba(255,255,255,0.85)' }}>
            Whether you wish to volunteer, partner, collaborate, sponsor, donate, participate, or learn more about our initiatives, our doors are always open.
          </p>
        </div>
        
        <div className="grid grid-cols-3 gap-8" style={{ borderTop: '1px solid rgba(255,255,255,0.2)', borderBottom: '1px solid rgba(255,255,255,0.2)', padding: '3rem 0' }}>
          <div style={{ textAlign: 'center' }}>
            <h3 className="editorial-header" style={{ fontSize: '1.5rem', border: 'none', marginBottom: '1rem', color: 'var(--bg-base)' }}>Headquarter</h3>
            <p className="article-text" style={{ margin: 0, color: 'rgba(255,255,255,0.85)' }}>8, Deepawali complex, Near income tax cross road, Ashram Rd, opp. Old High Court Road, Ahmedabad, Gujarat 380009</p>
          </div>
          
          <div className="mobile-no-borders mobile-mt-2" style={{ textAlign: 'center', borderLeft: '1px solid rgba(255,255,255,0.2)', borderRight: '1px solid rgba(255,255,255,0.2)' }}>
            <h3 className="editorial-header" style={{ fontSize: '1.5rem', border: 'none', marginBottom: '1rem', color: 'var(--bg-base)' }}>Direct Line</h3>
            <p className="article-text" style={{ margin: 0, color: 'rgba(255,255,255,0.85)' }}>+91 8511363376</p>
            <p className="article-text" style={{ margin: 0, color: 'rgba(255,255,255,0.85)' }}>+63 9959137535</p>
            <p className="article-text" style={{ margin: 0, color: 'rgba(255,255,255,0.85)' }}>+91 9274839916</p>
            <p className="article-text" style={{ margin: 0, color: 'rgba(255,255,255,0.85)' }}>+91 9274859916</p>
            <p className="article-text" style={{ margin: 0, color: 'rgba(255,255,255,0.85)' }}>+91 9274849916</p>
          </div>
          
          <div style={{ textAlign: 'center' }}>
            <h3 className="editorial-header" style={{ fontSize: '1.5rem', border: 'none', marginBottom: '1rem', color: 'var(--bg-base)' }}>Electronic Mail</h3>
            <p className="article-text" style={{ margin: 0, color: 'rgba(255,255,255,0.85)' }}>info@unitedfirst.in</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export const CSRPartnerships = () => {
  return (
    <section id="csr" className="section section-dark" style={{ position: 'relative', overflow: 'hidden', padding: '6rem 0' }}>
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: "url('/CSR.jpeg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.35,
          zIndex: 0
        }}
      />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h2 className="editorial-header" style={{ color: 'var(--bg-base)', borderColor: 'rgba(255,255,255,0.2)' }}>CSR-Driven Corporate Partnerships</h2>
          <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.75rem', color: 'var(--bg-base)', marginBottom: '2.5rem' }}>
            Transform Responsibility Into Lasting Impact
          </p>
          
          <div style={{ textAlign: 'left' }}>
            <p className="article-text drop-cap" style={{ color: 'var(--bg-base)', marginBottom: '1.5rem' }}>
              The most successful companies don't just build businesses. They build stronger communities.
            </p>
            <p className="article-text" style={{ color: 'rgba(255,255,255,0.85)', marginBottom: '1.5rem' }}>
              Partner with United First to transform your CSR commitments into meaningful, measurable, and sustainable impact aligned with the United Nations Sustainable Development Goals 2030.
            </p>
            <p className="article-text" style={{ color: 'rgba(255,255,255,0.85)', marginBottom: '1.5rem' }}>
              Together, we can create initiatives that empower lives, strengthen communities, and leave a legacy that extends far beyond compliance.
            </p>
            <p className="article-text" style={{ color: 'rgba(255,255,255,0.85)', marginBottom: '3rem' }}>
              Whether you are a startup, SME, or multinational corporation, there is an opportunity to create change through partnership.
            </p>
          </div>
          
          <a href="https://forms.gle/xd2iQYnz83PZtmKV8" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ borderColor: 'var(--bg-base)', color: 'var(--bg-base)', padding: '1rem 3rem', display: 'inline-block', textDecoration: 'none' }}>
            Become A CSR Partner
          </a>
        </div>
      </div>
    </section>
  );
};

export const ESGCollaborations = () => {
  return (
    <section id="esg" className="section section-dark" style={{ position: 'relative', overflow: 'hidden', padding: '6rem 0' }}>
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: "url('/ESG.jpeg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.35,
          zIndex: 0
        }}
      />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h2 className="editorial-header" style={{ color: 'var(--bg-base)', borderColor: 'rgba(255,255,255,0.2)' }}>ESG Collaborations</h2>
          <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.75rem', color: 'var(--bg-base)', marginBottom: '2.5rem' }}>
            Build A Sustainable Future That Matters
          </p>
          
          <div style={{ textAlign: 'left' }}>
            <p className="article-text drop-cap" style={{ color: 'var(--bg-base)', marginBottom: '1.5rem' }}>
              Tomorrow's leaders are organizations that create value not only for business, but for society and the planet.
            </p>
            <p className="article-text" style={{ color: 'rgba(255,255,255,0.85)', marginBottom: '1.5rem' }}>
              Collaborate with United First to design and implement impactful ESG initiatives that drive measurable environmental, social, and governance outcomes aligned with global sustainability goals.
            </p>
            <p className="article-text" style={{ color: 'rgba(255,255,255,0.85)', marginBottom: '1.5rem' }}>
              From community development and social impact programs to sustainability-driven initiatives, we help organizations turn ESG commitments into meaningful action.
            </p>
            <p className="article-text" style={{ color: 'rgba(255,255,255,0.85)', marginBottom: '3rem' }}>
              Together, let's create a future where growth, responsibility, and impact go hand in hand.
            </p>
          </div>
          
          <a href="https://forms.gle/JCknfaZdeokBgmH88" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ borderColor: 'var(--bg-base)', color: 'var(--bg-base)', padding: '1rem 3rem', display: 'inline-block', textDecoration: 'none' }}>
            Explore ESG Collaboration
          </a>
        </div>
      </div>
    </section>
  );
};
