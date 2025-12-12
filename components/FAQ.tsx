import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Saya gaptek Excel. Apakah sistem ini sulit?",
      answer: "Tidak. Ini sistem siap pakai, bukan kertas kosong. Cukup isi data di kolom yang tersedia seperti mengisi formulir, rumus otomatis bekerja. Video panduan lengkap juga tersedia."
    },
    {
      question: "Apa bedanya dengan template gratisan?",
      answer: "Template gratis biasanya bersifat umum dan terpisah-pisah (statis). ISBOS berbeda. Ini adalah Sistem Operasi Bisnis Jasa yang bekerja layaknya software aplikasi: Data CRM, Proyek, dan Finance saling bicara secara otomatis. Input sekali, terupdate di mana-mana. Jauh lebih komprehensif daripada sekadar template kolom kosong."
    },
    {
      question: "Apakah ada biaya langganan bulanan?",
      answer: "Tidak ada. Bayar sekali di awal, akses selamanya (Lifetime). Jauh lebih hemat dibanding software langganan bulanan."
    },
    {
      question: "Apakah fitur Gemini AI-nya berbayar?",
      answer: "Nanti di panduan akan dijelaskan bagaimana untuk menghubungkan gemini dengan ISBOS, Bisa memakai gemini gratis."
    },
    {
      question: "Apakah cocok untuk bisnis dagang/stok barang?",
      answer: "Kurang cocok. ISBOS didesain khusus untuk Bisnis Jasa (Project-based) seperti Agensi, Konsultan, atau Freelancer, bukan untuk manajemen stok gudang."
    },
    {
      question: "Apa saja fitur lengkapnya?",
      answer: "Mencakup 4 modul inti: Central Dashboard (Pusat Kontrol), CRM (Database Klien), Project Operations (Manajemen Tugas & Kalender), dan Finance (Invoice Otomatis & Laporan Laba Rugi). Semuanya terintegrasi dan diperkuat oleh Gemini AI"
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-12 bg-slate-50 border-t border-slate-200">
      <div className="w-full px-6">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">FAQ</h2>
          <p className="text-sm text-slate-600">
            Jawaban untuk keraguan Anda sebelum memulai.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`bg-white rounded-xl border transition-all duration-200 h-fit ${openIndex === index ? 'border-excel-500 shadow-md' : 'border-slate-200 shadow-sm hover:border-excel-200'}`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-4 text-left focus:outline-none"
              >
                <span className={`font-semibold text-sm ${openIndex === index ? 'text-excel-700' : 'text-slate-800'}`}>
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-excel-600 shrink-0 ml-4" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400 shrink-0 ml-4" />
                )}
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="px-4 pb-4 text-sm text-slate-600 leading-relaxed border-t border-dashed border-slate-100 mt-2 pt-4">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default FAQ;