import { Link } from 'react-router-dom';

export function CTASection() {
  return (
    <section className="py-24 px-6 lg:px-12">
      <div className="container mx-auto">
        <div className="relative rounded-3xl bg-blue-600 overflow-hidden text-center py-20 px-6 sm:px-12 border border-blue-500 shadow-[0_0_50px_rgba(37,99,235,0.3)]">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/50 to-transparent" />
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight">
              Ready to Secure Your<br />Infrastructure?
            </h2>
            <p className="text-blue-100 text-lg mb-10">
              Join 500+ enterprises managing their operations with FleetGuard.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <Link to="/app" className="w-full sm:w-auto px-8 py-3.5 bg-white text-blue-600 hover:bg-slate-50 text-sm font-bold rounded-lg transition-colors shadow-lg">
                Get Started Now
              </Link>
              <a href="#" className="w-full sm:w-auto px-8 py-3.5 bg-blue-700 hover:bg-blue-800 text-white border border-blue-500 hover:border-blue-400 text-sm font-bold rounded-lg transition-colors">
                Talk to Sales
              </a>
            </div>
            
            <p className="text-[10px] font-bold text-blue-200/60 uppercase tracking-widest">
              NO CREDIT CARD REQUIRED • DEPLOY IN MINUTES
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
