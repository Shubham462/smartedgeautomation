import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { 
      name: 'Invoicing Tool', 
      href: '/invoice-tool',
      dropdown: [
        { name: 'Overview', href: '/invoice-tool' },
        { name: 'Features', href: '/invoice-tool/features' },
        { name: 'Pricing', href: '/invoice-tool/pricing' },
        { name: 'Login', href: '/invoice-tool/login' }
      ]
    },
    { name: 'Services', href: '/services' },
    { name: 'About Us', href: '/about' },
    { name: 'Our Team', href: '/team' },
    { name: 'Blog', href: '/blog' }
  ];

  const isActive = (href) => {
    return location.pathname === href;
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'backdrop-blur-xl bg-slate-900/80 border-b border-slate-700/50 shadow-2xl'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link
              to="/"
              className="flex items-center"
              data-testid="navbar-logo"
            >
              <motion.img 
                whileHover={{ scale: 1.05 }}
                src="https://customer-assets.emergentagent.com/job_edge-innovate/artifacts/wap7u14g_Smart_edge__1_-removebg-preview.png" 
                alt="Smart Edge Automation" 
                className="h-12 w-auto"
              />
            </Link>

            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <div key={link.name} className="relative group">
                  {link.dropdown ? (
                    <>
                      <button
                        onMouseEnter={() => setOpenDropdown(link.name)}
                        onMouseLeave={() => setOpenDropdown(null)}
                        className={`flex items-center space-x-1 font-medium transition-colors duration-200 ${
                          isActive(link.href)
                            ? 'text-cyan-400'
                            : 'text-slate-300 hover:text-white'
                        }`}
                        data-testid={`nav-link-${link.name.toLowerCase().replace(' ', '-')}`}
                      >
                        <span>{link.name}</span>
                        <ChevronDown size={16} />
                      </button>
                      
                      <AnimatePresence>
                        {openDropdown === link.name && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ duration: 0.2 }}
                            onMouseEnter={() => setOpenDropdown(link.name)}
                            onMouseLeave={() => setOpenDropdown(null)}
                            className=\"absolute top-full left-0 mt-2 w-48 backdrop-blur-xl bg-slate-900/95 border border-slate-700/50 rounded-xl shadow-2xl py-2\"
                          >
                            {link.dropdown.map((item, index) => (
                              <Link
                                key={index}
                                to={item.href}
                                className=\"block px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-800/50 transition-colors\"
                              >
                                {item.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      to={link.href}
                      className={`font-medium transition-colors duration-200 ${
                        isActive(link.href)
                          ? 'text-cyan-400'
                          : 'text-slate-300 hover:text-white'
                      }`}
                      data-testid={`nav-link-${link.name.toLowerCase().replace(' ', '-')}`}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
              <Link
                to="/contact"
                className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-200"
                data-testid="nav-cta-button"
              >
                Get Started
              </Link>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-white p-2"
              data-testid="mobile-menu-toggle"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <div className="absolute right-0 top-0 bottom-0 w-64 bg-slate-900 border-l border-slate-700 shadow-2xl">
              <div className="flex flex-col space-y-6 p-8 pt-24">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-lg font-medium transition-colors duration-200 ${
                      isActive(link.href)
                        ? 'text-cyan-400'
                        : 'text-slate-300 hover:text-white'
                    }`}
                    data-testid={`mobile-nav-link-${link.name.toLowerCase().replace(' ', '-')}`}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link
                  to="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full font-semibold text-center hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-200"
                  data-testid="mobile-nav-cta-button"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;