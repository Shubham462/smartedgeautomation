import React from 'react';
import { motion } from 'framer-motion';
import { Clock, DollarSign, Headphones, TrendingUp, Shield } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: Clock,
      title: 'Fast Delivery',
      description: 'Lightning-fast turnaround times without compromising on quality. Get your project delivered on schedule.'
    },
    {
      icon: TrendingUp,
      title: 'US-Focused Solutions',
      description: 'Tailored solutions designed specifically for the US market with deep understanding of local business needs.'
    },
    {
      icon: DollarSign,
      title: 'Affordable Pricing',
      description: 'Transparent, competitive pricing with flexible payment options. Enterprise-grade solutions at accessible rates.'
    },
    {
      icon: Shield,
      title: 'AI-Powered Systems',
      description: 'Leverage cutting-edge AI and machine learning to automate processes and gain competitive advantages.'
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Round-the-clock technical support and maintenance. We\'re always here when you need us.'
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-[#0F172A] to-[#0B1120] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-cyan-400 font-semibold text-sm uppercase tracking-widest">Why Choose Us</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6 font-['Outfit']">
              Built for Performance,
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Designed for Growth
              </span>
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              We don't just build software—we create digital ecosystems that scale with your ambitions. Our team combines technical expertise with business acumen to deliver solutions that drive real results.
            </p>

            <div className="space-y-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="flex items-start space-x-4 group"
                  data-testid={`feature-${index}`}
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center group-hover:scale-110 transition-all duration-300">
                    <feature.icon className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1 font-['Outfit'] group-hover:text-cyan-400 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://images.pexels.com/photos/28428592/pexels-photo-28428592.jpeg"
                alt="Technology workspace"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-cyan-500/20 rounded-2xl" />
            </div>
            
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl opacity-20 blur-2xl" />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl opacity-20 blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;