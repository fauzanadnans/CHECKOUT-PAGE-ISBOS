import React, { useState } from 'react';
import { Download, PlayCircle, Rocket, ChevronDown, ChevronUp } from 'lucide-react';

interface HowItWorksProps {
  onCheckout: () => void;
}

const HowItWorks: React.FC<HowItWorksProps> = ({ onCheckout }) => {
  const [openStep, setOpenStep] = useState<number | null>(null);

  const steps = [
    {
      Icon: Download,
      title: "1. Rekrut Assistant",
      desc: "Dapatkan akses instan ke file sistem ISBOS dan aset pendukungnya."
    },
    {
      Icon: PlayCircle,
      title: "2. Orientasi Singkat",
      desc: "Tonton video panduan praktis dan sesuaikan (setup) data bisnis Anda di sistem agar asisten siap bekerja."
    },
    {
      Icon: Rocket,
      title: "3. Fokus Berinovasi",
      desc: "Biarkan asisten merapikan manajemen dan data. Anda punya ruang lebih untuk membesarkan bisnis."
    }
  ];

  return (
    <section className="py-10 bg-slate-50">
      <div className="w-full px-6">
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold text-slate-900 leading-tight">
            Mulai Delegasikan Tugas dalam 3 Langkah
          </h2>
        </div>

        <div className="space-y-3">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className={`bg-white rounded-xl border transition-all duration-200 ${openStep === index ? 'border-excel-200 shadow-md' : 'border-slate-100 shadow-sm'}`}
            >
              <button 
                onClick={() => setOpenStep(openStep === index ? null : index)}
                className="w-full flex items-center p-3 text-left"
              >
                <div className="w-8 h-8 bg-slate-50 rounded-full flex items-center justify-center text-excel-600 mr-3 shrink-0 border border-excel-100 transition-colors">
                  <step.Icon className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 flex-1">{step.title}</h3>
                {openStep === index ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
              </button>
              
              {openStep === index && (
                <div className="px-3 pb-3 pl-[3.25rem] animate-fadeIn">
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <button 
            onClick={onCheckout}
            className="inline-block bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-8 text-sm rounded-full shadow-lg transition-transform hover:scale-105"
          >
            Rekrut Assistant Saya
          </button>
        </div>
      </div>
    </section>
  );
};
export default HowItWorks;