import React from 'react';
import { Check, Quote, ShieldCheck } from 'lucide-react';

interface CheckoutProps {
  onBack: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ onBack }) => {
  return (
    <div className="w-full max-w-[480px] mx-auto min-h-screen bg-slate-50 text-slate-800 font-sans shadow-2xl relative overflow-hidden">
      {/* Header - Fixed but scoped to this container width */}
      <div className="fixed top-0 w-full max-w-[480px] z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="px-6 py-4 flex items-center">
          <div className="flex flex-col">
             <span className="font-bold text-slate-900 tracking-tight leading-none">Checkout</span>
             <span className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5"><ShieldCheck size={10} /> Secure Transaction</span>
          </div>
        </div>
      </div>

      <main className="pt-20 pb-20">
        {/* SECTION A: HERO + PROBLEM */}
        <section className="px-6 py-6 text-center bg-white border-b border-slate-100 mb-6">
          <h1 className="text-2xl font-extrabold text-slate-900 mb-3 leading-tight">
            Selesaikan Rekrutmen <span className="text-excel-600">Digital Assistant</span> Anda.
          </h1>
          <p className="text-slate-500 text-sm leading-relaxed max-w-xs mx-auto font-medium">
            Anda selangkah lagi menuju operasional bisnis yang rapi, efisien, dan semi-otomatis.
          </p>
        </section>

        {/* SECTION B: MEET THE GUIDE & THE PLAN */}
        <section className="px-4 mb-8">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden w-full relative transform transition-all hover:shadow-2xl">
             {/* Decorative top strip */}
            <div className="h-1.5 w-full bg-gradient-to-r from-excel-500 to-excel-400"></div>
            
            <div className="p-5">
              <h2 className="text-lg font-bold text-slate-900 mb-5 text-center pb-4 border-b border-slate-100">
                Apa yang akan Anda dapatkan?
              </h2>

              <ul className="space-y-3 mb-6">
                {[
                  { name: "System & Dashboard CRM", price: "150.000" },
                  { name: "System Manajemen Project", price: "120.000" },
                  { name: "System Manajemen Keuangan", price: "150.000" },
                ].map((item, idx) => (
                  <li key={idx} className="flex items-end justify-between text-sm group">
                    <div className="flex items-center gap-2 text-slate-700 w-full">
                      <div className="text-excel-600 shrink-0">
                        <Check size={16} strokeWidth={4} />
                      </div>
                      <span className="font-bold text-slate-800 text-xs sm:text-sm leading-tight whitespace-nowrap">{item.name}</span>
                      <div className="flex-1 border-b-2 border-dotted border-slate-300 mx-1 mb-1 relative top-0.5 min-w-[20px]"></div>
                      <span className="text-slate-400 text-[10px] sm:text-xs italic whitespace-nowrap shrink-0">(Senilai Rp {item.price})</span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 text-center space-y-3 mb-6 relative">
                 {/* Summary Section */}
                <div className="flex flex-col gap-1 pb-3 border-b border-dashed border-slate-300">
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Total Value</p>
                    <p className="text-sm text-slate-400 line-through decoration-slate-400 font-medium">Rp 420.000</p>
                </div>

                <div className="pt-2">
                  <p className="text-xs text-slate-600 mb-1 font-bold">Investasi Anda Hari Ini:</p>
                  <p className="text-3xl font-extrabold text-excel-600 tracking-tight">
                    Rp 249.000
                  </p>
                </div>
              </div>

              {/* Mockup Placeholder */}
              <div className="w-full aspect-[16/9] bg-slate-800 rounded-lg flex flex-col items-center justify-center text-slate-500 border border-slate-700 shadow-inner relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-tr from-slate-800 to-slate-700 opacity-50"></div>
                <div className="relative z-10 text-center p-4">
                   <div className="w-12 h-12 border-2 border-dashed border-slate-600 rounded mb-2 mx-auto flex items-center justify-center group-hover:border-excel-500 transition-colors">
                      <span className="text-[10px] font-mono group-hover:text-excel-400 transition-colors">IMG</span>
                   </div>
                   <span className="text-xs font-mono uppercase tracking-widest text-slate-400 block group-hover:text-slate-300 transition-colors">[Dashboard Mockup]</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION C: TESTIMONIAL HEADER */}
        <section className="px-6 mb-8">
          <div className="flex flex-col items-center text-center gap-4">
            <div className="bg-slate-100 p-3 rounded-full text-slate-400">
              <Quote size={24} className="fill-current" />
            </div>
            <div className="w-full max-w-[200px] h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <h3 className="text-lg font-bold text-slate-800 max-w-xs mx-auto leading-snug">
              Kata Mereka yang Sudah Dibantu Digital Assistant
            </h3>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Checkout;