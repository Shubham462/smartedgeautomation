import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Globe, Smartphone, Bot, Database, Palette, Zap, 
  CheckCircle, ArrowRight, ChevronRight, Home,
  Target, Lightbulb, Rocket, BarChart3,
  AlertTriangle, Clock, DollarSign, Users,
  Phone, Mail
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

  // Comprehensive service data
  const services = {
    'website-development': {
      icon: Globe,
      title: 'Website Development',
      headline: 'Build a Website That Converts Visitors Into Customers',
      subheadline: 'Custom, high-performance websites designed to grow your business 24/7',
      ctaText: 'Book Free Consultation',
      gradient: 'from-blue-500 to-cyan-500',
      problems: [
        { icon: Clock, title: 'Outdated Website', desc: 'Your current website looks old and doesn\'t reflect your brand quality' },
        { icon: AlertTriangle, title: 'Poor User Experience', desc: 'Visitors leave because navigation is confusing and pages load slowly' },
        { icon: DollarSign, title: 'Low Conversion Rates', desc: 'Traffic comes but nobody fills forms or makes purchases' },
        { icon: Users, title: 'Not Mobile Friendly', desc: 'Over 60% of visitors use mobile, but your site doesn\'t work well on phones' }
      ],
      solutions: [
        'Modern, responsive design that works perfectly on all devices',
        'SEO-optimized structure to rank higher on Google',
        'Fast-loading pages (under 3 seconds) for better user experience',
        'Conversion-focused layouts with clear calls-to-action',
        'Secure hosting with SSL certificates included',
        'Easy-to-use content management system',
        'Integration with analytics, CRM, and marketing tools',
        'Ongoing maintenance and support'
      ],
      process: [
        { step: 1, title: 'Discovery & Strategy', desc: 'We analyze your business, competitors, and target audience to create a winning strategy' },
        { step: 2, title: 'Design & Planning', desc: 'Custom wireframes and designs are created for your approval before development begins' },
        { step: 3, title: 'Development & Testing', desc: 'Our team builds your website using latest technologies with rigorous quality testing' },
        { step: 4, title: 'Launch & Optimization', desc: 'We deploy your site, set up analytics, and continuously optimize for performance' }
      ],
      ctaHeadline: 'Ready to Transform Your Online Presence?',
      ctaSubtext: 'Get a free website audit and consultation worth $500',
      ctaButton: 'Schedule Free Strategy Call'
    },
    'application-development': {
      icon: Smartphone,
      title: 'Application Development',
      headline: 'Turn Your App Idea Into Reality',
      subheadline: 'Custom mobile and web applications built for scale, performance, and user delight',
      ctaText: 'Get Free App Consultation',
      gradient: 'from-cyan-500 to-blue-600',
      problems: [
        { icon: Clock, title: 'Manual Processes', desc: 'Your team wastes hours on tasks that could be automated with an app' },
        { icon: AlertTriangle, title: 'No Mobile Presence', desc: 'Customers expect mobile apps but you don\'t have one' },
        { icon: DollarSign, title: 'High Development Costs', desc: 'Previous agencies quoted astronomical prices with unclear deliverables' },
        { icon: Users, title: 'Poor User Retention', desc: 'Existing app has bugs and users abandon it after first use' }
      ],
      solutions: [
        'Native iOS and Android app development',
        'Cross-platform solutions using React Native & Flutter',
        'Progressive Web Apps (PWA) for web-first approach',
        'Seamless API integrations with existing systems',
        'Real-time features: chat, notifications, live updates',
        'Secure authentication and data encryption',
        'App Store & Play Store deployment',
        'Post-launch support and feature updates'
      ],
      process: [
        { step: 1, title: 'Discovery & Strategy', desc: 'Define app requirements, user flows, and technical architecture' },
        { step: 2, title: 'UI/UX Design', desc: 'Create intuitive interfaces with interactive prototypes for testing' },
        { step: 3, title: 'Agile Development', desc: 'Build features in sprints with regular demos and feedback loops' },
        { step: 4, title: 'Launch & Scale', desc: 'Deploy to app stores, monitor performance, and iterate based on user data' }
      ],
      ctaHeadline: 'Let\'s Build Your Next Big App',
      ctaSubtext: 'Free technical consultation and project roadmap',
      ctaButton: 'Get Free App Roadmap'
    },
    'creative-design': {
      icon: Palette,
      title: 'Creative Design',
      headline: 'Design That Makes Your Brand Unforgettable',
      subheadline: 'World-class UI/UX and brand identity that captivates your audience and drives results',
      ctaText: 'Book Free Design Consultation',
      gradient: 'from-purple-500 to-pink-500',
      problems: [
        { icon: Clock, title: 'Inconsistent Branding', desc: 'Your brand looks different across platforms, confusing customers' },
        { icon: AlertTriangle, title: 'Outdated Visual Identity', desc: 'Your logo and design feel stuck in the past decade' },
        { icon: DollarSign, title: 'Low Engagement', desc: 'Social posts and marketing materials don\'t get attention' },
        { icon: Users, title: 'Poor User Experience', desc: 'Users find your interface confusing and hard to navigate' }
      ],
      solutions: [
        'Complete brand identity design (logo, colors, typography)',
        'Modern UI/UX design following latest trends',
        'Interactive prototypes for user testing',
        'Marketing collateral and social media templates',
        'Design systems for consistent branding',
        'Presentation and pitch deck design',
        'Packaging and print design',
        'Motion graphics and animations'
      ],
      process: [
        { step: 1, title: 'Brand Discovery', desc: 'Deep dive into your brand values, audience, and competitive landscape' },
        { step: 2, title: 'Concept Development', desc: 'Multiple creative directions with mood boards and initial concepts' },
        { step: 3, title: 'Design Refinement', desc: 'Iterate on chosen direction with your feedback until perfect' },
        { step: 4, title: 'Delivery & Guidelines', desc: 'Complete asset package with brand guidelines for consistent use' }
      ],
      ctaHeadline: 'Ready for a Brand Transformation?',
      ctaSubtext: 'Free brand audit and design recommendations',
      ctaButton: 'Get Free Brand Audit'
    },
    'ai-automation': {
      icon: Bot,
      title: 'AI Automation',
      headline: 'Automate Your Business & Save 20+ Hours Per Week with AI',
      subheadline: 'Intelligent automation solutions that work 24/7, reducing costs and boosting efficiency',
      ctaText: 'Get Free Automation Audit',
      gradient: 'from-green-500 to-emerald-500',
      problems: [
        { icon: Clock, title: 'Time-Consuming Tasks', desc: 'Your team spends hours on repetitive tasks that could be automated' },
        { icon: AlertTriangle, title: '24/7 Customer Support', desc: 'You can\'t afford round-the-clock support but customers expect instant responses' },
        { icon: DollarSign, title: 'High Labor Costs', desc: 'Rising wages for tasks that AI could handle at a fraction of the cost' },
        { icon: Users, title: 'Data Overload', desc: 'Too much data to analyze manually, missing valuable business insights' }
      ],
      solutions: [
        'Custom AI chatbots for customer support',
        'Intelligent process automation (IPA)',
        'Machine learning models for predictions',
        'Natural language processing solutions',
        'AI-powered data analysis and reporting',
        'Workflow automation with smart triggers',
        'Voice assistants and speech recognition',
        'Computer vision and image recognition'
      ],
      process: [
        { step: 1, title: 'Automation Audit', desc: 'Identify high-impact automation opportunities in your business' },
        { step: 2, title: 'Solution Design', desc: 'Design AI solutions tailored to your specific workflows' },
        { step: 3, title: 'Implementation', desc: 'Deploy AI systems with seamless integration to existing tools' },
        { step: 4, title: 'Optimization', desc: 'Monitor, train, and improve AI performance continuously' }
      ],
      ctaHeadline: 'Start Automating Your Business Today',
      ctaSubtext: 'Free automation audit worth $1,000',
      ctaButton: 'Get Free Automation Audit'
    },
    'crm-solutions': {
      icon: Database,
      title: 'CRM Solutions',
      headline: 'Never Lose Another Lead With Smart CRM',
      subheadline: 'Custom CRM systems that help you track, nurture, and convert leads into loyal customers',
      ctaText: 'Book Free CRM Consultation',
      gradient: 'from-orange-500 to-red-500',
      problems: [
        { icon: Clock, title: 'Lost Leads', desc: 'Potential customers slip through the cracks because there\'s no system' },
        { icon: AlertTriangle, title: 'No Sales Visibility', desc: 'You have no idea where deals stand or why they\'re stuck' },
        { icon: DollarSign, title: 'Manual Follow-ups', desc: 'Sales team forgets to follow up, losing warm leads' },
        { icon: Users, title: 'Scattered Data', desc: 'Customer info is spread across spreadsheets, emails, and sticky notes' }
      ],
      solutions: [
        'Custom CRM tailored to your sales process',
        'Automated lead capture and scoring',
        'Visual sales pipeline management',
        'Automated follow-up sequences',
        'Customer segmentation and targeting',
        'Integration with email, phone, and marketing tools',
        'Real-time analytics and reporting dashboards',
        'Mobile CRM app for on-the-go access'
      ],
      process: [
        { step: 1, title: 'Sales Audit', desc: 'Map your current sales process and identify bottlenecks' },
        { step: 2, title: 'CRM Design', desc: 'Design custom workflows, pipelines, and automation rules' },
        { step: 3, title: 'Implementation', desc: 'Set up CRM, migrate data, and integrate with your tools' },
        { step: 4, title: 'Training & Support', desc: 'Train your team and provide ongoing optimization support' }
      ],
      ctaHeadline: 'Stop Losing Leads Today',
      ctaSubtext: 'Free sales process audit and CRM recommendations',
      ctaButton: 'Get Free Sales Audit'
    },
    'business-automation': {
      icon: Zap,
      title: 'Business Automation',
      headline: '10X Your Productivity Without Hiring More Staff',
      subheadline: 'End-to-end automation that eliminates busywork and lets your team focus on growth',
      ctaText: 'Book Free Automation Consultation',
      gradient: 'from-yellow-500 to-orange-500',
      problems: [
        { icon: Clock, title: 'Repetitive Tasks', desc: 'Your team does the same manual tasks every day, wasting hours' },
        { icon: AlertTriangle, title: 'Human Errors', desc: 'Manual data entry leads to costly mistakes and rework' },
        { icon: DollarSign, title: 'Scaling Challenges', desc: 'Can\'t grow without hiring more people for operational tasks' },
        { icon: Users, title: 'Disconnected Systems', desc: 'Data lives in silos, requiring manual transfers between tools' }
      ],
      solutions: [
        'Workflow automation for repetitive processes',
        'Document processing and data extraction',
        'Email and communication automation',
        'System-to-system integrations (API/Zapier)',
        'Automated reporting and dashboards',
        'Invoice and payment processing',
        'HR and onboarding automation',
        'Custom automation scripts and bots'
      ],
      process: [
        { step: 1, title: 'Process Mapping', desc: 'Document all workflows and identify automation candidates' },
        { step: 2, title: 'ROI Analysis', desc: 'Calculate time and cost savings for each automation' },
        { step: 3, title: 'Implementation', desc: 'Build and deploy automations with minimal disruption' },
        { step: 4, title: 'Optimization', desc: 'Monitor performance and expand automation coverage' }
      ],
      ctaHeadline: 'Ready to Automate & Scale?',
      ctaSubtext: 'Free process audit and automation roadmap',
      ctaButton: 'Get Free Process Audit'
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
  const processIcons = [Target, Lightbulb, Rocket, BarChart3];

  return (
    <div className="min-h-screen bg-[#0B1120]">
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
      <section className="pt-16 pb-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className={`absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-r ${service.gradient} opacity-10 rounded-full blur-3xl`} />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${service.gradient} flex items-center justify-center mb-8`}>
                <Icon className="text-white" size={40} />
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-['Outfit'] leading-tight" data-testid="hero-headline">
                {service.headline}
              </h1>
              
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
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
                  Call Us Now
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className={`relative w-full h-[400px] rounded-3xl bg-gradient-to-br ${service.gradient} p-1`}>
                <div className="w-full h-full rounded-3xl bg-[#0B1120] flex items-center justify-center">
                  <Icon className="text-white/20" size={200} />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="py-24 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-red-400 font-semibold text-sm uppercase tracking-widest">Common Challenges</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 font-['Outfit']">
              Does This Sound Familiar?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.problems.map((problem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="backdrop-blur-xl bg-red-500/5 border border-red-500/20 rounded-2xl p-6 hover:border-red-500/40 transition-all duration-300"
                data-testid={`problem-${index}`}
              >
                <problem.icon className="text-red-400 mb-4" size={32} />
                <h3 className="text-lg font-semibold text-white mb-2 font-['Outfit']">{problem.title}</h3>
                <p className="text-slate-400 text-sm">{problem.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Solution Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-cyan-400 font-semibold text-sm uppercase tracking-widest">Our Solution</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 mb-6 font-['Outfit']">
                What Smart Edge Automation Delivers
              </h2>
              <p className="text-slate-300 text-lg mb-8">
                We don't just deliver projects—we deliver results. Here's what you get when you work with us:
              </p>

              <ul className="space-y-4">
                {service.solutions.map((solution, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-start text-slate-300"
                    data-testid={`solution-${index}`}
                  >
                    <CheckCircle size={20} className="text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                    {solution}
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
              <div className="backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 rounded-3xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { number: '500+', label: 'Projects Delivered' },
                    { number: '98%', label: 'Client Satisfaction' },
                    { number: '24/7', label: 'Support Available' },
                    { number: '10+', label: 'Years Experience' }
                  ].map((stat, index) => (
                    <div key={index} className="text-center p-4">
                      <div className={`text-3xl md:text-4xl font-bold bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent font-['Outfit']`}>
                        {stat.number}
                      </div>
                      <p className="text-slate-400 text-sm mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section className="py-24 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-cyan-400 font-semibold text-sm uppercase tracking-widest">Our Process</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 font-['Outfit']">
              How We Work
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {service.process.map((step, index) => {
              const StepIcon = processIcons[index];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="relative"
                  data-testid={`process-step-${index}`}
                >
                  {index < 3 && (
                    <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-cyan-500/50 to-transparent" />
                  )}
                  <div className="backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 rounded-2xl p-6 hover:border-cyan-500/50 transition-all duration-300 h-full">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${service.gradient} flex items-center justify-center mb-4`}>
                      <StepIcon className="text-white" size={24} />
                    </div>
                    <div className="text-cyan-400 font-semibold text-sm mb-2">Step {step.step}</div>
                    <h3 className="text-xl font-semibold text-white mb-2 font-['Outfit']">{step.title}</h3>
                    <p className="text-slate-400 text-sm">{step.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form CTA Section */}
      <section id="contact-form" className="py-24">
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
              <p className="text-xl text-slate-300 mb-8">
                {service.ctaSubtext}
              </p>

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
                <a href="mailto:info@smartedgeautomation.com" className="flex items-center text-slate-300 hover:text-white transition-colors">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${service.gradient} flex items-center justify-center mr-4`}>
                    <Mail className="text-white" size={20} />
                  </div>
                  <div>
                    <div className="text-sm text-slate-400">Email us</div>
                    <div className="font-semibold">info@smartedgeautomation.com</div>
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
                    <div>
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
                    </div>
                    <div>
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
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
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
                    </div>
                    <div>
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
                  </div>

                  <div>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                      placeholder="Tell us about your project..."
                      data-testid="form-message"
                    />
                  </div>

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
                      <p className="text-slate-400 text-sm mb-4">{relatedService.subheadline}</p>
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
    </div>
  );
};

export default ServiceDetailPage;
