import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export const Hero = () => {
  return (
    <section className="section" style={{ 
      minHeight: '80vh', 
      display: 'flex', 
      alignItems: 'center', 
      paddingTop: '10rem', 
      borderBottom: '1px solid var(--border-light)',
      backgroundColor: 'var(--bg-base)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div className="hero-bg-rotate"></div>
      
      <div className="container hero-content">
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--font-sans)', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.875rem', marginBottom: '2rem', color: 'var(--text-muted)' }}>
            One Humanity • One Future • One United First
          </p>
          <h1 style={{ marginBottom: '2rem' }}>
            Building the World's Platform For Change
          </h1>
          <p className="article-text" style={{ marginBottom: '3rem', fontSize: '1.25rem' }}>
            United First is a global movement dedicated to accelerating the United Nations Sustainable Development Goals (SDGs) 2030. We believe that the greatest challenges facing humanity can only be solved when humanity works together.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
            <Link to="/volunteer" className="btn btn-primary">
              Join The Movement
            </Link>
            <a href="/Live to Inspire.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              Read The Report
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="grid grid-cols-2 gap-12">
          <div>
            <h2 className="editorial-header">Experience United First</h2>
            <p className="article-text drop-cap" style={{ marginBottom: '2rem' }}>
              Watch the movement in action. Discover how United First is empowering communities, inspiring youth, supporting sustainable development, and creating measurable impact across India. Every story tells of a life transformed and a future secured.
            </p>
            <p className="article-text">
              We document our journey to show the world that when compassion is met with action, profound shifts occur in the fabric of society.
            </p>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <h3 className="editorial-header" style={{ fontSize: '1.5rem' }}>Featured Films</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                "United First Introduction Film",
                "Message From Founder Sajan Shah",
                "Season of Learning Impact",
                "Social Internship for SDGs",
                "CSR Transformation Stories"
              ].map((vid, i) => (
                <li key={i} style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }}>
                  <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>0{i+1}</span>
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.125rem', color: 'var(--primary)' }}>{vid}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
export const Recognition = () => {
  const filenames = [
    "1.jpeg", "2.jpeg", "3.jpeg", "4.jpeg", "5.jpeg", "6.jpeg", 
    "7.jpeg", "8.jpeg", "9.jpeg", "10.jpeg", "11.jpeg", "12.jpeg", 
    "13.jpeg", "14.jpeg", "15.jpeg", "16.jpeg", "17.jpeg", "19.jpeg", 
    "20.jpeg", "21.jpeg", "22.jpeg", "23.jpeg", "24.jpeg", "25.jpeg"
  ];
  
  const originalImages = filenames.map(f => `/Stories of Transformation/${f}`);
  const marqueeImages = [...originalImages, ...originalImages];

  return (
    <section id="ambassadors" className="section" style={{ backgroundColor: 'var(--bg-base)', borderTop: '1px solid var(--border-light)', overflow: 'hidden' }}>
      <div className="container" style={{ position: 'relative', zIndex: 3 }}>
        <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto', marginBottom: '2rem' }}>
          <div style={{ display: 'inline-block', padding: '0.4rem 1.5rem', backgroundColor: 'rgba(212, 175, 55, 0.1)', borderRadius: '50px', marginBottom: '1.5rem' }}>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', fontWeight: 600, color: '#b8860b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Recognition
            </span>
          </div>
          
          <h2 className="editorial-header" style={{ marginBottom: '1rem' }}>
            Appreciated and Blessed by <span style={{ color: '#b8860b', fontStyle: 'italic' }}>Global Leaders</span>
          </h2>
          <p className="article-text" style={{ fontSize: '1.125rem', color: 'var(--text-secondary)' }}>
            Our work has been acknowledged and supported by respected leaders across India.
          </p>
        </div>
      </div>

      <div className="marquee-container">
        <div className="marquee-track">
          {marqueeImages.map((src, idx) => (
            <div key={idx} className="marquee-item">
              <img 
                src={src} 
                alt={`Recognition ${idx + 1}`} 
                loading="lazy" 
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Impact = () => {
  const stats = [
    { num: '9M+', label: 'Lives Impacted' },
    { num: '5M+', label: 'Students & Parents' },
    { num: '230+', label: 'Cities Reached' },
    { num: '15+', label: 'States Engaged' },
    { num: '168+', label: 'CSR Partners' },
    { num: '73+', label: 'ESG Collaborations' },
    { num: '2,300+', label: 'Annual SDG Interns' },
    { num: '280+', label: 'Collaborating Orgs' },
  ];

  return (
    <section id="impact" className="section section-alt">
      <div className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto', marginBottom: '4rem', textAlign: 'center' }}>
          <h2 className="editorial-header" style={{ display: 'inline-block' }}>Creating Change At Scale</h2>
          <p className="article-text">
            Every number represents a life transformed, a community strengthened, and a future empowered. These figures are not mere statistics; they are the chapters of our shared story.
          </p>
        </div>
        
        <div className="grid grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} style={{ textAlign: 'center', padding: '1rem 0' }}>
              <h3 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontStyle: 'normal' }}>{stat.num}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Partners = () => {
  const images = [
    '/partners/1.jpeg',
    '/partners/2.jpeg',
    '/partners/3.jpeg',
    '/partners/4.jpeg',
    '/partners/WhatsApp Image 2026-02-25 at 3.23.35 PM (1).jpeg',
    '/partners/WhatsApp Image 2026-02-25 at 3.23.36 PM (1).jpeg',
    '/partners/WhatsApp Image 2026-02-25 at 3.23.37 PM (1).jpeg',
    '/partners/WhatsApp Image 2026-02-25 at 3.23.38 PM (1).jpeg',
    '/partners/WhatsApp Image 2026-02-25 at 3.23.39 PM (1).jpeg',
    '/partners/WhatsApp Image 2026-02-25 at 3.23.40 PM (1).jpeg',
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 2500); // Slides every 2.5 seconds
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section id="partners" className="section">
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto', marginBottom: '4rem' }}>
          <h2 className="editorial-header" style={{ display: 'inline-block' }}>Global Appreciation</h2>
          <p className="article-text">Meaningful impact is possible because of strong partnerships and a shared purpose.</p>
        </div>
        
        <div style={{ padding: '4rem 0', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
          <div className="carousel-container">
            {images.map((img, i) => {
              // Calculate relative distance: -2, -1, 0, 1, 2
              let distance = i - activeIndex;
              
              // Handle circular wrapping for continuous infinite carousel
              if (distance > images.length / 2) distance -= images.length;
              if (distance < -images.length / 2) distance += images.length;

              // Only render items within distance of 2 (5 visible items total)
              if (Math.abs(distance) > 2) return null;

              // Compute styles based on distance from center to create the 3D coverflow
              let translateX = 0;
              let translateZ = 0;
              let scale = 1;
              let opacity = 1;
              let zIndex = 5;

              if (distance === 0) {
                translateX = 0;
                scale = 1;
                translateZ = 0;
                opacity = 1;
                zIndex = 5;
              } else if (Math.abs(distance) === 1) {
                translateX = distance * 200;
                scale = 0.85;
                translateZ = -150;
                opacity = 0.8;
                zIndex = 4;
              } else if (Math.abs(distance) === 2) {
                translateX = distance * 300; 
                scale = 0.7;
                translateZ = -300;
                opacity = 0.5;
                zIndex = 3;
              }

              return (
                <div 
                  key={i} 
                  className="carousel-slide" 
                  style={{
                    transform: `translateX(${translateX}px) translateZ(${translateZ}px) scale(${scale})`,
                    opacity,
                    zIndex
                  }}
                >
                  <img src={img} alt={`Partner ${i}`} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export const Testimonials = () => {
  const testimonials = [
    {
      text: "Sajan is a passionate motivator and speaker. He just need a mic and stage to improve your productivity.",
      author: "Muhammad Faisal",
      title: "Four Times Guinness World Record Holder for Strongest Memory",
      image: "/Hero T/Muhammad Faisal.jpeg"
    },
    {
      text: "Sajan is doing commendable work for the development of the country. I really appreciate his efforts and dedication towards building the next generation. Keep up the good work.",
      author: "His Holiness Dalai Lama",
      title: "Spiritual Leader",
      image: "/Hero T/His Holiness Dalai Lama.png"
    },
    {
      text: "Sajan is very young, dynamic and a smart strategic speaker with amazing practical knowledge and examples. My best wishes are always with him.",
      author: "Acharya Dr. Lokesh Muni",
      title: "World Peace Ambassador, Founder of Ahimsa Vishwa Bharti",
      image: "/Hero T/Acharya Dr. Lokesh Muni.png"
    },
    {
      text: "It was really motivating to hear Sajan in Jammu Kashmir. His vision and mission towards the nation is really inspiring. His passion and energy is amazing. Keep it up Sajan.",
      author: "Hon. Dr. Jitendra Singh",
      title: "Minister of State for Prime Minister's Office",
      image: "/Hero T/Hon. Dr. Jitendra Singh.jpeg"
    },
    {
      text: "Sajan, not only do you motivate the youth & empower them; but you are serving the nation in a much bigger way. Never stop what you're doing.",
      author: "Hon. Piyush Goyal",
      title: "Minister of Commerce and Industry",
      image: "/Hero T/Hon. Piyush Goyal.jpeg"
    },
    {
      text: "Well, first of all, I love watching him LIVE. His energy to enlighten and encourage the people, to achieve their potential to optimum level, is unmatchable! The highly thoughtful programs that he has done have potential which can help anyone to achieve real world class results.",
      author: "Sammeer Sata",
      title: "Senior Vice President, Reliance Industries Limited",
      image: "/Hero T/Sammeer Sata.jpeg"
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000); // Slide every 5 seconds
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section className="section section-alt">
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto', marginBottom: '4rem' }}>
          <h2 className="editorial-header" style={{ display: 'inline-block' }}>Words of Endorsement</h2>
          <p className="article-text">Hear what leaders and visionaries have to say about the impact of our initiatives.</p>
        </div>
        
        <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
          <div style={{ position: 'relative' }}>
            {testimonials.map((t, i) => (
              <div 
                key={i} 
                style={{ 
                  position: activeIndex === i ? 'relative' : 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  opacity: activeIndex === i ? 1 : 0,
                  visibility: activeIndex === i ? 'visible' : 'hidden',
                  transform: `translateX(${(i - activeIndex) * 20}px)`,
                  transition: 'all 0.5s ease',
                  pointerEvents: activeIndex === i ? 'auto' : 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2rem'
                }}
              >
                <div style={{ position: 'relative' }}>
                  <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontStyle: 'italic', color: 'var(--text-primary)', lineHeight: 1.6, margin: 0 }}>
                    <span style={{ fontSize: '3rem', color: 'var(--primary)', lineHeight: 0, verticalAlign: 'bottom', marginRight: '0.5rem' }}>&ldquo;</span>
                    {t.text}
                    <span style={{ fontSize: '3rem', color: 'var(--primary)', lineHeight: 0, verticalAlign: 'bottom', marginLeft: '0.5rem' }}>&rdquo;</span>
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                  <img src={encodeURI(t.image)} alt={t.author} style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', filter: 'grayscale(100%)', flexShrink: 0 }} />
                  <div>
                    <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.125rem', fontWeight: 700, margin: '0 0 0.25rem 0', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{t.author}</h4>
                    <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.95rem', margin: 0, color: 'var(--text-secondary)' }}>{t.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Dots Indicator */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginTop: '3rem' }}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: activeIndex === i ? 'var(--primary)' : 'var(--border-light)',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'background 0.3s ease'
                }}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
