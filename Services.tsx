
import React from 'react';
import { motion } from 'framer-motion';

const Services: React.FC = () => {
  const services = [
    {
      title: "Sistemazione idraulico-forestale",
      desc: "Interventi per ripristinare corsi d'acqua, sponde e versanti, con tecniche integrate a basso impatto.",
      icon: "💧"
    },
    {
      title: "Difesa del suolo",
      desc: "Soluzioni per la stabilizzazione dei pendii, la prevenzione delle frane e la riduzione del rischio idrogeologico.",
      icon: "🛡️"
    },
    {
      title: "Ingegneria naturalistica",
      desc: "Opere che combinano tecniche costruttive e materiali naturali per consolidare il terreno.",
      icon: "🌱"
    },
    {
      title: "Disgaggi e lavori in fune",
      desc: "Rimozione controllata di materiale instabile e interventi in aree non accessibili ai mezzi tradizionali.",
      icon: "🪢"
    },
    {
      title: "Micropali e tiranti",
      desc: "Realizzazione di opere di fondazione e stabilizzazione per garantire sicurezza e durabilità.",
      icon: "🏗️"
    },
    {
      title: "Disgaggi e consolidamento di pareti rocciose",
      desc: "Messa in sicurezza di pareti instabili tramite disgaggio controllato, posa di reti paramassi e rafforzamenti corticali.",
      icon: "🏔️"
    },
    {
      title: "Lavori con tecniche alpinistiche con alta esposizione",
      desc: "Interventi specializzati in quota e in zone inaccessibili, eseguiti in sicurezza mediante accesso su fune senza ponteggi.",
      icon: "🧗"
    },
    {
      title: "Lavorazioni particolari su versanti impervi con escavatori tipo ragno",
      desc: "Scavi, movimenti terra e opere di ingegneria su pendenze estreme grazie all'utilizzo di escavatori ragno.",
      icon: "🚜"
    }
  ];

  return (
    <section id="servizi" className="py-40 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-24">
          <h2 className="text-amber-500 font-bold uppercase tracking-[0.2em] text-sm mb-4">Servizi Operativi</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-[#061626]">Le nostre aree operative.</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
          {services.map((s, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="h-full"
            >
              <div className="h-full relative overflow-hidden p-8 rounded-[2rem] bg-[#061626] border border-white/5 shadow-xl hover:-translate-y-2 hover:shadow-[0_20px_40px_-10px_rgba(245,158,11,0.4)] group transition-all duration-300 cursor-default">
                {/* Pattern Background: Visible by default, fades out on hover to show solid blue */}
                <div className="absolute inset-0 plus-pattern opacity-20 group-hover:opacity-0 transition-opacity duration-300 pointer-events-none"></div>

                {/* Content wrapped to sit above pattern */}
                <div className="relative z-10">
                  <div className="text-5xl mb-6 group-hover:scale-110 transition-transform origin-left">{s.icon}</div>
                  <h4 className="text-xl font-bold text-white mb-4">{s.title}</h4>
                  <p className="text-slate-300 text-sm leading-relaxed font-medium">{s.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
