
import React from 'react';
import BlackFridayBanner from './components/BlackFridayBanner';
import Hero from './components/Hero';
import PainSection from './components/PainSection';
import WhatYouGetSection from './components/WhatYouGetSection';
import PricingSection from './components/PricingSection';
import ValueComparisonSection from './components/ValueComparisonSection';
import TestimonialsSection from './components/TestimonialsSection';
import GuaranteeSection from './components/GuaranteeSection';
import DrawingsPreviewSection from './components/DrawingsPreviewSection';
import ScarcitySection from './components/ScarcitySection';
import FAQSection from './components/FAQSection';
import FinalCTASection from './components/FinalCTASection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-yellow-200 selection:text-yellow-900">
      {/* Animated Top Banners */}
      <div className="sticky top-0 z-50">
        <BlackFridayBanner />
        {/* Second banner with slightly different timing/color if desired, 
            but visually stacked looks like one big event. 
            Let's add a second smaller one for the "double banner" request. */}
        <div className="bg-yellow-400 text-brand-blue text-center text-xs font-bold py-1 shadow-md relative z-40">
           ⏳ ÚLTIMAS HORAS COM ESSE PREÇO!
        </div>
      </div>

      <main>
        <Hero />
        <PainSection />
        <WhatYouGetSection />
        <PricingSection />
        <ValueComparisonSection />
        <TestimonialsSection />
        <GuaranteeSection />
        <DrawingsPreviewSection />
        <ScarcitySection />
        <FAQSection />
        <FinalCTASection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
