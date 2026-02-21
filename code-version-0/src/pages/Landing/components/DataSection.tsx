import { BarChart, Bar, Cell, ResponsiveContainer } from 'recharts';

const data = [
  { value: 4 }, { value: 6 }, { value: 3 }, { value: 8 },
  { value: 12 }, { value: 16 }, { value: 24, isAnomaly: true }, 
  { value: 9 }, { value: 6 }, { value: 8 }, { value: 11 },
  { value: 7 }, { value: 5 }, { value: 8 }
];

export function DataSection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Chart Component */}
          <div className="flex-1 w-full relative">
            <div className="relative rounded-xl border border-white/5 bg-[#111A2C] shadow-2xl p-6 overflow-hidden h-72 flex flex-col justify-end transform hover:-translate-y-1 transition-transform duration-500">
              <div className="absolute top-4 right-4 text-[10px] font-bold tracking-wider px-2 py-0.5 rounded text-red-400 bg-red-400/10 border border-red-400/20 animate-pulse">
                ANOMALY DETECTED
              </div>
              
              <div className="h-48 mt-8 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data}>
                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                      {data.map((entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={entry.isAnomaly ? '#EF4444' : '#3B82F6'} 
                          className={entry.isAnomaly ? 'drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]' : 'opacity-40 hover:opacity-100 transition-opacity duration-300'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="flex-1 max-w-xl">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-6">
              Data Distribution &<br />Trend Analysis
            </h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              Predict failures before they happen with our neural heuristic engine.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-10">
              <div className="border-l-2 border-blue-500 pl-4">
                <div className="text-3xl font-bold text-white mb-1">99.99%</div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">UPTIME SLA</div>
              </div>
              <div className="border-l-2 border-blue-500 pl-4">
                <div className="text-3xl font-bold text-white mb-1">120M+</div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">ALERTS/DAY</div>
              </div>
            </div>

            <blockquote className="border-l-2 border-slate-700 pl-4 italic text-slate-300">
              "FleetGuard has reduced our noise by 85%. Our engineers now only get paged for things that actually matter. It's transformed how we run operations."
              <footer className="mt-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-700" />
                <div>
                  <div className="text-sm font-bold text-white not-italic">Sarah Chen</div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider not-italic">VP ENGINEERING, NEXAWEB</div>
                </div>
              </footer>
            </blockquote>
          </div>

        </div>
      </div>
    </section>
  );
}
