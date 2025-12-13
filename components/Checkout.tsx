import React, { useState, useEffect } from 'react';
import { Check, Quote, ShieldCheck } from 'lucide-react';

interface CheckoutProps {
  onBack: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ onBack }) => {
  // --- KONFIGURASI GAMBAR PRODUK ---
  // Menggunakan Image Source dari Pinterest (i.pinimg.com)
  // Server Pinterest lebih stabil dan jarang diblokir oleh provider seluler di Indonesia.
  const productImages = [
    "https://i.pinimg.com/736x/7c/1c/ce/7c1ccee909b964eca77ee2e008d2813c.jpg",
    "https://i.pinimg.com/736x/23/9a/70/239a70c7802f854a41c79ac1bd2875df.jpg",
    "https://i.pinimg.com/736x/c3/17/c5/c317c5c356d329c7b49707fd5c437dde.jpg",
    "https://i.pinimg.com/736x/c2/7a/93/c27a931b20f7ea69086e8847b03513d4.jpg",
    "https://i.pinimg.com/736x/b0/a5/46/b0a54609bf82dc96a283e76704545829.jpg",
    "https://i.pinimg.com/736x/0c/d5/bd/0cd5bdeb3a336e8c96f815298cd2b29d.jpg",
    "https://i.pinimg.com/736x/fb/6d/04/fb6d04ea0058c6a2839a52f74a8aea0c.jpg",
    "https://i.pinimg.com/736x/e5/ba/7b/e5ba7bc60b2fe70ac8db6579e2b813c2.jpg"
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide setiap 4 detik
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % productImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [productImages.length]);

  return (
    <div className="w-full max-w-2xl mx-auto min-h-screen bg-slate-50 text-slate-800 font-sans shadow-2xl relative overflow-hidden">
      {/* Header - Fixed but scoped to this container width */}
      <div className="fixed top-0 w-full max-w-2xl z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex flex-col">
             <span className="font-bold text-slate-900 tracking-tight leading-none">Checkout</span>
             <span className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5"><ShieldCheck size={10} /> Secure Transaction</span>
          </div>
        </div>
      </div>

      {/* Reduced pb-20 to pb-8 to eliminate empty space at bottom */}
      <main className="pt-20 pb-8">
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

              <ul className="space-y-4 mb-6">
                {[
                  { name: "System & Dashboard CRM", price: "150.000" },
                  { name: "System & Dashboard Manajemen Project", price: "120.000" },
                  { name: "System & Dashboard Manajemen Keuangan", price: "150.000" },
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 flex-1 text-left">
                      <div className="text-excel-600 shrink-0 mt-0.5">
                        <Check size={16} strokeWidth={4} />
                      </div>
                      {/* Allow text to wrap naturally using flex-1 and removed whitespace-nowrap */}
                      <span className="font-bold text-slate-800 text-xs sm:text-sm leading-tight">
                        {item.name}
                      </span>
                    </div>
                    {/* Ensure price stays on one line and anchors right */}
                    <span className="text-slate-400 text-[10px] sm:text-xs italic whitespace-nowrap shrink-0 mt-0.5">
                      (Senilai Rp {item.price})
                    </span>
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

              {/* PRODUCT CAROUSEL SECTION */}
              <div className="w-full mb-2 group">
                 <div className="relative w-full aspect-video bg-slate-50 rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                    {/* Images Container */}
                    <div 
                      className="flex transition-transform duration-500 ease-out h-full"
                      style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                    >
                      {productImages.map((src, index) => (
                        <div key={index} className="w-full h-full flex-shrink-0 relative bg-slate-50">
                          <img 
                            src={src} 
                            alt={`Preview ${index + 1}`} 
                            // Menggunakan object-contain agar gambar full fit
                            className="w-full h-full object-contain"
                            loading="lazy"
                            onError={(e) => {
                              // Fallback if image fails
                              (e.target as HTMLImageElement).src = "https://via.placeholder.com/600x400?text=Image+Error";
                            }}
                          />
                        </div>
                      ))}
                    </div>

                    {/* Left Label */}
                    <div className="absolute bottom-3 left-3 bg-slate-900/60 text-white text-[10px] px-2 py-1 rounded-full backdrop-blur-sm pointer-events-none z-10">
                      &larr; Swipe
                    </div>

                    {/* Right Label */}
                    <div className="absolute bottom-3 right-3 bg-slate-900/60 text-white text-[10px] px-2 py-1 rounded-full backdrop-blur-sm pointer-events-none z-10">
                       Swipe &rarr;
                    </div>

                    {/* Dots Indicators */}
                    <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-10 pointer-events-none">
                      {productImages.map((_, index) => (
                        <button
                          key={index}
                          // Enable pointer events for buttons
                          className={`h-1.5 rounded-full transition-all duration-300 pointer-events-auto ${
                            currentSlide === index ? 'bg-slate-800 w-6 shadow-sm' : 'bg-slate-300 w-1.5 hover:bg-slate-400'
                          }`}
                          onClick={() => setCurrentSlide(index)}
                          aria-label={`Go to slide ${index + 1}`}
                        />
                      ))}
                    </div>
                 </div>
                 <p className="text-center text-[10px] text-slate-400 mt-2 italic flex items-center justify-center gap-1">
                   <ShieldCheck size={10} /> Tampilan Aplikasi
                 </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION C: TESTIMONIAL HEADLINE & VIDEO */}
        <section className="px-6 pb-12">
          <div className="flex flex-col items-center text-center gap-4">
            <div className="bg-slate-100 p-3 rounded-full text-slate-400">
              <Quote size={24} className="fill-current" />
            </div>
            <div className="w-full max-w-[200px] h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
            <h3 className="text-lg font-bold text-slate-800 max-w-xs mx-auto leading-snug">
              Kata Mereka yang Sudah Dibantu Digital Assistant
            </h3>
          </div>

          {/* EDGE-TO-EDGE VIDEO CONTAINER */}
          {/* -mx-6 pulls container to edges of parent padding. w-auto allows it to stretch. */}
          <div className="w-auto -mx-6 md:mx-0 md:w-full mt-8 mb-8">
            <div className="relative aspect-video shadow-2xl bg-black overflow-hidden border-y-4 md:border-4 border-white md:rounded-2xl">
              <iframe 
                className="w-full h-full object-cover" 
                src="https://www.youtube.com/embed/FqqumqYv5KE?autoplay=1&mute=1&loop=1&playlist=FqqumqYv5KE&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1" 
                title="Testimonial Video" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin" 
                allowFullScreen
              >
              </iframe>
              <div className="absolute inset-0 pointer-events-none md:rounded-2xl ring-1 ring-inset ring-black/10"></div>
            </div>
            <p className="text-center text-xs text-slate-500 mt-3 italic px-6">
              "Lihat bagaimana Digital Assistant mengubah cara kerja mereka."
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Checkout;