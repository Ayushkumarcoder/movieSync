interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  tag: string;
  tagColor: string;
}

const features: Feature[] = [
  {
    id: 'f1',
    title: 'Real-time Monitoring',
    description: 'Sub-second latency across your entire infrastructure with global aggregation nodes.',
    tag: 'LATENCY < 50MS',
    tagColor: 'text-blue-400',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M3 3v18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7 16l4-4 4 4 4-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    id: 'f2',
    title: 'Intelligent Escalation',
    description: 'Automated routing based on severity, service ownership, and dynamic response tiers.',
    tag: 'AI OPTIMIZED',
    tagColor: 'text-emerald-400',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="12" y1="22.08" x2="12" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    id: 'f3',
    title: 'Advanced Analytics',
    description: 'Transform raw logs into actionable trend analysis and predictive incident shaping.',
    tag: 'DATA_YIELD_1X',
    tagColor: 'text-slate-400',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="9" y1="3" x2="9" y2="21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="15" y1="3" x2="15" y2="21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    id: 'f4',
    title: 'Rule Customization',
    description: 'Define complex logic engines with our version-controlled policy editor.',
    tag: 'ZERO_DEPLOY_DRAFT',
    tagColor: 'text-red-400',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <polyline points="16 18 22 12 16 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <polyline points="8 6 2 12 8 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  }
];

export function FeaturesSection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-6">
            Engineered for High-Stakes<br />Operations
          </h2>
          <p className="text-slate-400 text-lg">
            Robust infrastructure principles applied to incident management. Scale without complexity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div key={feature.id} className="bg-[#111A2C] border border-white/5 p-6 rounded-xl hover:bg-[#141E33] transition-colors group flex flex-col h-full">
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-blue-500/20 transition-all duration-300 shadow-[0_0_15px_rgba(59,130,246,0)] group-hover:shadow-[0_0_20px_rgba(59,130,246,0.25)]">
                {/* Increase default SVG size by scaling its container */}
                <div className="transform scale-125">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-8 flex-1">
                {feature.description}
              </p>
              
              <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/5">
                <span className={`text-[10px] font-mono font-bold tracking-wider ${feature.tagColor}`}>
                  {feature.tag}
                </span>
                <span className="w-4 h-4 rounded-full bg-slate-800 flex items-center justify-center">
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
