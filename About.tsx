
import React, { useEffect, useRef } from 'react';
import { motion, useInView, animate } from 'framer-motion';

const Counter: React.FC<{ from: number; to: number; suffix?: string }> = ({ from, to, suffix = '' }) => {
  const nodeRef = useRef<HTMLDivElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;
    
    const node = nodeRef.current;
    const controls = animate(from, to, {
      duration: 2.5,
      ease: "easeOut",
      onUpdate(value) {
        if (node) node.textContent = Math.floor(value).toString() + suffix;
      }
    });

    return () => controls.stop();
  }, [from, to, suffix, inView]);

  return <div ref={nodeRef} className="text-4xl font-black text-[#061626] mb-2">{from}{suffix}</div>;
};

const About: React.FC = () => {
  return (
    <section id="chi-siamo" className="py-40 relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-slate-200"
          >
            <img 
              src="https://picsum.photos/seed/about/800/600" 
              alt="Team at work" 
              className="w-full h-full object-cover"
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-amber-500 font-bold uppercase tracking-[0.2em] text-sm mb-6">Chi Siamo</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-[#061626] mb-8 leading-tight">
              Un’azienda strutturata per interventi complessi.
            </h3>
            <div className="space-y-8 text-lg text-slate-600 leading-relaxed font-normal">
              <p>
                GEO SOLUTIONS GARFAGNANA S.R.L. opera da oltre vent’anni nel settore dei lavori in fune, della difesa del suolo e dell’ingegneria naturalistica.
              </p>
              <p>
                L’azienda dispone di personale qualificato, mezzi di proprietà e procedure interne che garantiscono rapidità, sicurezza e conformità normativa.
              </p>
              <p>
                Collaboriamo stabilmente con Enti Pubblici, Consorzi, Regioni e grandi aziende che richiedono interventi affidabili anche nelle condizioni più difficili.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 mt-16">
              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100">
                <Counter from={0} to={50} suffix="+" />
                <div className="text-sm font-bold uppercase tracking-widest text-slate-500">Dipendenti</div>
              </div>
              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100">
                <Counter from={0} to={15} suffix="+" />
                <div className="text-sm font-bold uppercase tracking-widest text-slate-500">Ragni Escavatori</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
