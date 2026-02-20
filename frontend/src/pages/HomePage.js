import React, { useEffect } from 'react';
import Hero from '../components/sections/Hero';
import Services from '../components/sections/Services';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import Portfolio from '../components/sections/Portfolio';
import Testimonials from '../components/sections/Testimonials';
import CTA from '../components/sections/CTA';
import Contact from '../components/sections/Contact';

const HomePage = () => {
  useEffect(() => {
    // Remove any external ads
    const removeAds = () => {
      const selectors = [
        'iframe[src*="billdu"]',
        'div[id*="billdu"]',
        'a[href*="billdu"]',
        '[class*="billdu"]'
      ];
      
      selectors.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => el.remove());
      });
    };
    
    removeAds();
    const interval = setInterval(removeAds, 1000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <Hero />
      <Services />
      <WhyChooseUs />
      <Portfolio />
      <Testimonials />
      <Contact />
      <CTA />
    </div>
  );
};

export default HomePage;