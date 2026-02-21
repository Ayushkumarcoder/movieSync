import { Shield, Hexagon, Component, Cpu, Activity } from 'lucide-react';

export function TrustedBySection() {
  const logos = [
    { name: 'PETAFORM', Icon: Hexagon },
    { name: 'SWIFT_T', Icon: Activity },
    { name: 'NEXUS_DEV', Icon: Component },
    { name: 'GALACTIC', Icon: Shield },
    { name: 'PRIORITY', Icon: Cpu },
  ];

  return (
    <section className="py-12 border-y border-white/5 bg-[#0F172A]/50">
      <div className="container mx-auto px-6 text-center">
        <p className="text-[10px] font-bold tracking-[0.2em] text-slate-500 uppercase mb-8">
          Trusted by global infrastructure teams
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
          {logos.map(({ name, Icon }) => (
            <div key={name} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors duration-300">
              <Icon size={24} strokeWidth={1.5} />
              <span className="font-sans text-xl font-bold tracking-tight">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
