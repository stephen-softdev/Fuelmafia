import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BergiusAdvantage from './components/BergiusAdvantage';
import EconomicMoat from './components/EconomicMoat';
import Scalability from './components/Scalability';
import Sustainability from './components/Sustainability';
import Logistics from './components/Logistics';
import ContactPortal from './components/ContactPortal';
import Footer from './components/Footer';
import useIntersectionObserver from './hooks/useIntersectionObserver';

function App() {
  useIntersectionObserver();

  return (
    <>
      <Navbar />
      <Hero />
      <BergiusAdvantage />
      <EconomicMoat />
      <Scalability />
      <Sustainability />
      <Logistics />
      <ContactPortal />
      <Footer />
    </>
  );
}

export default App;
