import React from 'react';
import { Reveal } from './Reveal';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-32 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
            <Reveal width="100%">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">Trusted by Leaders</h2>
            </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal delay={0} className="h-full">
                <div className="h-full p-8 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/5">
                    <Quote className="text-indigo-500 mb-6 opacity-50" size={32} />
                    <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                        "What we valued most was the ability to turn complex analytics into something leadership could actually trust and use. The work went beyond modeling — it brought structure, clarity, and confidence."
                    </p>
                    <div>
                        <p className="text-white font-semibold">Director of Analytics</p>
                        <p className="text-slate-500 text-sm">Healthcare Organization</p>
                    </div>
                </div>
            </Reveal>

            <Reveal delay={200} className="h-full">
                <div className="h-full p-8 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/5">
                    <Quote className="text-indigo-500 mb-6 opacity-50" size={32} />
                    <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                        "The scenario analysis cut our planning cycle from six weeks to two. Leadership stopped asking for endless revisions because they could finally see the assumptions and trade-offs upfront."
                    </p>
                    <div>
                        <p className="text-white font-semibold">VP, Strategy & Planning</p>
                        <p className="text-slate-500 text-sm">Consumer Goods Company</p>
                    </div>
                </div>
            </Reveal>

            <Reveal delay={400} className="h-full">
                <div className="h-full p-8 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/5">
                    <Quote className="text-indigo-500 mb-6 opacity-50" size={32} />
                    <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                        "We needed senior-level perspective rather than additional execution. The engagement quickly identified gaps in governance and provided a clear, practical roadmap."
                    </p>
                    <div>
                        <p className="text-white font-semibold">Head of Data & Analytics</p>
                        <p className="text-slate-500 text-sm">Financial Services Firm</p>
                    </div>
                </div>
            </Reveal>

            <Reveal delay={600} className="h-full">
                <div className="h-full p-8 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/5">
                    <Quote className="text-indigo-500 mb-6 opacity-50" size={32} />
                    <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                        "They didn't just tell us what to fix — they rebuilt our core pipelines and left us with something that actually works. Data now arrives by 6am instead of noon, and we've stopped firefighting."
                    </p>
                    <div>
                        <p className="text-white font-semibold">Senior Data Engineer</p>
                        <p className="text-slate-500 text-sm">Retail Analytics Team</p>
                    </div>
                </div>
            </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;