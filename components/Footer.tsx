import React from 'react';
import { Mail, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-surface border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-heading font-bold text-white mb-6">
              Ready for Decision-Ready Analytics?
            </h2>
            <p className="text-slate-400 text-lg mb-8 max-w-md">
              Let's discuss how independent review and proper governance can build trust in your data.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="mailto:contact@latticesolutions.com" 
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition-colors font-medium"
              >
                <Mail size={18} />
                Contact Us
              </a>
              <a 
                href="#" 
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/5 text-white border border-white/10 rounded-lg hover:bg-white/10 transition-colors font-medium"
              >
                <Linkedin size={18} />
                LinkedIn
              </a>
            </div>
          </div>
          
          <div className="md:text-right">
             <div className="inline-block p-8 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm">
                <p className="text-slate-300 font-medium mb-2">Ideal for:</p>
                <ul className="text-slate-400 space-y-2 text-sm text-left">
                    <li>• Senior executives needing a second opinion</li>
                    <li>• Teams preparing for audit or public scrutiny</li>
                    <li>• Organizations scaling AI/ML without a roadmap</li>
                    <li>• Teams needing hands-on help to productionize analytics</li>
                </ul>
             </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Lattice Solutions LLC. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs">
            Designed for Trust. Built for Decisions.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;