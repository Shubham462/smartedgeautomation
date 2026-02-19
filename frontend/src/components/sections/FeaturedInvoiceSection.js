import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, FileText, Calculator, Download, Mail, TrendingUp, Users, ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const FeaturedInvoiceSection = () => {
  const [showDropdown, setShowDropdown] = useState(false);

  const features = [
    { icon: FileText, text: 'Custom Invoice Templates' },
    { icon: Calculator, text: 'GST & Tax Calculation' },
    { icon: Download, text: 'Download PDF' },
    { icon: Mail, text: 'Email Invoice to Clients' },
    { icon: TrendingUp, text: 'Payment Tracking' },
    { icon: Users, text: 'Client Management Dashboard' }
  ];

  return (
    <section className="bg-gradient-to-br from-white via-blue-50 to-cyan-50 py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] bg-[size:40px_40px]" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Cpath d='M0 40L40 0' stroke='rgba(59,130,246,0.05)' stroke-width='1'/%3E%3C/svg%3E')" }} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-semibold mb-6">
              <FileText size={16} />
              <span>New Service Launch</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 font-['Outfit']">
              Smart Invoice Pro
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 mt-2">
                Professional Invoice & Billing System
              </span>
            </h1>

            <h2 className="text-2xl md:text-3xl font-semibold text-slate-700 mb-4">
              Create & Send Professional Invoices in Seconds.
            </h2>

            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              An easy-to-use invoice and billing solution for doctors, freelancers, consultants, and small businesses. Generate invoices, track payments, and manage clients — all in one place.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                    className="flex items-center space-x-3"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
                      <Icon className="text-white" size={20} />
                    </div>
                    <span className="text-slate-700 font-medium">{feature.text}</span>
                  </motion.div>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/invoice-tool"
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-200 group"
                data-testid="invoice-cta-try"
              >
                <span>Try Invoice Maker</span>
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/invoice-tool/features"
                className="inline-flex items-center justify-center px-8 py-4 bg-white border-2 border-blue-600 text-blue-600 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all duration-200"
                data-testid="invoice-cta-features"
              >
                View Features
              </Link>
            </div>

            <div className="mt-8 flex items-center space-x-6 text-sm text-slate-600">
              <div className="flex items-center space-x-2">
                <Check size={16} className="text-green-600" />
                <span>No Credit Card Required</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check size={16} className="text-green-600" />
                <span>Free Trial Available</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white p-4">
              <img
                src="https://images.unsplash.com/photo-1554224155-6726b3ff858f"
                alt="Invoice Dashboard Mockup"
                className="w-full h-auto rounded-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-cyan-600/10 rounded-lg" />
            </div>
            
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full opacity-20 blur-3xl" />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full opacity-20 blur-3xl" />
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-20" />
    </section>
  );
};

export default FeaturedInvoiceSection;