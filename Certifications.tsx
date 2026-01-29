
import React from 'react';

const Certifications: React.FC = () => {
  const certs = [
    { title: "ISO 9001", label: "Qualità" },
    { title: "SOA", label: "Opere Pubbliche" },
    { title: "Albo Gestori", label: "Ambientali" },
    { title: "Abilitazioni", label: "Tecniche" }
  ];

  return (
    <section id="certificazioni" className="py-40 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-amber-500 font-bold uppercase tracking-[0.2em] text-sm mb-4">Conformità</h2>
        <h3 className="text-4xl md:text-5xl font-extrabold text-[#061626] mb-16">Certificazioni e conformità obbligatorie.</h3>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
          {certs.map((c, idx) => (
            <div key={idx} className="relative overflow-hidden p-10 rounded-[2.5rem] bg-[#061626] border border-white/5 shadow-xl hover:-translate-y-2 hover:shadow-[0_20px_40px_-10px_rgba(245,158,11,0.4)] transition-all flex flex-col items-center group">
               {/* Content is z-indexed to ensure it sits above background */}
               <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mb-8 border border-white/10 group-hover:scale-110 transition-transform shadow-sm relative z-10">
                 <svg className="w-10 h-10 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.745 3.745 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.745 3.745 0 013.296-1.043A3.745 3.745 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.745 3.745 0 013.296 1.043 3.745 3.745 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                 </svg>
               </div>
               <div className="text-2xl font-black text-white mb-2 relative z-10">{c.title}</div>
               <div className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] relative z-10">{c.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
