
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

  return <div ref={nodeRef} className="text-3xl font-black text-amber-500 mb-1">{from}{suffix}</div>;
};

const Hero: React.FC = () => {
  const stats = [
    { value: 20, suffix: '+', label: 'Anni Esperienza' },
    { value: 500, suffix: '+', label: 'Progetti Completati' },
    { value: 100, suffix: '%', label: 'Clienti Soddisfatti' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 pb-24 overflow-hidden bg-[#061626]">
      <div className="fixed inset-0 plus-pattern pointer-events-none z-0 opacity-100"></div>
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10">
        
        {/* Left Side: Content */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 mb-8">
              <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse"></span>
              <span className="text-amber-500 text-xs font-bold uppercase tracking-widest">Sicurezza e Professionalità Certificate</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] mb-8">
              Lavori in Fune e <br />
              <span className="text-amber-500">Ingegneria <br /> Naturalistica</span>
            </h1>
            
            <p className="text-lg text-slate-300 mb-10 max-w-xl leading-relaxed font-light">
              Soluzioni specializzate per la difesa del suolo, sistemazioni idraulico-forestali e interventi su pareti rocciose. Al servizio di Enti Pubblici e Grandi Aziende.
            </p>

            <div className="flex flex-wrap gap-4 mb-16">
              <a 
                href="#contatti"
                className="bg-amber-500 hover:bg-amber-600 text-[#061626] font-extrabold py-4 px-8 rounded-xl transition-all shadow-xl shadow-amber-500/20 text-center"
              >
                Richiedi un sopralluogo tecnico
              </a>
              <a 
                href="#chi-siamo"
                className="bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-sm text-white font-bold py-4 px-8 rounded-xl transition-all text-center"
              >
                Scopri di Più
              </a>
            </div>

            {/* Stats Row with Animated Counters */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10">
              {stats.map((stat, idx) => (
                <div key={idx}>
                  <Counter from={0} to={stat.value} suffix={stat.suffix} />
                  <div className="text-xs uppercase tracking-widest text-slate-400 font-bold leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Side: Visual Cards */}
        <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative w-full max-w-md md:max-w-full aspect-[4/5] md:h-[650px] p-6"
          >
            {/* Main Video/Image Frame */}
            <div className="absolute inset-6 rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl bg-[#1a2b3c] z-10">
               <img 
                 src="https://picsum.photos/seed/geosolutions/800/1000" 
                 alt="Intervento in fune" 
                 className="w-full h-full object-cover opacity-60"
               />
               <div className="absolute inset-0 flex items-center justify-center">
                 <button className="w-20 h-20 rounded-full bg-amber-500 text-[#061626] flex items-center justify-center shadow-2xl shadow-amber-500/40 hover:scale-110 transition-transform">
                   <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                 </button>
               </div>
               <div className="absolute bottom-8 left-8 right-8">
                 <p className="text-white font-bold text-xl drop-shadow-lg mb-1">Presentazione Aziendale</p>
                 <p className="text-white/60 text-sm">Video del Titolare</p>
               </div>
            </div>

            {/* Floating Info Cards */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-16 left-0 md:left-0 bg-white/95 backdrop-blur-md p-4 pr-6 rounded-2xl shadow-2xl flex items-center gap-4 border border-white/20 z-20"
            >
              <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
                <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
              </div>
              <div>
                <div className="text-[#061626] font-black text-sm uppercase leading-tight">Team</div>
                <div className="text-slate-500 text-xs font-medium">Specializzato</div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-16 right-0 md:right-0 bg-white/95 backdrop-blur-md p-4 pr-6 rounded-2xl shadow-2xl flex items-center gap-4 border border-white/20 z-20"
            >
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
              </div>
              <div>
                <div className="text-[#061626] font-black text-sm uppercase leading-tight">Certificati</div>
                <div className="text-slate-500 text-xs font-medium uppercase tracking-widest">ISO 9001</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Background Decor */}
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[#061626] to-transparent z-0"></div>
    </section>
  );
};

export default Hero;
