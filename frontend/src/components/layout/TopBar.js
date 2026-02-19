import React from 'react';
import { Phone, Mail } from 'lucide-react';

const TopBar = () => {
  return (
    <div className="bg-slate-950 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-10 text-sm">
          <div className="flex items-center space-x-8">
            <a 
              href="tel:+917559509353" 
              className="flex items-center space-x-2 text-slate-300 hover:text-cyan-400 transition-colors"
              data-testid="topbar-phone"
            >
              <Phone size={14} />
              <span>+91 75595 09353</span>
            </a>
            <a 
              href="mailto:info@smartedgeautomation360.com" 
              className="hidden md:flex items-center space-x-2 text-slate-300 hover:text-cyan-400 transition-colors"
            >
              <Mail size={14} />
              <span>info@smartedgeautomation360.com</span>
            </a>
          </div>
          <div className="text-slate-400 text-xs">
            <span>India | Business Automation Experts</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;