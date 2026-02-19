import React from 'react';
import FeaturedInvoiceSection from '../components/sections/FeaturedInvoiceSection';
import Hero from '../components/sections/Hero';
import Services from '../components/sections/Services';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import Portfolio from '../components/sections/Portfolio';
import Testimonials from '../components/sections/Testimonials';
import CTA from '../components/sections/CTA';

const HomePage = () => {
  return (
    <div>
      <FeaturedInvoiceSection />
      <Hero />
      <Services />
      <WhyChooseUs />
      <Portfolio />
      <Testimonials />
      <CTA />
    </div>
  );
};

export default HomePage;