import { Link } from 'react-router-dom';

export function LandingNavbar() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between h-16 px-6 lg:px-12 border-b border-white/5 bg-[#0F172A]/80 backdrop-blur-md">
      <div className="flex items-center gap-10">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-7 h-7 rounded bg-blue-600">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="text-sm font-bold tracking-wide text-white">FleetGuard</span>
        </div>

        {/* Links */}
        <nav className="hidden md:flex items-center gap-6">
          <a href="#" className="text-xs font-semibold text-slate-300 hover:text-white transition-colors">Platform</a>
          <a href="#" className="text-xs font-semibold text-slate-300 hover:text-white transition-colors">Solutions</a>
          <a href="#" className="text-xs font-semibold text-slate-300 hover:text-white transition-colors">Docs</a>
          <a href="#" className="text-xs font-semibold text-slate-300 hover:text-white transition-colors">Pricing</a>
        </nav>
      </div>

      {/* CTA */}
      <div className="flex items-center gap-4">
        <Link to="/app" className="hidden md:block text-xs font-semibold text-slate-300 hover:text-white transition-colors">
          Login
        </Link>
        <Link to="/app" className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-lg transition-colors shadow-sm">
          Request Demo
        </Link>
      </div>
    </header>
  );
}
