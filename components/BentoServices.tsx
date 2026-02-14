import React from 'react';
import { Reveal } from './Reveal';
import { ShieldCheck, TrendingUp, Network, BookOpen, Database } from 'lucide-react';

const BentoServices: React.FC = () => {
  return (
    <section id="services" className="py-32 bg-background relative">
        {/* Background gradient blob */}
        <div className="absolute right-0 top-1/4 w-1/3 h-1/2 bg-indigo-900/20 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <Reveal width="100%">
            <h2 className="text-sm font-semibold text-indigo-400 tracking-wide uppercase mb-3">Our Expertise</h2>
            <h3 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">What We Deliver</h3>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Specialized advisory services designed for high-stakes environments where accuracy and explainability are non-negotiable.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(250px,auto)]">
          
          {/* Card 1: Forecasting (Large) */}
          <div className="md:col-span-2 md:row-span-1 group relative p-8 rounded-3xl bg-surface border border-white/5 hover:border-indigo-500/30 transition-all duration-500 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-6 text-indigo-400">
                  <TrendingUp size={24} />
                </div>
                <h4 className="text-2xl font-bold text-white mb-3">Forecasting & Scenario Analysis</h4>
                <p className="text-slate-400">
                  Move beyond single-point predictions. We build decision-ready forecasting frameworks that include scenarios, uncertainty ranges, and clear explainability for leadership.
                </p>
              </div>
              <div className="mt-6 pt-6 border-t border-white/5">
                <span className="text-sm text-indigo-400 font-medium">Common for: Strategic planning & Demand forecasting</span>
              </div>
            </div>
          </div>

          {/* Card 2: Model Review */}
          <div className="md:col-span-1 md:row-span-2 group relative p-8 rounded-3xl bg-surface border border-white/5 hover:border-indigo-500/30 transition-all duration-500 overflow-hidden flex flex-col">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-6 text-emerald-400">
              <ShieldCheck size={24} />
            </div>
            <h4 className="text-xl font-bold text-white mb-3">Independent Model & Analytics Review</h4>
            <p className="text-slate-400 flex-grow">
              A senior-level "sanity check" for your models. We assess methodology, assumptions, risks, and documentation to ensure your analytics can withstand audit and executive review.
            </p>
            <div className="mt-6 pt-6 border-t border-white/5">
                <span className="text-sm text-emerald-400 font-medium">Common for: Risk identification & Methodology validation</span>
            </div>
          </div>

          {/* Card 3: Governance */}
          <div className="md:col-span-1 group relative p-8 rounded-3xl bg-surface border border-white/5 hover:border-indigo-500/30 transition-all duration-500 overflow-hidden flex flex-col">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-6 text-amber-400">
              <BookOpen size={24} />
            </div>
            <h4 className="text-xl font-bold text-white mb-3">Analytics & AI Governance</h4>
            <p className="text-slate-400 text-sm flex-grow">
              Design frameworks for ownership, review, and documentation. We help you build the "rules of the road" for responsible AI adoption.
            </p>
            <div className="mt-6 pt-6 border-t border-white/5">
              <span className="text-sm text-amber-400 font-medium">Common for: AI adoption & Policy design</span>
            </div>
          </div>

          {/* Card 4: Production Readiness */}
          <div className="md:col-span-1 group relative p-8 rounded-3xl bg-surface border border-white/5 hover:border-indigo-500/30 transition-all duration-500 overflow-hidden flex flex-col">
            <div className="w-12 h-12 rounded-xl bg-sky-500/10 flex items-center justify-center mb-6 text-sky-400">
              <Network size={24} />
            </div>
            <h4 className="text-xl font-bold text-white mb-3">Program Operating Model</h4>
            <p className="text-slate-400 text-sm flex-grow">
              Clear roadmaps for moving from prototype to production. We define roles, responsibilities, and lifecycle processes.
            </p>
            <div className="mt-6 pt-6 border-t border-white/5">
              <span className="text-sm text-sky-400 font-medium">Common for: Scaling teams & Process definition</span>
            </div>
          </div>

          {/* Card 5: Data Engineering */}
          <div className="md:col-span-2 group relative p-8 rounded-3xl bg-surface border border-white/5 hover:border-indigo-500/30 transition-all duration-500 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center mb-6 text-violet-400">
                  <Database size={24} />
                </div>
                <h4 className="text-2xl font-bold text-white mb-3">Data Pipeline & Infrastructure</h4>
                <p className="text-slate-400">
                  Consolidate fragile, ad-hoc pipelines into reliable, maintainable systems. We build orchestration, testing, and monitoring so your data arrives on time and analysts can trust it.
                </p>
              </div>
              <div className="mt-6 pt-6 border-t border-white/5">
                <span className="text-sm text-violet-400 font-medium">Common for: Data reliability & Pipeline modernization</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BentoServices;