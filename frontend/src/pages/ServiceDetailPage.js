import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe, Smartphone, Bot, Database, Palette, Zap, CheckCircle, ArrowLeft } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const ServiceDetailPage = () => {
  const { slug } = useParams();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const services = {
    'website-development': {
      icon: Globe,
      title: 'Website Development',
      description: 'Build powerful, responsive websites that drive results and engage your audience.',
      gradient: 'from-blue-500 to-cyan-500',
      features: [
        'Custom Website Design & Development',
        'E-commerce Solutions',
        'Content Management Systems (CMS)',
        'Landing Page Design',
        'Website Maintenance & Support',
        'SEO Optimization',
        'Performance Optimization',
        'Security Implementation'
      ],
      benefits: [
        'Increased Online Visibility',
        'Better User Experience',
        'Higher Conversion Rates',
        'Mobile-Responsive Design',
        'Fast Loading Times',
        'Secure & Reliable'
      ]
    },
    'application-development': {
      icon: Smartphone,
      title: 'Application Development',
      description: 'Create innovative mobile and web applications that scale with your business.',
      gradient: 'from-cyan-500 to-blue-600',
      features: [
        'iOS App Development',
        'Android App Development',
        'Cross-Platform Development',
        'Progressive Web Apps (PWA)',
        'App UI/UX Design',
        'API Development & Integration',
        'App Testing & QA',
        'App Store Deployment'
      ],
      benefits: [
        'Reach Mobile Users',
        'Enhanced Customer Engagement',
        'Offline Functionality',
        'Push Notifications',
        'Native Performance',
        'Cross-Platform Compatibility'
      ]
    },
    'creative-design': {
      icon: Palette,
      title: 'Creative Design',
      description: 'Transform your brand with stunning visual design that captures attention.',
      gradient: 'from-purple-500 to-pink-500',
      features: [
        'UI/UX Design',
        'Brand Identity Design',
        'Logo Design',
        'Graphic Design',
        'Marketing Materials',
        'Social Media Graphics',
        'Presentation Design',
        'Design Systems'
      ],
      benefits: [
        'Professional Brand Image',
        'Consistent Visual Identity',
        'Better User Engagement',
        'Increased Brand Recognition',
        'Modern Design Aesthetics',
        'Competitive Advantage'
      ]
    },
    'ai-automation': {
      icon: Bot,
      title: 'AI Automation',
      description: 'Leverage artificial intelligence to automate and optimize your business processes.',
      gradient: 'from-green-500 to-emerald-500',
      features: [
        'AI Chatbots & Virtual Assistants',
        'Machine Learning Models',
        'Natural Language Processing',
        'Predictive Analytics',
        'Computer Vision Solutions',
        'Intelligent Process Automation',
        'AI-Powered Recommendations',
        'Data Analysis & Insights'
      ],
      benefits: [
        '24/7 Customer Support',
        'Reduced Operational Costs',
        'Faster Decision Making',
        'Improved Accuracy',
        'Scalable Solutions',
        'Competitive Intelligence'
      ]
    },
    'crm-solutions': {
      icon: Database,
      title: 'CRM Solutions',
      description: 'Manage customer relationships effectively with custom CRM systems.',
      gradient: 'from-orange-500 to-red-500',
      features: [
        'Custom CRM Development',
        'Lead Management System',
        'Sales Pipeline Automation',
        'Customer Data Management',
        'Email Marketing Integration',
        'Analytics & Reporting',
        'Mobile CRM Access',
        'Third-Party Integrations'
      ],
      benefits: [
        'Better Customer Insights',
        'Increased Sales Efficiency',
        'Improved Customer Retention',
        'Automated Follow-ups',
        'Centralized Data',
        'Enhanced Collaboration'
      ]
    },
    'business-automation': {
      icon: Zap,
      title: 'Business Automation',
      description: 'Streamline operations and boost efficiency with intelligent automation.',
      gradient: 'from-yellow-500 to-orange-500',
      features: [
        'Workflow Automation',
        'Document Processing',
        'Data Entry Automation',
        'Email Automation',
        'Task Scheduling',
        'System Integration',
        'Reporting Automation',
        'Notification Systems'
      ],
      benefits: [
        'Save Time & Resources',
        'Reduce Human Error',
        'Increase Productivity',
        'Better Process Control',
        'Scalable Operations',
        'Cost Reduction'
      ]
    }
  };

  const service = services[slug];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const submissionData = {
        ...formData,
        service: service.title,
        message: formData.message + ` | Phone: ${formData.phone} | Company: ${formData.company}`
      };

      await axios.post(`${BACKEND_URL}/api/contact`, submissionData);
      window.location.href = '/thank-you';
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
      setIsSubmitting(false);
    }
  };

  if (!service) {
    return (
      <div className="min-h-screen bg-[#0B1120] pt-32 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Service Not Found</h1>
          <Link to="/services" className="text-cyan-400 hover:text-cyan-300">Back to Services</Link>
        </div>
      </div>
    );
  }

  const Icon = service.icon;

  return (
    <div className="min-h-screen bg-[#0B1120] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/services" className="inline-flex items-center text-cyan-400 hover:text-cyan-300 mb-8">
          <ArrowLeft size={20} className="mr-2" />
          Back to Services
        </Link>

        <div className="grid lg:grid-cols-2 gap-16 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className={`w-20 h-20 rounded-xl bg-gradient-to-r ${service.gradient} flex items-center justify-center mb-6`}>
              <Icon className="text-white" size={40} />
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 font-['Outfit']">
              {service.title}
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              {service.description}
            </p>

            <h2 className="text-2xl font-semibold text-white mb-4 font-['Outfit']">What We Offer</h2>
            <ul className="space-y-3 mb-8">
              {service.features.map((feature, index) => (
                <li key={index} className="flex items-start text-slate-300">
                  <CheckCircle size={20} className="text-cyan-400 mr-3 mt-0.5 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            <h2 className="text-2xl font-semibold text-white mb-4 font-['Outfit']">Key Benefits</h2>
            <div className="grid grid-cols-2 gap-4">
              {service.benefits.map((benefit, index) => (
                <div key={index} className="backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 rounded-lg p-4">
                  <p className="text-slate-300 text-sm">{benefit}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 rounded-2xl p-8 sticky top-32">
              <h2 className="text-2xl font-bold text-white mb-2 font-['Outfit']">Get Started Today</h2>
              <p className="text-slate-400 mb-6">Fill out the form below and we'll get back to you within 24 hours.</p>

              <form onSubmit={handleSubmit} className="space-y-4" data-testid="service-inquiry-form">
                <div>
                  <label htmlFor="name" className="block text-white font-medium mb-2 text-sm">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                    placeholder="Your name"
                    data-testid="form-name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-white font-medium mb-2 text-sm">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                    placeholder="your@email.com"
                    data-testid="form-email"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-white font-medium mb-2 text-sm">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                    placeholder="+91 XXXXX XXXXX"
                    data-testid="form-phone"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-white font-medium mb-2 text-sm">Company Name</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                    placeholder="Your company"
                    data-testid="form-company"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-white font-medium mb-2 text-sm">Project Details *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                    placeholder="Tell us about your project..."
                    data-testid="form-message"
                  />
                </div>

                {submitStatus === 'error' && (
                  <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400" data-testid="form-error">
                    Something went wrong. Please try again or contact us directly.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  data-testid="form-submit"
                >
                  {isSubmitting ? 'Submitting...' : 'Request a Quote'}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetailPage;