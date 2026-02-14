import React from 'react';
import { Reveal } from './Reveal';
import { AlertTriangle, BarChart2, FileQuestion, Users, Search, Clock, Database } from 'lucide-react';

const problems = [
  {
    icon: <BarChart2 className="text-rose-400" />,
    text: "Forecasts change monthly and lose credibility."
  },
  {
    icon: <FileQuestion className="text-amber-400" />,
    text: "Models are hard to explain, defend, or document."
  },
  {
    icon: <AlertTriangle className="text-orange-400" />,
    text: "Analytics works in notebooks but fails in production."
  },
  {
    icon: <Users className="text-indigo-400" />,
    text: "Unclear ownership creates bottlenecks."
  },
  {
    icon: <Search className="text-cyan-400" />,
    text: "Leadership wants scenarios, not just single numbers."
  },
  {
    icon: <Clock className="text-emerald-400" />,
    text: "Data arrives late or inconsistently, undermining downstream analysis."
  },
  {
    icon: <Database className="text-violet-400" />,
    text: "The team can prototype quickly but struggles to productionize."
  }
];

const Problems: React.FC = () => {
  return (
    <section className="py-24 bg-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Text Content */}
          <div>
            <Reveal>
              <h2 className="text-sm font-semibold text-indigo-400 tracking-wide uppercase mb-3">
                The Challenge
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <h3 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
                Why Standard Analytics Fail at the Executive Level
              </h3>
            </Reveal>
            <Reveal delay={400}>
              <p className="text-lg text-slate-400 leading-relaxed mb-8">
                Many organizations invest heavily in data, yet struggle to turn that data into trustworthy decisions. 
                We work best with leaders who already have analytics in place but face executive scrutiny, 
                audit pressure, or a lack of confidence in the numbers.
              </p>
            </Reveal>
          </div>

          {/* Right: Visual List */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-transparent rounded-3xl blur-2xl"></div>
            <div className="relative space-y-4">
              {problems.map((item, index) => (
                <Reveal key={index} delay={index * 100} width="100%">
                  <div className="group flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
                    <div className="p-3 rounded-lg bg-slate-950/50 border border-white/5 group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>
                    <p className="text-slate-300 font-medium">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Problems;