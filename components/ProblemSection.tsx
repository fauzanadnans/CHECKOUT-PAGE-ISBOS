import React from 'react';
import { HelpCircle, EyeOff, UserMinus, TrendingUp } from 'lucide-react';

const ProblemSection: React.FC = () => {
  const problems = [
    {
      icon: <HelpCircle className="w-6 h-6 text-red-500" />,
      title: "Bingung & Lupa",
      desc: "Data tak terlacak, file sering hilang, lupa progress, dan panik saat ditanya klien."
    },
    {
      icon: <EyeOff className="w-6 h-6 text-red-500" />,
      title: "Buta Data",
      desc: "Tidak tahu apakah bisnis grow, Stagnan, atau Rugi. Anda \"membakar uang\" tanpa sadar."
    },
    {
      icon: <UserMinus className="w-6 h-6 text-red-500" />,
      title: "CEO Rasa Admin",
      desc: "Waktu habis untuk tugas admin \"murahan\", bukan memikirkan strategi."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-red-500 transform rotate-180" />, 
      title: "Susah Grow",
      desc: "Mau tambah klien tapi takut keteteran. Akibatnya, progress bisnis stuck."
    }
  ];

  return (
    <section id="problem" className="py-12 bg-slate-50">
      <div className="w-full px-6 text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-4 leading-tight">
          Operasional yang Chaos Bukan Sekadar Bikin Stres.{" "}
          <span className="block mt-2 text-red-600 bg-red-50 px-2 rounded w-fit mx-auto">Itu Membuat Profit Anda Bocor.</span>
        </h2>
      </div>

      <div className="w-full px-4 grid grid-cols-1 gap-3">
        {problems.map((item, index) => (
          <div key={index} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-start gap-4 hover:shadow-md transition-shadow duration-300">
            <div className="shrink-0 bg-red-50 p-2 rounded-lg border border-red-100">
              {item.icon}
            </div>
            <div className="text-left min-w-0 flex-1">
              <h3 className="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0"></span>
                {item.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="w-full px-6 mt-10">
        <div className="bg-excel-50 rounded-lg border border-excel-100 p-6 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-excel-500"></div>
          <p className="text-sm font-medium italic text-slate-700 leading-relaxed text-center px-2">
            "Anda membangun bisnis jasa untuk menjadi CEO dan Berinovasi, bukan jadi karyawan yang stuck di tugas murahan. Serahkan tugas itu pada <span className="text-excel-700 font-bold not-italic">Digital Operations Assistant</span>."
          </p>
        </div>
      </div>
    </section>
  );
};
export default ProblemSection;