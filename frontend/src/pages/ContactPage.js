import React from 'react';
import { motion } from 'framer-motion';
import Contact from '../components/sections/Contact';

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0B1120] to-[#0F172A]">
      <div className="pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="text-cyan-400 font-semibold text-sm uppercase tracking-widest">Get In Touch</span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mt-4 mb-6 font-['Outfit']">
              Let's Start a Conversation
            </h1>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto">
              Have a project in mind? We'd love to hear about it. Get in touch and let's make it happen.
            </p>
          </motion.div>
        </div>
      </div>
      <Contact />
    </div>
  );
};

export default ContactPage;