import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const ThankYouPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0B1120] pt-32 pb-24 flex items-center justify-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
          className="w-24 h-24 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-8"
        >
          <CheckCircle className="text-white" size={48} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 font-['Outfit']">
            Thank You for Reaching Out!
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed mb-8">
            We've received your inquiry and our team will get back to you within 24 hours.
            We're excited to discuss how we can help transform your business!
          </p>

          <div className="backdrop-blur-xl bg-slate-900/40 border border-slate-700/50 rounded-2xl p-8 mb-8">
            <h2 className="text-xl font-semibold text-white mb-4 font-['Outfit']">What Happens Next?</h2>
            <div className="space-y-4 text-left">
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center flex-shrink-0 mt-1 mr-4">
                  <span className="font-semibold">1</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Review</h3>
                  <p className="text-slate-400 text-sm">Our team will carefully review your requirements</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center flex-shrink-0 mt-1 mr-4">
                  <span className="font-semibold">2</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Contact</h3>
                  <p className="text-slate-400 text-sm">We'll reach out to schedule a consultation call</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center flex-shrink-0 mt-1 mr-4">
                  <span className="font-semibold">3</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Proposal</h3>
                  <p className="text-slate-400 text-sm">Receive a customized proposal tailored to your needs</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Link
              to="/"
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full font-semibold inline-flex items-center space-x-2 hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-200"
              data-testid="back-to-home"
            >
              <span>Back to Home</span>
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/services"
              className="px-8 py-4 bg-white/5 backdrop-blur-sm border border-slate-700 text-white rounded-full font-semibold hover:bg-white/10 hover:border-cyan-500/50 transition-all duration-200"
            >
              Explore Services
            </Link>
          </div>

          <div className="border-t border-slate-700/50 pt-8">
            <p className="text-slate-400 mb-4">Need immediate assistance?</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:+917559509353"
                className="flex items-center space-x-2 text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <Phone size={18} />
                <span>+91 75595 09353</span>
              </a>
              <span className="hidden sm:block text-slate-600">|</span>
              <a
                href="mailto:info@smartedgeautomation360.com"
                className="flex items-center space-x-2 text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <Mail size={18} />
                <span>info@smartedgeautomation360.com</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ThankYouPage;