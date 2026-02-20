import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'About Us', href: '/about' },
    { name: 'Our Team', href: '/team' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' }
  ];

  const services = [
    { name: 'Website Development', href: '/services/website-development' },
    { name: 'Mobile Applications', href: '/services/application-development' },
    { name: 'AI Automation', href: '/services/ai-automation' },
    { name: 'CRM Solutions', href: '/services/crm-solutions' },
    { name: 'Creative Design', href: '/services/creative-design' },
    { name: 'Business Automation', href: '/services/business-automation' }
  ];

  const socialLinks = [
    { Icon: Facebook, href: '#', label: 'Facebook' },
    { Icon: Twitter, href: '#', label: 'Twitter' },
    { Icon: Linkedin, href: '#', label: 'LinkedIn' },
    { Icon: Instagram, href: '#', label: 'Instagram' }
  ];

  return (
    <footer className="bg-[#020617] border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="mb-6">
              <img 
                src="https://customer-assets.emergentagent.com/job_edge-innovate/artifacts/wap7u14g_Smart_edge__1_-removebg-preview.png" 
                alt="Smart Edge Automation" 
                className="h-20 w-auto"
              />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Empowering businesses with cutting-edge automation and digital solutions.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-slate-800 hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-500 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-200"
                  data-testid={`footer-social-${label.toLowerCase()}`}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-6 font-['Outfit']">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-slate-400 hover:text-cyan-400 transition-colors duration-200 text-sm"
                    data-testid={`footer-link-${link.name.toLowerCase().replace(' ', '-')}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-6 font-['Outfit']">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    to={service.href}
                    className="text-slate-400 hover:text-cyan-400 transition-colors duration-200 text-sm"
                    data-testid={`footer-service-${service.name.toLowerCase().replace(/ /g, '-')}`}
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-6 font-['Outfit']">Get In Touch</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-slate-400 text-sm">
                <Mail size={18} className="mt-0.5 flex-shrink-0 text-cyan-400" />
                <a href="mailto:info@smartedgeautomation360.com" className="hover:text-cyan-400 transition-colors">
                  info@smartedgeautomation360.com
                </a>
              </li>
              <li className="flex items-start space-x-3 text-slate-400 text-sm">
                <Phone size={18} className="mt-0.5 flex-shrink-0 text-cyan-400" />
                <a href="tel:+917559509353" className="hover:text-cyan-400 transition-colors">
                  +91 75595 09353
                </a>
              </li>
              <li className="flex items-start space-x-3 text-slate-400 text-sm">
                <MapPin size={18} className="mt-0.5 flex-shrink-0 text-cyan-400" />
                <span>India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-slate-500 text-sm">
              © {currentYear} Smart Edge Automation. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-slate-500 hover:text-cyan-400 text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-slate-500 hover:text-cyan-400 text-sm transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;