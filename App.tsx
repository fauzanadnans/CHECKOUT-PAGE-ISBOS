import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import HowItWorks from './components/HowItWorks';
import ComparisonSection from './components/ComparisonSection';
import PricingCTA from './components/PricingCTA';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import Checkout from './components/Checkout';

const App: React.FC = () => {
  // Changed default state to 'checkout' to show the checkout page immediately in preview
  const [currentPage, setCurrentPage] = useState<'landing' | 'checkout'>('checkout');

  const navigateToCheckout = () => {
    window.scrollTo(0, 0);
    setCurrentPage('checkout');
  };

  const navigateToHome = () => {
    window.scrollTo(0, 0);
    setCurrentPage('landing');
  };

  if (currentPage === 'checkout') {
    return <Checkout onBack={navigateToHome} />;
  }

  return (
    <div className="w-full max-w-[480px] mx-auto min-h-screen bg-white text-slate-800 antialiased selection:bg-excel-100 selection:text-excel-900 shadow-2xl relative overflow-x-hidden">
      <Navbar onCheckout={navigateToCheckout} />
      <main>
        <Hero onCheckout={navigateToCheckout} />
        <ProblemSection />
        <SolutionSection onCheckout={navigateToCheckout} />
        <HowItWorks onCheckout={navigateToCheckout} />
        <PricingCTA onCheckout={navigateToCheckout} />
        <ComparisonSection />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};
export default App;