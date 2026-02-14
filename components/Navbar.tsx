import React, { useState, useEffect } from 'react';
import { Menu, X, Share2, Check } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleShare = async () => {
    try {
        await navigator.clipboard.writeText(window.location.href);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
        console.error('Failed to copy:', err);
    }
  };

  const navLinks = [
    { name: 'Overview', href: '#overview' },
    { name: 'Services', href: '#services' },
    { name: 'Case Studies', href: '#cases' },
    { name: 'Testimonials', href: '#testimonials' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b border-white/0 ${
        isScrolled 
          ? 'bg-background/70 backdrop-blur-xl border-white/10 shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-lg opacity-80"></div>
              <span className="text-xl font-heading font-bold text-white tracking-tight">
                Lattice<span className="font-light text-slate-400">Solutions</span>
              </span>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
              
              {/* Share Button (Icon only) */}
              <button
                onClick={handleShare}
                className="p-2 text-slate-300 hover:text-white transition-colors relative"
                title="Copy Link to Share"
               >
                 {isCopied ? <Check size={20} className="text-emerald-400" /> : <Share2 size={20} />}
               </button>

              <a
                href="#contact"
                className="px-4 py-2 text-sm font-medium text-white bg-white/10 border border-white/10 rounded-full hover:bg-white/20 transition-all duration-200 backdrop-blur-sm"
              >
                Contact Us
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-white/10 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-xl border-b border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-white/10"
              >
                {link.name}
              </a>
            ))}
            <button
               onClick={() => {
                   handleShare();
                   // Keep menu open briefly to show feedback
               }}
               className="flex items-center gap-2 w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-white/10"
            >
              {isCopied ? <Check size={18} className="text-emerald-400" /> : <Share2 size={18} />}
              {isCopied ? "Link Copied!" : "Share Link"}
            </button>
            <a
               href="#contact"
               onClick={() => setIsOpen(false)}
               className="block px-3 py-2 rounded-md text-base font-medium text-indigo-400 hover:text-indigo-300"
            >
              Contact Us
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;