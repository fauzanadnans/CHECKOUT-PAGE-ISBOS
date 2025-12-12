import React, { useState } from 'react';
import { CheckCircle2, Bot, Database, Infinity, ChevronDown, ChevronUp } from 'lucide-react';

interface SolutionSectionProps {
  onCheckout: () => void;
}

const SolutionSection: React.FC<SolutionSectionProps> = ({ onCheckout }) => {
  const [openFeature, setOpenFeature] = useState<number | null>(0);

  const features = [
    {
      id: 0,
      icon: <Database className="w-5 h-5" />,
      title: "All-in-One System",
      desc: "CRM, Project, & Finance dalam satu ekosistem. Input data sekali, otomatis terupdate di modul lain."
    },
    {
      id: 1,
      icon: <Bot className="w-5 h-5" />,
      title: "Smart Engine (Gemini AI)",
      desc: "Sistem yang bisa \"berpikir\". Cukup minta AI untuk analisis, draft email, dan kebutuhan lainnya."
    },
    {
      id: 2,
      icon: <Infinity className="w-5 h-5" />,
      title: "Lifetime Value",
      desc: "Kapabilitas software korporasi + fleksibilitas excel, tanpa biaya langganan bulanan."
    }
  ];

  return (
    <section id="solution" className="py-12 bg-white overflow-hidden">
      <div className="w-full px-6">
        <div className="text-center mb-10 w-full mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Mengelola Bisnis <span className="text-excel-600 underline decoration-2 decoration-excel-200">Tidak Seharusnya Rumit.</span>
          </h2>
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 shadow-sm">
             <p className="text-xs text-slate-600 text-center leading-relaxed">
               Saat operasional efisien, Anda punya ruang lebih untuk fokus pada tujuan utama: <span className="font-bold text-slate-900">Impact & Inovasi</span>.
             </p>
          </div>
        </div>

        <div className="flex flex-col gap-8 items-center">
          <div className="w-full space-y-8">
            <div className="text-center">
              <div className="inline-block bg-excel-500 text-white px-2 py-1 rounded text-[10px] font-bold tracking-wider uppercase mb-2">
                Integrated Service Business Operating System
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Inilah <span className="text-excel-600">Digital Operations Assistant</span> Anda.
              </h3>
              <p className="text-sm text-slate-600 mb-6 text-center">
                Sistem operasi All-in-One yang mengintegrasikan CRM, Project, Operations, dan Finance dalam satu kendali. 
              </p>

              <div className="block mb-8 w-full text-left">
                <div className="relative rounded-xl bg-slate-900 p-1.5 shadow-xl aspect-video overflow-hidden">
                   <iframe 
                      className="w-full h-full rounded-lg"
                      src="https://www.youtube-nocookie.com/embed/R4GdzQimZwg?playsinline=1&autoplay=1&mute=1&loop=1&playlist=R4GdzQimZwg&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3" 
                      title="ISBOS Solution Demo" 
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                      referrerPolicy="strict-origin-when-cross-origin"
                    ></iframe>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {features.map((feature) => (
                <div 
                  key={feature.id} 
                  className={`border rounded-xl transition-all duration-300 ${openFeature === feature.id ? 'border-excel-200 bg-excel-50 shadow-sm' : 'border-slate-100 bg-white hover:border-excel-100'}`}
                >
                  <button 
                    onClick={() => setOpenFeature(openFeature === feature.id ? null : feature.id)}
                    className="w-full flex items-center justify-between p-4 text-left"
                  >
                    <div className="flex items-center gap-3 font-semibold text-slate-900 text-sm">
                      <div className={`p-1.5 rounded-lg ${openFeature === feature.id ? 'bg-excel-500 text-white' : 'bg-slate-100 text-slate-500'}`}>
                        {feature.icon}
                      </div>
                      {feature.title}
                    </div>
                    {openFeature === feature.id ? <ChevronUp className="w-4 h-4 text-excel-600" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                  </button>
                  
                  {openFeature === feature.id && (
                    <div className="px-4 pb-4 pl-[3.25rem] text-slate-600 text-xs leading-relaxed animate-fadeIn">
                      {feature.desc}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-4 text-center">
               <button onClick={onCheckout} className="inline-flex items-center text-excel-700 font-bold hover:text-excel-800 hover:underline text-sm">
                  Hire Assistant Saya Sekarang 
                  <CheckCircle2 className="w-4 h-4 ml-2" />
               </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default SolutionSection;