import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Mail } from 'lucide-react';

const OurTeamPage = () => {
  const team = [
    {
      name: 'Rajesh Kumar',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1762522926157-bcc04bf0b10a',
      bio: 'Visionary leader with 15+ years in automation and digital transformation.'
    },
    {
      name: 'Priya Sharma',
      role: 'Head of Development',
      image: 'https://images.pexels.com/photos/33871730/pexels-photo-33871730.jpeg',
      bio: 'Expert in full-stack development and cloud architecture.'
    },
    {
      name: 'Amit Patel',
      role: 'AI & Automation Lead',
      image: 'https://images.unsplash.com/photo-1762522927402-f390672558d8',
      bio: 'Specializes in AI/ML solutions and intelligent automation systems.'
    },
    {
      name: 'Sneha Reddy',
      role: 'Design Director',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956',
      bio: 'Creates stunning UI/UX designs that drive user engagement.'
    },
    {
      name: 'Vikram Singh',
      role: 'Project Manager',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e',
      bio: 'Ensures seamless project delivery and client satisfaction.'
    },
    {
      name: 'Ananya Desai',
      role: 'Marketing Head',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80',
      bio: 'Drives growth through strategic marketing and brand development.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0B1120] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 font-semibold text-sm uppercase tracking-widest">Our Team</span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mt-4 mb-6 font-['Outfit']">
            Meet The Experts
          </h1>
          <p className="text-slate-300 text-lg max-w-3xl mx-auto">
            Our talented team of professionals is dedicated to delivering exceptional results for your business.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300 group"
              data-testid={`team-member-${index}`}
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-80" />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-1 font-['Outfit']">{member.name}</h3>
                <p className="text-cyan-400 text-sm mb-3">{member.role}</p>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{member.bio}</p>
                
                <div className="flex space-x-3">
                  <a href="#" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-500 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-200">
                    <Linkedin size={16} />
                  </a>
                  <a href="#" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-500 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-200">
                    <Mail size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurTeamPage;