export function ShowcaseSection() {
  return (
    <section className="py-24 bg-[#0B1120] border-y border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Text Content */}
          <div className="flex-1 max-w-xl">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-6">
              The Command Center
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Designed for high-density environments. Our UI is built to reduce cognitive load while maximizing information throughput. See everything, fix faster.
            </p>
            
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 mt-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Unified Inbox</h4>
                  <p className="text-sm text-slate-400">Every alert from CloudWatch, Datadog, and PagerDuty in one view.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 mt-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Live Log Stream</h4>
                  <p className="text-sm text-slate-400">Correlate logs to incidents dynamically as events unfold.</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Abstracted UI Visual */}
          <div className="flex-1 w-full relative">
            <div className="absolute inset-0 bg-blue-500/5 blur-3xl rounded-full" />
            <div className="relative rounded-xl border border-white/10 bg-[#111A2C] shadow-2xl p-4 md:p-6 overflow-hidden transform lg:-rotate-1 lg:scale-105">
              
              {/* Window Controls */}
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <div className="flex-1" />
                <div className="h-4 w-32 bg-[#1E293B] rounded-full" />
              </div>

              <div className="text-xs font-mono text-slate-400 tracking-wider mb-4 border-b border-white/5 pb-4">
                COMMAND CENTER
              </div>

              <div className="relative rounded-lg overflow-hidden border border-white/5">
                <img
                  src="/dashboard-preview.png"
                  alt="Command Center Interface"
                  className="w-full h-auto object-cover object-left-top scale-105"
                />



              
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
