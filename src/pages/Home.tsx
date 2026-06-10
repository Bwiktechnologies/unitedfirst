import React from 'react';
import { Hero, Experience, Recognition, Impact, Partners, Testimonials } from '../components/HomeSections';

const Home = () => {
  return (
    <div>
      <Hero />
      <Experience />
      <Recognition />
      <Impact />
      <Partners />
      <Testimonials />
    </div>
  );
};

export default Home;
