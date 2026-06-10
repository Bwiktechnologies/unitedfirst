import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const stories = {
  "plantable-pencils": {
    title: "5 Million Plantable Pencils",
    authorInitials: "SS",
    authorName: "Sajan Shah",
    authorTitle: "Founder, Live to Inspire",
    date: "May 15, 2024",
    readTime: "5 Min Read",
    quote: "\"What if a simple pencil could become a tool for climate action?\"",
    heroImage: "/Plantable Pencils Drive cover.jpeg",
    content: (
      <>
        <p>Over the last few years, Live to Inspire Charitable Trust has distributed more than 5 million plantable seed pencils to students from Grade 4 to Grade 10 across 25 States, 2 Union Territories, and 230+ cities in India.</p>
        <p>At first glance, it looks like a stationery distribution drive. In reality, it is a nationwide movement to create environmental awareness among the next generation.</p>
        
        <h3>Why Does This Matter?</h3>
        <p>According to the United Nations, the world must significantly accelerate climate action to meet the Sustainable Development Goals by 2030. Yet environmental awareness alone is not enough. Action is required.</p>
        <p>A plantable pencil creates that action. Instead of becoming waste after use, the pencil can be planted in soil and transformed into a living plant.</p>
        <p>One pencil. One seed. One lesson in sustainability.</p>

        <h3>The Power of 5 Million Pencils</h3>
        <ul>
          <li><strong>5 Million+</strong> Plantable Pencils Distributed</li>
          <li><strong>25</strong> States Reached</li>
          <li><strong>2</strong> Union Territories Covered</li>
          <li><strong>230+</strong> Cities Engaged</li>
          <li><strong>Lakhs</strong> of Students Directly Impacted</li>
          <li><strong>Millions</strong> of Family Members Indirectly Influenced</li>
        </ul>

        <h3>Creating Climate Ambassadors</h3>
        <p>Most children learn about climate change through textbooks. Very few participate in climate action themselves.</p>
        <p>When a child plants a pencil and nurtures its growth, they learn: Responsibility, Patience, Environmental stewardship, and Sustainable living.</p>
        <p>More importantly, they carry these values home. One student influences an entire family. One classroom influences a community. One generation influences a nation.</p>

        <h3>Supporting UN SDGs 2030</h3>
        <ul>
          <li><strong>SDG 13</strong> – Climate Action</li>
          <li><strong>SDG 4</strong> – Quality Education</li>
          <li><strong>SDG 12</strong> – Responsible Consumption and Production</li>
          <li><strong>SDG 15</strong> – Life on Land</li>
        </ul>

        <h3>A Movement, Not a Distribution Drive</h3>
        <p>The true achievement is not distributing 5 million pencils. The true achievement is inspiring millions of young minds to think differently about the environment.</p>
        <p>Because every plantable pencil carries a powerful message: <em>"When learning ends, life begins."</em></p>
      </>
    )
  },
  "season-of-learning": {
    title: "15 Million Lives Impacted. Season of Learning",
    authorInitials: "SS",
    authorName: "Sajan Shah",
    authorTitle: "Memory Man of India & Founder",
    date: "April 22, 2024",
    readTime: "7 Min Read",
    quote: "\"What if education could transform not just students, but entire cities?\"",
    heroImage: "/Ethos Global Advisory 1.jpeg",
    content: (
      <>
        <p>For the last 8 years, the Season of Learning (SOL) Initiative has been doing exactly that—building future-ready students, stronger families, responsible citizens, and socially conscious communities through neuroscience-based education and social transformation.</p>
        <p>Today, SOL stands as one of India's most impactful educational outreach movements.</p>
        
        <h3>Impact by the Numbers</h3>
        <h4>Since Inception</h4>
        <ul>
          <li><strong>15 Million+</strong> Lives Impacted</li>
          <li><strong>8 Years</strong> of Continuous Execution</li>
          <li><strong>Hundreds</strong> of Cities Reached</li>
          <li><strong>Thousands</strong> of Schools Engaged</li>
          <li><strong>Millions</strong> of Students, Parents, and Educators Benefited</li>
        </ul>

        <h4>Every Month</h4>
        <ul>
          <li><strong>2</strong> Cities Transformed & <strong>60</strong> Schools Reached</li>
          <li><strong>480</strong> School Sessions Conducted</li>
          <li><strong>50,000+</strong> People Directly Impacted</li>
          <li><strong>5</strong> Public Mega Shows Conducted</li>
        </ul>

        <h3>Why Season of Learning?</h3>
        <p>The world of 2030 will demand more than academic knowledge. It will require: Critical Thinking, Emotional Intelligence, Character, Leadership, Civic Sense, Adaptability, and Social Responsibility.</p>
        <p>Yet most students are never formally taught these life skills. Season of Learning bridges that gap.</p>

        <h3>Driving the UN SDGs</h3>
        <ul>
          <li><strong>SDG 4 – Quality Education:</strong> Making learning practical, relevant, and future-focused.</li>
          <li><strong>SDG 5 – Gender Equality:</strong> Promoting respect, inclusion, and equal opportunities.</li>
          <li><strong>SDG 13 – Climate Action:</strong> Encouraging environmental responsibility and sustainable behavior.</li>
        </ul>

        <h3>The Real Impact</h3>
        <p>The biggest achievement of Season of Learning is not the number of sessions conducted. It is the number of lives transformed.</p>
        <p>A student discovers confidence. A parent gains a new perspective. A teacher inspires differently. A community becomes stronger. A city becomes more aware. And slowly, a nation moves forward.</p>
        <p>Season of Learning is not a program. It is a movement for the future of India.</p>
      </>
    )
  },
  "uv-protection-glasses": {
    title: "50,000 UV Protection Glasses",
    authorInitials: "SS",
    authorName: "Sajan Shah",
    authorTitle: "Founder, Live to Inspire",
    date: "March 10, 2024",
    readTime: "6 Min Read",
    quote: "Every morning, before most cities wake up, millions of sanitation workers begin their day. They clean our roads. They collect our waste. They maintain public hygiene. They protect public health.",
    heroImage: "/UV Glasses Drive cover.jpeg",
    content: (
      <>
        <p>Yet, many of these frontline workers continue to perform their duties without adequate protection from dust, pollution, harmful particles, sunlight, and airborne infections.</p>
        <p>At Live to Inspire Charitable Trust, we believe that those who protect our communities deserve protection themselves.</p>
        <p>Every year, we distribute 50,000 UV Protection Glasses and 250,000 Protective Masks to sanitation workers across 15 States and 2 Union Territories of India. Because dignity begins with safety.</p>

        <h3>The Invisible Health Risk</h3>
        <p>Sanitation workers face daily exposure to dust, harmful waste particles, air pollution, UV radiation, eye irritation, and respiratory challenges.</p>
        <p>While society often notices the cleanliness they create, very few recognize the health risks they endure.</p>

        <h3>The Power of a Simple Safety Kit</h3>
        <ul>
          <li><strong>50,000</strong> UV Protection Glasses</li>
          <li><strong>5</strong> Protective Masks per Worker (250,000 Annually)</li>
          <li><strong>15</strong> States Covered & <strong>2</strong> Union Territories Reached</li>
        </ul>
        <p>These are not merely products. They are preventive health tools. For thousands of workers, these simple tools become a shield against occupational health risks.</p>

        <h3>More Than Distribution: Restoring Dignity</h3>
        <p>The impact of this initiative goes beyond physical protection. It sends a powerful message: <em>"Your work matters. Your health matters. Your life matters."</em></p>
        <p>When we provide protective equipment, we are not only improving workplace safety—we are recognizing their dignity and contribution to society.</p>

        <h3>Supporting the UN SDGs 2030</h3>
        <ul>
          <li><strong>SDG 3 – Good Health and Well-Being:</strong> Promoting better occupational health.</li>
          <li><strong>SDG 8 – Decent Work and Economic Growth:</strong> Contributing to safer workplaces.</li>
          <li><strong>SDG 10 – Reduced Inequalities:</strong> Supporting vulnerable communities.</li>
          <li><strong>SDG 11 – Sustainable Cities and Communities:</strong> Strengthening the foundation of urban communities.</li>
        </ul>

        <h3>A Call for Collective Responsibility</h3>
        <p>If every organization, institution, corporation, and citizen contributed even a small effort toward protecting frontline workers, the impact would be transformative.</p>
        <p>Because a cleaner India begins with healthier sanitation workers.</p>
      </>
    )
  }
};

const ImpactStoryPage = () => {
  const { id } = useParams<{ id: string }>();
  const story = id ? stories[id as keyof typeof stories] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!story) {
    return (
      <div className="section" style={{ paddingTop: '150px', textAlign: 'center', minHeight: '60vh' }}>
        <div className="container">
          <h1 className="editorial-header">Story Not Found</h1>
          <p className="article-text" style={{ marginBottom: '2rem' }}>The article you are looking for does not exist.</p>
          <Link to="/impact" className="btn btn-primary">Return to Impact</Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: '100px', paddingBottom: '100px' }}>
      {/* Article Header */}
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '3rem' }}>
        <Link to="/impact" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
          &larr; Back to Impact
        </Link>
        
        <h1 className="editorial-header" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', borderBottom: 'none', paddingBottom: 0, marginBottom: '2rem', fontStyle: 'normal', lineHeight: 1.1 }}>
          {story.title}
        </h1>

        {/* Author Bio Section */}
        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)', padding: '1.5rem 0' }}>
          <div style={{ width: '50px', height: '50px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 'bold' }}>
            {story.authorInitials}
          </div>
          <div style={{ flexGrow: 1 }}>
            <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, color: 'var(--primary)', fontSize: '1rem' }}>{story.authorName}</div>
            <div style={{ fontFamily: 'var(--font-sans)', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{story.authorTitle}</div>
          </div>
          <div style={{ textAlign: 'right', fontFamily: 'var(--font-sans)', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            <div>{story.date}</div>
            <div>{story.readTime}</div>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="container" style={{ maxWidth: '1000px', marginBottom: '4rem' }}>
        <div style={{ width: '100%', height: 'clamp(250px, 50vw, 500px)', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
          <img src={story.heroImage} alt={story.title} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(100%)' }} />
        </div>
      </div>

      {/* Article Body */}
      <div className="container" style={{ maxWidth: '750px', margin: '0 auto' }}>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', fontStyle: 'italic', color: 'var(--primary)', lineHeight: 1.5, textAlign: 'center', marginBottom: '3rem', padding: '0 2rem' }}>
          {story.quote}
        </div>

        <div className="article-content">
          {story.content}
        </div>
        
        {/* Share / Footer */}
        <div style={{ marginTop: '5rem', paddingTop: '2rem', borderTop: '1px solid var(--border-light)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Share this story
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            {[''].map((platform) => (
              <a key={platform} href="#" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--primary)', textDecoration: 'none' }}>
                {platform}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImpactStoryPage;
