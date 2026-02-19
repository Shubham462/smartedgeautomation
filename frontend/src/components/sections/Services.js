import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Globe, Smartphone, Bot, Database, Palette, Zap, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Globe,
      title: 'Website Development',
      slug: 'website-development',
      description: 'Custom business websites, e-commerce platforms, and high-converting landing pages built with modern technologies.',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Smartphone,
      title: 'Application Development',
      slug: 'application-development',
      description: 'Native and cross-platform mobile apps, web applications, and progressive web apps for all platforms.',
      gradient: 'from-cyan-500 to-blue-600'
    },
    {
      icon: Palette,
      title: 'Creative Design',
      slug: 'creative-design',
      description: 'Professional UI/UX design, graphic design, branding, and visual identity that captivates your audience.',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Bot,
      title: 'AI Automation',
      slug: 'ai-automation',
      description: 'Intelligent automation tools, chatbots, workflow automation, and AI-powered business solutions.',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: Database,
      title: 'CRM Solutions',
      slug: 'crm-solutions',
      description: 'Custom CRM systems, marketing automation, and customer engagement platforms tailored to your needs.',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      icon: Zap,
      title: 'Business Automation',
      slug: 'business-automation',
      description: 'End-to-end process automation, system integrations, and workflow optimization for maximum efficiency.',
      gradient: 'from-yellow-500 to-orange-500'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="services" className="py-24 md:py-32 bg-[#0B1120] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 font-semibold text-sm uppercase tracking-widest">Our Services</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6 font-['Outfit']">
            Comprehensive Digital Solutions
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            From concept to execution, we deliver cutting-edge solutions that transform your business.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative"
              data-testid={`service-card-${service.slug}`}
            >
              <Link to={`/services/${service.slug}`}>
                <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl" 
                     style={{ background: `linear-gradient(to right, var(--tw-gradient-stops))` }} />
                
                <div className="relative h-full backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 rounded-2xl p-8 hover:border-cyan-500/50 hover:transform hover:scale-[1.02] hover:-translate-y-2 transition-all duration-300 cursor-pointer">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-300`}>
                    <service.icon className="text-white" size={28} />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-white mb-3 font-['Outfit'] group-hover:text-cyan-400 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-slate-400 leading-relaxed text-sm mb-4">
                    {service.description}
                  </p>

                  <div className="flex items-center text-cyan-400 font-semibold text-sm group-hover:translate-x-2 transition-transform duration-300">
                    Learn More
                    <ArrowRight size={16} className="ml-2" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            to="/services"
            className="inline-flex items-center px-8 py-4 border border-cyan-500/50 text-cyan-400 rounded-xl font-semibold hover:bg-cyan-500/10 hover:border-cyan-400 transition-all duration-300 group"
            data-testid="view-all-services"
          >
            View All Services
            <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
