import React, { useState, useEffect } from 'react';
import { Sheet, Menu, X } from 'lucide-react';

interface NavbarProps {
  onCheckout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onCheckout }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCheckoutClick = () => {
    setIsMobileMenuOpen(false);
    onCheckout();
  };

  return (
    <nav className={`fixed top-0 w-full max-w-[480px] left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="w-full px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 font-bold text-lg tracking-tight text-slate-900">
          <div className="bg-excel-600 text-white p-1.5 rounded-lg">
            <Sheet size={18} />
          </div>
          <span className="truncate">Digital Ops Asst.</span>
        </div>
        <button 
          className="text-slate-700"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-lg p-6 flex flex-col gap-4">
          <a href="#problem" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-600 font-medium">Masalah</a>
          <a href="#solution" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-600 font-medium">Solusi</a>
          <button onClick={handleCheckoutClick} className="bg-excel-600 text-white text-center py-3 rounded-lg font-bold w-full">
            Rekrut Assistant
          </button>
        </div>
      )}
    </nav>
  );
};
export default Navbar;