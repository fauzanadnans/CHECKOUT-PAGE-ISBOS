import React from 'react';
import { Sheet } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-12">
      <div className="w-full px-6 flex flex-col items-center text-center gap-6">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-slate-900 opacity-80">
          <div className="bg-slate-800 text-white p-1.5 rounded-lg">
            <Sheet size={20} />
          </div>
          <span>Digital Operations Assistant</span>
        </div>
        
        <div className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} ISBOS. All rights reserved.
        </div>
        
        <div className="flex gap-6">
           <a href="#" className="text-slate-500 hover:text-slate-900 text-sm">Privacy Policy</a>
           <a href="#" className="text-slate-500 hover:text-slate-900 text-sm">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};
export default Footer;