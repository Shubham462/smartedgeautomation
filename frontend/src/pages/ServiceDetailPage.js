import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Globe, Smartphone, Bot, Database, Palette, Zap, 
  CheckCircle, ArrowRight, ChevronRight, Home,
  ShoppingCart, Calendar, FileText, Layout,
  Cpu, Layers, Smartphone as MobileIcon, Code,
  PenTool, Award, Star, TrendingUp,
  MessageSquare, Mail, Settings, Clock,
  Users, BarChart3, Repeat, Bell,
  Target, DollarSign, Rocket,
  Phone
} from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const ServiceDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Service data with exact content from requirements
  const services = {
    'website-development': {
      icon: Globe,
      title: 'Website Development',
      headline: 'High-Converting Websites Built for Growth',
      subheadline: 'Custom business websites, e-commerce platforms, and landing pages designed to convert visitors into paying customers.',
      ctaText: 'Get a Free Website Consultation',
      gradient: 'from-blue-500 to-cyan-500',
      section1Title: 'What We Build',
      section1Items: [
        { icon: Globe, text: 'Business Websites' },
        { icon: ShoppingCart, text: 'E-Commerce Stores' },
        { icon: FileText, text: 'Landing Pages' },
        { icon: Calendar, text: 'Booking Systems' }
      ],
      section2Title: 'Why Choose Us',
      section2Items: [
        'Mobile Responsive',
        'SEO Optimized',
        'Fast Loading Speed',
        'Conversion Focused Design'
      ],
      ctaHeadline: 'Your Website Should Work As Your 24/7 Sales Machine',
      ctaButton: 'Start Your Project'
    },
    'application-development': {
      icon: Smartphone,
      title: 'Application Development',
      headline: 'Custom Applications Built for Performance & Scale',
      subheadline: 'We design and develop web and mobile applications tailored to your business needs.',
      ctaText: 'Discuss Your App Idea',
      gradient: 'from-cyan-500 to-blue-600',
      section1Title: 'Our Services',
      section1Items: [
        { icon: Layout, text: 'Web Applications' },
        { icon: MobileIcon, text: 'Mobile Apps' },
        { icon: Layers, text: 'SaaS Platforms' },
        { icon: Code, text: 'Progressive Web Apps' }
      ],
      section2Title: 'Development Process',
      section2Items: [
        'Planning',
        'Design',
        'Development',
        'Testing & Deployment'
      ],
      isProcess: true,
      ctaHeadline: "Let's Build Your Next Big App",
      ctaButton: 'Start App Development'
    },
    'creative-design': {
      icon: Palette,
      title: 'Creative Design',
      headline: 'Creative Design That Elevates Your Brand',
      subheadline: 'Professional UI/UX, branding, and design solutions that make your business stand out.',
      ctaText: 'Start Your Design Project',
      gradient: 'from-purple-500 to-pink-500',
      section1Title: 'Our Design Services',
      section1Items: [
        { icon: PenTool, text: 'UI/UX Design' },
        { icon: Award, text: 'Brand Identity' },
        { icon: Star, text: 'Logo Design' },
        { icon: TrendingUp, text: 'Marketing Creatives' }
      ],
      section2Title: 'Why It Matters',
      section2Items: [
        'Strong First Impression',
        'Better User Experience',
        'Higher Conversion Rates'
      ],
      ctaHeadline: 'Your Brand Deserves to Stand Out',
      ctaButton: 'Get Design Consultation'
    },
    'ai-automation': {
      icon: Bot,
      title: 'AI Automation',
      headline: 'AI Automation That Saves 20+ Hours Per Week',
      subheadline: 'We help businesses automate repetitive tasks, qualify leads automatically, and streamline operations using AI.',
      ctaText: 'Get Free Automation Audit',
      gradient: 'from-green-500 to-emerald-500',
      section1Title: 'Problems We Solve',
      section1Items: [
        { icon: Clock, text: 'Manual repetitive tasks' },
        { icon: Users, text: 'Slow lead response' },
        { icon: Bell, text: 'Poor follow-up systems' },
        { icon: Settings, text: 'High operational workload' }
      ],
      section2Title: 'Our AI Solutions',
      section2Items: [
        'AI Chatbots',
        'Workflow Automation',
        'Email Automation',
        'CRM Integrations',
        'Appointment Booking Systems'
      ],
      section3Title: 'Our Process',
      section3Items: [
        'Automation Audit',
        'Strategy Design',
        'Implementation',
        'Optimization'
      ],
      hasThreeSection: true,
      ctaHeadline: 'Automate Your Business & Focus on Growth',
      ctaButton: 'Schedule Free Strategy Call'
    },
    'crm-solutions': {
      icon: Database,
      title: 'CRM Solutions',
      headline: 'Smart CRM Systems That Organize & Grow Your Business',
      subheadline: 'Custom CRM solutions designed to manage leads, automate follow-ups, and improve customer relationships.',
      ctaText: 'Get CRM Setup',
      gradient: 'from-orange-500 to-red-500',
      section1Title: 'CRM Features',
      section1Items: [
        { icon: Target, text: 'Lead Tracking' },
        { icon: BarChart3, text: 'Sales Pipeline Management' },
        { icon: Repeat, text: 'Automated Follow-Ups' },
        { icon: TrendingUp, text: 'Reporting Dashboard' }
      ],
      section2Title: 'Benefits',
      section2Items: [
        'Never Lose a Lead',
        'Faster Response Time',
        'Better Sales Tracking'
      ],
      ctaHeadline: 'Stop Losing Leads. Start Managing Them Smartly',
      ctaButton: 'Book CRM Consultation'
    },
    'business-automation': {
      icon: Zap,
      title: 'Business Automation',
      headline: 'End-to-End Business Automation for Maximum Efficiency',
      subheadline: 'Automate operations, integrate systems, and remove bottlenecks from your business workflow.',
      ctaText: 'Get Automation Plan',
      gradient: 'from-yellow-500 to-orange-500',
      section1Title: 'What We Automate',
      section1Items: [
        { icon: Settings, text: 'Internal Workflows' },
        { icon: Users, text: 'Client Onboarding' },
        { icon: DollarSign, text: 'Payment Systems' },
        { icon: BarChart3, text: 'Reporting & Analytics' }
      ],
      section2Title: 'Results You Get',
      section2Items: [
        'Increased Productivity',
        'Reduced Costs',
        'Faster Operations'
      ],
      ctaHeadline: 'Work Smarter. Scale Faster',
      ctaButton: 'Start Automation'
    }
  };

  const service = services[slug];

  // Get related services (excluding current)
  const relatedServices = Object.entries(services)
    .filter(([key]) => key !== slug)
    .slice(0, 3)
    .map(([key, value]) => ({ slug: key, ...value }));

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
        name: formData.name,
        email: formData.email,
        service: service.title,
        message: `Phone: ${formData.phone} | Company: ${formData.company} | Message: ${formData.message}`
      };

      await axios.post(`${BACKEND_URL}/api/contact`, submissionData);
      navigate('/thank-you');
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
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-[#0B1120]"
    >
      {/* Breadcrumb Navigation */}
      <div className="pt-28 pb-4 border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm" data-testid="breadcrumb">
            <Link to="/" className="text-slate-400 hover:text-white flex items-center transition-colors">
              <Home size={14} className="mr-1" />
              Home
            </Link>
            <ChevronRight size={14} className="text-slate-600" />
            <Link to="/services" className="text-slate-400 hover:text-white transition-colors">
              Services
            </Link>
            <ChevronRight size={14} className="text-slate-600" />
            <span className="text-cyan-400">{service.title}</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="pt-16 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className={`absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-r ${service.gradient} opacity-10 rounded-full blur-3xl`} />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${service.gradient} flex items-center justify-center mb-8`}>
                <Icon className="text-white" size={40} />
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-['Outfit'] leading-tight" data-testid="hero-headline">
                {service.headline}
              </h1>
              
              <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-3xl">
                {service.subheadline}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="#contact-form"
                  className={`inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r ${service.gradient} text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-300 group`}
                  data-testid="hero-cta"
                >
                  {service.ctaText}
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </a>
                <a 
                  href="tel:+917559509353"
                  className="inline-flex items-center justify-center px-8 py-4 border border-slate-600 text-white rounded-xl font-semibold hover:border-cyan-500 hover:bg-cyan-500/10 transition-all duration-300"
                >
                  <Phone size={20} className="mr-2" />
                  +91 75595 09353
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 1 - What We Build / Services / Problems */}
      <section className="py-20 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white font-['Outfit']">
              {service.section1Title}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.section1Items.map((item, index) => {
              const ItemIcon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 rounded-2xl p-6 hover:border-cyan-500/50 hover:transform hover:scale-105 transition-all duration-300 text-center"
                  data-testid={`section1-item-${index}`}
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${service.gradient} flex items-center justify-center mx-auto mb-4`}>
                    <ItemIcon className="text-white" size={28} />
                  </div>
                  <h3 className="text-lg font-semibold text-white font-['Outfit']">{item.text}</h3>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2 - Why Choose Us / Process / Benefits */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 font-['Outfit']">
                {service.section2Title}
              </h2>

              <ul className="space-y-4">
                {service.section2Items.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center text-lg text-slate-300"
                    data-testid={`section2-item-${index}`}
                  >
                    {service.isProcess ? (
                      <span className={`w-10 h-10 rounded-full bg-gradient-to-r ${service.gradient} flex items-center justify-center mr-4 text-white font-bold text-sm`}>
                        {index + 1}
                      </span>
                    ) : (
                      <CheckCircle size={24} className="text-green-400 mr-4 flex-shrink-0" />
                    )}
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className={`w-full h-[350px] rounded-3xl bg-gradient-to-br ${service.gradient} p-1`}>
                <div className="w-full h-full rounded-3xl bg-[#0B1120] flex items-center justify-center">
                  <Icon className="text-white/20" size={150} />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 3 - Process (Only for AI Automation) */}
      {service.hasThreeSection && service.section3Title && (
        <section className="py-20 bg-slate-900/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white font-['Outfit']">
                {service.section3Title}
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-4 gap-6">
              {service.section3Items.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="relative"
                  data-testid={`section3-item-${index}`}
                >
                  {index < 3 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-cyan-500/50 to-transparent" />
                  )}
                  <div className="backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 rounded-2xl p-6 hover:border-cyan-500/50 transition-all duration-300 text-center">
                    <span className={`w-12 h-12 rounded-full bg-gradient-to-r ${service.gradient} flex items-center justify-center mx-auto mb-4 text-white font-bold`}>
                      {index + 1}
                    </span>
                    <h3 className="text-lg font-semibold text-white font-['Outfit']">{item}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA Section with Contact Form */}
      <section id="contact-form" className={`py-24 ${service.hasThreeSection ? '' : 'bg-slate-900/30'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 font-['Outfit']">
                {service.ctaHeadline}
              </h2>

              <div className="space-y-4 mb-8">
                <a href="tel:+917559509353" className="flex items-center text-slate-300 hover:text-white transition-colors">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${service.gradient} flex items-center justify-center mr-4`}>
                    <Phone className="text-white" size={20} />
                  </div>
                  <div>
                    <div className="text-sm text-slate-400">Call us</div>
                    <div className="font-semibold">+91 75595 09353</div>
                  </div>
                </a>
                <a href="mailto:info@smartedgeautomation360.com" className="flex items-center text-slate-300 hover:text-white transition-colors">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${service.gradient} flex items-center justify-center mr-4`}>
                    <Mail className="text-white" size={20} />
                  </div>
                  <div>
                    <div className="text-sm text-slate-400">Email us</div>
                    <div className="font-semibold">info@smartedgeautomation360.com</div>
                  </div>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 rounded-3xl p-8">
                <h3 className="text-2xl font-bold text-white mb-2 font-['Outfit']">{service.ctaButton}</h3>
                <p className="text-slate-400 mb-6">Fill out the form and we'll get back within 24 hours.</p>

                <form onSubmit={handleSubmit} className="space-y-4" data-testid="service-inquiry-form">
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                      placeholder="Your Name *"
                      data-testid="form-name"
                    />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                      placeholder="Email *"
                      data-testid="form-email"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                      placeholder="Phone *"
                      data-testid="form-phone"
                    />
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                      placeholder="Company Name"
                      data-testid="form-company"
                    />
                  </div>

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                    placeholder="Tell us about your project..."
                    data-testid="form-message"
                  />

                  {submitStatus === 'error' && (
                    <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-400" data-testid="form-error">
                      Something went wrong. Please try again or contact us directly.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full px-8 py-4 bg-gradient-to-r ${service.gradient} text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed`}
                    data-testid="form-submit"
                  >
                    {isSubmitting ? 'Submitting...' : service.ctaButton}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Explore Other Services */}
      <section className="py-24 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-cyan-400 font-semibold text-sm uppercase tracking-widest">More Solutions</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 font-['Outfit']">
              Explore Other Services
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {relatedServices.map((relatedService, index) => {
              const RelatedIcon = relatedService.icon;
              return (
                <motion.div
                  key={relatedService.slug}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link 
                    to={`/services/${relatedService.slug}`}
                    className="group block"
                    data-testid={`related-service-${relatedService.slug}`}
                  >
                    <div className="backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 rounded-2xl p-6 hover:border-cyan-500/50 hover:transform hover:scale-105 transition-all duration-300 h-full">
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${relatedService.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        <RelatedIcon className="text-white" size={28} />
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-2 font-['Outfit'] group-hover:text-cyan-400 transition-colors">
                        {relatedService.title}
                      </h3>
                      <p className="text-slate-400 text-sm mb-4 line-clamp-2">{relatedService.subheadline}</p>
                      <div className="flex items-center text-cyan-400 font-semibold text-sm group-hover:translate-x-2 transition-transform">
                        Learn More <ArrowRight size={16} className="ml-2" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Floating Consultation Button */}
      <a
        href="#contact-form"
        className="fixed bottom-24 left-6 z-40 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full font-semibold shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hidden md:flex items-center"
        data-testid="floating-consultation-btn"
      >
        <Calendar size={20} className="mr-2" />
        Book Free Consultation
      </a>
    </motion.div>
  );
};

export default ServiceDetailPage;
