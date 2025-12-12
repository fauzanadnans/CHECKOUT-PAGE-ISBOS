import React from 'react';
import { ArrowRight, PlayCircle } from 'lucide-react';

interface HeroProps {
  onCheckout: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCheckout }) => {
  return (
    <section className="relative pt-28 pb-12 overflow-hidden hero-gradient">
      <div className="w-full px-6 flex flex-col gap-8 items-center">
        <div className="space-y-6 relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-excel-50 border border-excel-100 text-excel-700 text-[10px] font-bold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-excel-500 animate-pulse"></span>
            Now Powered by Gemini AI
          </div>
          
          <h1 className="text-3xl font-extrabold text-slate-900 leading-[1.15] tracking-tight">
            Kamu harus kelola <span className="text-excel-600">Klien</span>, <span className="text-blue-600">Project</span>, dan <span className="text-purple-600">Keuangan</span> dengan Efisien.
          </h1>
          
          <p className="text-sm text-slate-600 leading-relaxed max-w-xs">
            Operasional yang berantakan hanya membuat profit bocor dan bisnis stuck. Ubah kompleksitas jadi simplisitas bersama <strong className="text-excel-600">Digital Operations Assistant.</strong>
          </p>

          <div className="w-full max-w-[320px] mx-auto mb-3">
            <div className="relative rounded-xl shadow-xl bg-slate-900 border border-slate-800 p-1.5 overflow-hidden aspect-video">
              <iframe 
                className="w-full h-full rounded-lg"
                src="https://www.youtube-nocookie.com/embed/R4GdzQimZwg?playsinline=1&autoplay=1&mute=1&loop=1&playlist=R4GdzQimZwg&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3" 
                title="ISBOS Demo" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin"
              ></iframe>
            </div>
          </div>

          <div className="flex flex-col gap-3 w-full max-w-[280px] mx-auto">
            <button 
              onClick={onCheckout}
              className="flex justify-center items-center px-4 py-3 bg-excel-600 hover:bg-excel-700 text-white text-sm font-bold rounded-xl shadow-lg hover:shadow-excel-500/30 transition-all transform hover:-translate-y-1 w-full"
            >
              Rekrut Assistant Saya Sekarang
              <ArrowRight className="ml-1.5 w-4 h-4" />
            </button>
            <a href="#solution" className="flex justify-center items-center px-4 py-3 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 text-sm font-bold rounded-xl transition-all hover:bg-slate-50 w-full">
              <PlayCircle className="mr-1.5 w-4 h-4 text-slate-500" />
              Kenalan dengan Assistant
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Hero;