import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Award } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Users, value: '200+', label: 'Happy Clients' },
    { icon: Award, value: '500+', label: 'Projects Completed' },
    { icon: Target, value: '98%', label: 'Success Rate' }
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-gradient-to-b from-[#0B1120] to-[#0F172A] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 font-semibold text-sm uppercase tracking-widest">About Us</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6 font-['Outfit']">
            Transforming Ideas Into Reality
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 font-['Outfit']">
              Who We Are
            </h3>
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              Smart Edge Automation is a cutting-edge digital transformation agency that helps businesses save time, reduce costs, and scale using advanced technology and intelligent automation.
            </p>
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              From startups to established enterprises, we've helped hundreds of clients modernize their operations, enhance customer experiences, and unlock new revenue streams through strategic automation and custom software solutions.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold text-white mb-4 font-['Outfit']">
              Our Mission
            </h3>
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              To make advanced automation simple and affordable for every business, empowering them to compete in the digital age.
            </p>
            <h3 className="text-2xl font-bold text-white mb-4 font-['Outfit']">
              Our Vision
            </h3>
            <p className="text-slate-300 text-lg leading-relaxed">
              A world where businesses of all sizes have access to enterprise-grade technology that propels their growth and success.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 rounded-2xl p-8 text-center group hover:border-cyan-500/50 transition-all duration-300"
              data-testid={`stat-card-${index}`}
            >
              <div className="w-16 h-16 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all duration-300">
                <stat.icon className="text-white" size={32} />
              </div>
              <div className="text-4xl font-bold text-white mb-2 font-['Outfit']">{stat.value}</div>
              <div className="text-slate-400 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;