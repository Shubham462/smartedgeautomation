import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Globe, Smartphone, Bot, Database, Palette, Zap, ArrowRight } from 'lucide-react';

const ServicesPage = () => {
  const services = [
    {
      icon: Globe,
      title: 'Website Development',
      slug: 'website-development',
      description: 'Custom business websites, e-commerce platforms, and high-converting landing pages built with modern technologies.',
      features: ['Responsive Design', 'SEO Optimized', 'Fast Loading', 'Mobile First'],
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Smartphone,
      title: 'Application Development',
      slug: 'application-development',
      description: 'Native and cross-platform mobile apps, web applications, and progressive web apps for all platforms.',
      features: ['iOS & Android', 'Cross-Platform', 'Cloud Integration', 'Scalable'],
      gradient: 'from-cyan-500 to-blue-600'
    },
    {
      icon: Palette,
      title: 'Creative Design',
      slug: 'creative-design',
      description: 'Professional UI/UX design, graphic design, branding, and visual identity that captivates your audience.',
      features: ['UI/UX Design', 'Branding', 'Graphics', 'Prototyping'],
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Bot,
      title: 'AI Automation',
      slug: 'ai-automation',
      description: 'Intelligent automation tools, chatbots, workflow automation, and AI-powered business solutions.',
      features: ['Chatbots', 'ML Models', 'Process Automation', 'AI Integration'],
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: Database,
      title: 'CRM Solutions',
      slug: 'crm-solutions',
      description: 'Custom CRM systems, marketing automation, and customer engagement platforms tailored to your needs.',
      features: ['Lead Management', 'Sales Pipeline', 'Analytics', 'Integration'],
      gradient: 'from-orange-500 to-red-500'
    },
    {
      icon: Zap,
      title: 'Business Automation',
      slug: 'business-automation',
      description: 'End-to-end process automation, system integrations, and workflow optimization for maximum efficiency.',
      features: ['Workflow Automation', 'API Integration', 'Data Sync', 'Efficiency'],
      gradient: 'from-yellow-500 to-orange-500'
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
          <span className="text-cyan-400 font-semibold text-sm uppercase tracking-widest">Our Services</span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mt-4 mb-6 font-['Outfit']">
            Comprehensive Digital Solutions
          </h1>
          <p className="text-slate-300 text-lg max-w-3xl mx-auto">
            From concept to execution, we deliver cutting-edge solutions that transform your business.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group"
              data-testid={`service-card-${service.slug}`}
            >
              <Link to={`/services/${service.slug}`}>
                <div className="relative h-full backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 rounded-2xl p-8 hover:border-cyan-500/50 hover:transform hover:scale-105 transition-all duration-300">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-300`}>
                    <service.icon className="text-white" size={32} />
                  </div>
                  
                  <h3 className="text-2xl font-semibold text-white mb-3 font-['Outfit'] group-hover:text-cyan-400 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-slate-400 leading-relaxed mb-4">
                    {service.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="text-slate-500 text-sm flex items-center">
                        <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full mr-2"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center text-cyan-400 font-semibold group-hover:translate-x-2 transition-transform">
                    <span>Learn More</span>
                    <ArrowRight size={16} className="ml-2" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;