import { Link } from 'react-router-dom';

export function HeroSection() {
  return (
    <section className="relative pt-20 pb-32 overflow-hidden">
      {/* Background flare */}
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-[800px] h-[800px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Content */}
          <div className="flex-1 max-w-2xl z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6 font-mono text-xs text-blue-400 font-semibold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              v2.4.0 Operations
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
              Operational <br />
              <span className="text-blue-500">Intelligence</span> <br />
              at Scale
            </h1>
            
            <p className="text-lg text-slate-400 mb-10 max-w-xl leading-relaxed">
              Centralize your enterprise alerts, automate incident response, and gain total visibility across your stack. Built for modern SRE and Ops teams.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link to="/app" className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-lg transition-colors shadow-lg flex items-center justify-center gap-2 group">
                Request Demo
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="transform group-hover:translate-x-1 transition-transform">
                  <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <a href="#" className="w-full sm:w-auto px-8 py-3.5 bg-[#1E293B] hover:bg-slate-700 border border-slate-700 hover:border-slate-600 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center text-center">
                View Documentation
              </a>
            </div>
          </div>

          {/* Visual Mockup */}
          <div className="flex-1 w-full z-10 relative">
            <div className="relative rounded-xl border border-white/10 bg-[#0B1120] shadow-2xl p-2 transform lg:rotate-2 lg:scale-105 transition-transform hover:rotate-0 hover:scale-100 duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 via-transparent to-transparent rounded-xl pointer-events-none z-10" />
              
              <img
                src="/dashboard-preview.png"
                alt="Command Center Dashboard Mockup"
                className="w-full h-auto rounded-lg object-cover relative z-20"
              />
            </div>
            
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-slate-800 border border-slate-700 p-4 rounded-xl shadow-2xl flex items-center gap-4 animate-bounce">
              <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
              <div>
                <p className="text-xs text-slate-400 font-mono">SYS_STATUS_OK</p>
                <p className="text-sm font-bold text-white leading-tight">1.2M events/min</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
