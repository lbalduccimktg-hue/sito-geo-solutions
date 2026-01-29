
import React from 'react';
import { motion } from 'framer-motion';

const Fleet: React.FC = () => {
  return (
    <section id="mezzi" className="py-40 relative overflow-hidden bg-[#061626]">
      {/* Subtle Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none grid-pattern"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-amber-500 font-bold uppercase tracking-[0.2em] text-sm mb-4">Parco Mezzi</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Mezzi di proprietà per operare ovunque.</h3>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed font-light">
            Possedere internamente i mezzi significa garantire tempestività, autonomia decisionale e continuità operativa anche nelle aree più impervie.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            { name: "Ragno Escavatore", count: "15+ Unità", img: "https://picsum.photos/seed/excavator/400/300" },
            { name: "Attrezzatura Lavori in Quota", count: "Certificata", img: "https://picsum.photos/seed/climbing/400/300" },
            { name: "Mezzi Fuoristrada", count: "8+ Unità", img: "https://picsum.photos/seed/4x4/400/300" }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="group rounded-[2rem] overflow-hidden bg-white/5 border border-white/10 hover:border-amber-500/50 transition-all duration-300"
            >
              <div className="h-64 overflow-hidden relative">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-[#061626]/20 group-hover:bg-transparent transition-colors"></div>
              </div>
              <div className="p-8">
                <div className="text-white font-extrabold text-2xl mb-2">{item.name}</div>
                <div className="text-amber-500 font-bold uppercase tracking-widest text-xs">{item.count}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Fleet;
