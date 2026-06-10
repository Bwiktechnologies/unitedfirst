import React from 'react';
import { Vision, About as AboutSection, Founder, WhyUnited, ReelsSection } from '../components/AboutSections';

const About = () => {
  return (
    <div style={{ paddingTop: '80px' }}>
      <AboutSection />
      <Vision />
      <Founder />
      <ReelsSection />
      <WhyUnited />
    </div>
  );
};

export default About;
