import React from 'react';
import { X, Check } from 'lucide-react';

const ComparisonSection: React.FC = () => {
  return (
    <section className="py-12 bg-white">
      <div className="w-full px-6">
        <div className="text-center mb-8">
           <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">The Transformation</div>
          <h2 className="text-2xl font-extrabold text-slate-900">
            Masa Depan Bisnis Ada di Kendali Anda.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-0">
          <div className="bg-slate-100 rounded-t-2xl p-6 border border-slate-200 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-300"></div>
            <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center justify-center gap-2">
              <span className="text-slate-400">Tanpa ISBOS:</span> 
              Failure
            </h3>
            <p className="text-xs text-slate-500 mb-4 italic text-center">
              Anda bisa mengabaikan ini dan membiarkan:
            </p>
            <ul className="space-y-3">
              {[
                "Operasional berantakan",
                "Profit bocor tanpa sadar",
                "Data tercecer & hilang",
                "Jalan di-tempat"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center justify-center gap-2 text-sm text-slate-600 text-center">
                  <X className="w-4 h-4 text-red-500 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-excel-50 rounded-b-2xl p-6 border border-excel-200 shadow-xl relative overflow-hidden transform -translate-y-2 z-10">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-excel-500"></div>
            <h3 className="text-lg font-bold text-excel-800 mb-4 flex items-center justify-center gap-2">
              <span className="text-excel-600">Dengan ISBOS:</span> 
              Success
            </h3>
            <p className="text-xs text-excel-700 mb-4 italic text-center">
              Anda mengambil perubahan dan bangun dengan:
            </p>
            <ul className="space-y-3">
              {[
                "Bisnis efisien & manageable",
                "Waktu luang untuk growth",
                "Profit terlacak & transparan",
                "Punya asisten digital cerdas"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center justify-center gap-2 text-sm text-slate-800 font-medium text-center">
                  <div className="bg-excel-200 p-0.5 rounded-full">
                     <Check className="w-3 h-3 text-excel-700 shrink-0" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-slate-700 font-medium leading-relaxed">
            Pilihannya ada di tangan Anda: <br/>
            Tetap menjadi <span className="text-red-600 font-bold">'Palugada'</span> yang bingung, atau menjadi <span className="text-excel-600 font-bold">CEO</span> yang punya kendali.
          </p>
        </div>
      </div>
    </section>
  );
};
export default ComparisonSection;