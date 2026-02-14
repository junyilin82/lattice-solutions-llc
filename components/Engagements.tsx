import React from 'react';
import { Reveal } from './Reveal';
import { CheckCircle2 } from 'lucide-react';

interface CaseStudyProps {
  category: string;
  title: string;
  challenge: string;
  role: string;
  outcome: string;
}

const CaseStudyCard: React.FC<CaseStudyProps> = ({ category, title, challenge, role, outcome }) => (
  <div className="h-full flex flex-col p-8 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm hover:bg-white/[0.07] transition-colors duration-300">
    <span className="text-xs font-bold tracking-wider text-indigo-400 uppercase mb-4">{category}</span>
    <h3 className="text-xl font-bold text-white mb-6">{title}</h3>
    
    <div className="space-y-6 flex-grow">
      <div>
        <h4 className="text-sm font-semibold text-slate-300 mb-1">Challenge</h4>
        <p className="text-sm text-slate-400 leading-relaxed">{challenge}</p>
      </div>
      <div>
        <h4 className="text-sm font-semibold text-slate-300 mb-1">Our Role</h4>
        <p className="text-sm text-slate-400 leading-relaxed">{role}</p>
      </div>
    </div>

    <div className="mt-8 pt-6 border-t border-white/10">
        <div className="flex items-start gap-3">
            <CheckCircle2 className="text-emerald-400 shrink-0 mt-0.5" size={18} />
            <div>
                <h4 className="text-sm font-semibold text-white mb-1">Outcome</h4>
                <p className="text-sm text-slate-400">{outcome}</p>
            </div>
        </div>
    </div>
  </div>
);

const Engagements: React.FC = () => {
  const cases = [
    {
      category: "Forecasting",
      title: "Scenario-Based Planning Framework",
      challenge: "A consumer goods company needed demand forecasts for inventory planning but relied on single-point estimates that left leadership guessing about downside risk.",
      role: "Built a scenario-based forecasting framework with explicit assumptions, probability-weighted ranges, and sensitivity analysis tied to key business drivers.",
      outcome: "Planning cycles shortened from 6 weeks to 2 as leadership could compare options and make decisions without repeated back-and-forth."
    },
    {
      category: "Model Review",
      title: "Independent Analytics Assessment",
      challenge: "A financial services team had five production models but inconsistent documentation and no formal review process — with a regulatory exam approaching.",
      role: "Conducted independent validation of each model's methodology, assumptions, and performance, applying the same rigor we used in prior regulatory roles.",
      outcome: "Delivered findings and a remediation roadmap; the team closed critical gaps in 8 weeks and passed the exam without findings."
    },
    {
      category: "Program Design",
      title: "Analytics Operating Model",
      challenge: "A healthcare organization scaling its analytics function faced unclear ownership, inconsistent standards, and a 10-week average model approval cycle.",
      role: "Designed an operating model covering lifecycle stages, review checkpoints, RACI matrices, and documentation templates — drawing on experience standing up similar programs.",
      outcome: "Model approval time dropped to 3 weeks and teams reported less confusion about who owned what."
    },
    {
      category: "Data Engineering",
      title: "Pipeline Consolidation & Build",
      challenge: "A retail analytics team had fragile, ad-hoc pipelines causing daily data delays and duplicated transformation logic across a dozen notebooks.",
      role: "Rebuilt core pipelines with proper orchestration, testing, and monitoring — consolidating scattered jobs into a maintainable, version-controlled system.",
      outcome: "Data arrived by 6am instead of noon, analysts stopped firefighting, and new data sources could be integrated in days instead of weeks."
    }
  ];

  return (
    <section id="cases" className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-16 md:flex md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">Representative Engagements</h2>
              <p className="text-slate-400">
                We focus on high-judgment advisory work. Here is how we have helped other organizations navigate complexity.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((study, index) => (
            <Reveal key={index} delay={index * 150} className="h-full">
              <CaseStudyCard {...study} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Engagements;