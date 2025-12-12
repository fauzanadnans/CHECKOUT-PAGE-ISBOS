import React from 'react';
import { Zap } from 'lucide-react';

interface PricingCTAProps {
  onCheckout: () => void;
}

const PricingCTA: React.FC<PricingCTAProps> = ({ onCheckout }) => {
  return (
    <section id="pricing" className="py-12 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-0 left-0 w-64 h-64 bg-excel-600 rounded-full blur-[100px] opacity-20"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-600 rounded-full blur-[100px] opacity-20"></div>
      </div>

      <div className="w-full px-6 relative z-10 text-center">
        <h2 className="text-2xl font-extrabold mb-4 tracking-tight leading-tight">
          Efisiensikan semuanya bersama <span className="text-excel-400">Digital Operations Assistant</span>
        </h2>
        
        <p className="text-sm text-slate-300 italic font-light mb-8 mx-auto border-b border-slate-700 pb-4">
          "Berhenti membakar Waktu, Tenaga, dan Modal. Ketidakefisienan adalah biaya termahal bisnis Anda."
        </p>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-2xl">
          <div className="flex flex-col justify-center items-center gap-1 mb-6">
            <div className="text-slate-400 text-base line-through decoration-red-500 decoration-2 font-medium">
              Rp 359.000
            </div>
            <div className="text-5xl font-extrabold text-white leading-none">
              Rp 249rb
            </div>
            <div className="text-excel-400 font-bold text-[10px] uppercase tracking-wide bg-excel-900/50 px-2 py-0.5 rounded-full mt-1">
              Sekali Bayar - Lifetime
            </div>
          </div>

          <button 
            onClick={onCheckout}
            className="w-full bg-excel-500 hover:bg-excel-400 text-white text-base font-bold py-4 px-6 rounded-xl shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-[0_0_30px_rgba(34,197,94,0.6)] transition-all transform hover:-translate-y-1 mb-4 flex justify-center items-center gap-2"
          >
             <Zap className="fill-current w-5 h-5" />
             Rekrut Assistant Saya
          </button>
        </div>
      </div>
    </section>
  );
};
export default PricingCTA;