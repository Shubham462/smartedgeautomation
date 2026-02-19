import React from 'react';
import { motion } from 'framer-motion';
import About from '../components/sections/About';
import { Target, Eye, Award } from 'lucide-react';

const AboutPage = () => {
  const values = [
    {
      icon: Target,
      title: 'Innovation',
      description: 'We constantly push boundaries to deliver cutting-edge solutions.'
    },
    {
      icon: Eye,
      title: 'Transparency',
      description: 'Open communication and honest partnerships with our clients.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to delivering the highest quality in everything we do.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0B1120] to-[#0F172A]">
      <div className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-cyan-400 font-semibold text-sm uppercase tracking-widest">About Us</span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mt-4 mb-6 font-['Outfit']">
              Transforming Ideas Into Reality
            </h1>
          </motion.div>
        </div>
      </div>
      
      <About />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12 font-['Outfit']">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 rounded-2xl p-8 text-center hover:border-cyan-500/50 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-4">
                <value.icon className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 font-['Outfit']">{value.title}</h3>
              <p className="text-slate-400">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;