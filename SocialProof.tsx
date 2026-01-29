
import React from 'react';

const SocialProof: React.FC = () => {
  const partners = [
    "Regione Lazio", "Provincia di Pisa", "Sammontana", "Comune di Barga", "Regione Toscana", "Consorzi di Bonifica"
  ];

  return (
    <section className="pb-24 pt-0 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h4 className="text-center text-slate-400 font-bold uppercase tracking-[0.25em] text-xs mb-12">
          Enti e aziende che hanno scelto di lavorare con noi
        </h4>
        <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-10">
           {partners.map((partner) => (
             <span key={partner} className="text-[#061626] font-bold text-xl md:text-2xl tracking-tight italic opacity-50 hover:opacity-100 hover:text-amber-500 transition-all duration-300 cursor-default">
               {partner}
             </span>
           ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
