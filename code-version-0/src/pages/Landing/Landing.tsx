import { LandingNavbar } from './components/LandingNavbar';
import { HeroSection } from './components/HeroSection';
import { TrustedBySection } from './components/TrustedBySection';
import { FeaturesSection } from './components/FeaturesSection';
import { ShowcaseSection } from './components/ShowcaseSection';
import { DataSection } from './components/DataSection';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';

export function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0F172A] text-slate-100 font-sans">
      <LandingNavbar />
      <main className="flex-1">
        <HeroSection />
        <TrustedBySection />
        <FeaturesSection />
        <ShowcaseSection />
        <DataSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
