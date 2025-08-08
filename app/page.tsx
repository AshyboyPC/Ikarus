import Navigation from '@/components/navigation';
import HeroSection from '@/components/hero-section';
import LegendSection from '@/components/legend-section';
import ProductSection from '@/components/product-section';
import AboutBrandSection from '@/components/about-brand-section';
import AboutCreatorSection from '@/components/about-creator-section';
import JoinOrderSection from '@/components/join-order-section';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900">
      <Navigation />
      <HeroSection />
      <LegendSection />
      <ProductSection />
      <div id="about">
        <AboutBrandSection />
        <AboutCreatorSection />
      </div>
      <div id="join">
        <JoinOrderSection />
      </div>
      
      {/* Footer */}
      <footer className="bg-black py-12 border-t border-slate-800">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-4 tracking-wider">IKARUS</div>
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-4" />
            <p className="text-slate-400 mb-6">Fashion Forged by Myth</p>
            <div className="flex justify-center space-x-8 text-slate-500 text-sm">
              <span>© 2025 Ikarus</span>
              <span>•</span>
              <span>Legendary by Design</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
