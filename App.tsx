import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problems from './components/Problems';
import BentoServices from './components/BentoServices';
import Engagements from './components/Engagements';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen w-full relative">
      <Navbar />
      <main>
        <Hero />
        <Problems />
        <BentoServices />
        <Engagements />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default App;