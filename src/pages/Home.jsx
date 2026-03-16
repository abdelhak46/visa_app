import React from 'react';
import Hero from '../components/Hero.jsx'
import About from '../components/About.jsx'
import Header from '../components/Header.jsx'
import { Footer } from '../components/Footer.jsx';
const Home = () => {
  return (
    <div className="h-screen ">
      <div>
         <Header />
        <Hero />
        <About />
      </div>
    </div>
  );
};

export default Home;
