import React from 'react';
import { Reveal } from './Reveal';
import { ArrowRight, ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="overview" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-mesh bg-cover bg-no-repeat">
      {/* Decorative Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <Reveal width="100%">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
            <span className="text-xs font-medium tracking-wide text-indigo-200 uppercase">Senior-Led Advisory</span>
          </div>
        </Reveal>

        <Reveal width="100%" delay={200}>
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-white tracking-tight mb-6 leading-tight">
            Decision-Ready Analytics & AI
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-purple-300">
              Built to Be Trusted
            </span>
          </h1>
        </Reveal>

        <Reveal width="100%" delay={400}>
          <p className="mt-4 text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            We help organizations design, review, and govern high-stakes analytics — from forecasting frameworks to model validation to production pipelines — so leaders can act with confidence.
          </p>
        </Reveal>

        <Reveal width="100%" delay={600}>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-900 rounded-full font-semibold text-sm hover:bg-slate-100 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]"
            >
              Start a Conversation
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="px-8 py-4 text-sm font-medium text-white border border-white/10 rounded-full hover:bg-white/5 transition-colors"
            >
              Explore Services
            </a>
          </div>
        </Reveal>
      </div>
      
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce opacity-50">
        <ChevronDown size={24} className="text-white" />
      </div>
    </section>
  );
};

export default Hero;