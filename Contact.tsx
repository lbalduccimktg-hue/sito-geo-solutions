
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FormData {
  name: string;
  email: string;
  entity: string;
  message: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', entity: '', message: '' });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors: Partial<FormData> = {};
    if (!formData.name) newErrors.name = 'Il nome è obbligatorio';
    if (!formData.email) newErrors.email = "L'email è obbligatoria";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Formato email non valido';
    if (!formData.message) newErrors.message = 'Il messaggio è obbligatorio';
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', entity: '', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contatti" className="py-40 relative overflow-hidden bg-[#061626]">
       {/* Subtle Pattern */}
       <div className="absolute inset-0 opacity-10 pointer-events-none grid-pattern"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 relative z-10 items-stretch">
        {/* Left Column: Info + Map */}
        <div className="flex flex-col h-full">
          <h2 className="text-amber-500 font-bold uppercase tracking-[0.2em] text-sm mb-4">Contatti</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-8">Siamo pronti ad intervenire.</h3>
          
          <div className="space-y-10 mb-12">
            
            {/* Email (Moved top) */}
            <div className="flex items-start gap-6">
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              </div>
              <div>
                <div className="text-white font-bold uppercase text-xs tracking-widest mb-1">Email</div>
                <div className="text-slate-400 font-medium">gsgarfagnana@gmail.com</div>
                <div className="text-slate-500 text-sm">PEC: gsgarfagnana@pec.it</div>
              </div>
            </div>

            {/* Phone (Middle) */}
            <div className="flex items-start gap-6">
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              </div>
              <div>
                <div className="text-white font-bold uppercase text-xs tracking-widest mb-1">Telefono (H24)</div>
                <div className="text-slate-400 font-medium">0583 265529</div>
              </div>
            </div>

            {/* Address (Moved bottom) */}
            <div className="flex items-start gap-6">
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              </div>
              <div>
                <div className="text-white font-bold uppercase text-xs tracking-widest mb-1">Indirizzo</div>
                <div className="text-slate-400 font-medium">Loc. Mencagli, 55051 Ponte all’Ania - Barga (Lucca)</div>
              </div>
            </div>
          </div>

          {/* Map moved here - Smaller (h-52) and Integrated */}
          <div className="mt-auto h-52 w-full rounded-[2rem] bg-white/5 border border-white/10 overflow-hidden relative shadow-xl group">
             <img 
               src="https://picsum.photos/seed/map/1200/600?grayscale" 
               alt="Mappa Sede" 
               className="w-full h-full object-cover opacity-40 group-hover:opacity-50 transition-opacity duration-500"
             />
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
               <div className="text-center">
                 <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center mx-auto mb-2 shadow-[0_0_20px_rgba(245,158,11,0.4)] animate-bounce">
                   <svg className="w-5 h-5 text-[#0f2a4a]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/></svg>
                 </div>
                 <h3 className="text-white font-bold text-lg drop-shadow-md">Dove siamo</h3>
               </div>
             </div>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="relative h-full flex items-stretch">
          <form onSubmit={handleSubmit} className="w-full p-10 rounded-[2.5rem] bg-white/5 border border-white/10 shadow-2xl backdrop-blur-md flex flex-col h-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-white/60 text-xs font-bold uppercase tracking-widest mb-2">Nome Completo *</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium placeholder:text-white/20"
                  placeholder="Mario Rossi"
                />
                {errors.name && <p className="text-red-500 text-[10px] mt-1 font-bold uppercase">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-white/60 text-xs font-bold uppercase tracking-widest mb-2">Email *</label>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium placeholder:text-white/20"
                  placeholder="mario@email.com"
                />
                {errors.email && <p className="text-red-500 text-[10px] mt-1 font-bold uppercase">{errors.email}</p>}
              </div>
            </div>
            <div className="mb-6">
              <label className="block text-white/60 text-xs font-bold uppercase tracking-widest mb-2">Ente o Ditta (Opzionale)</label>
              <input 
                type="text" 
                value={formData.entity}
                onChange={(e) => setFormData({...formData, entity: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium placeholder:text-white/20"
                placeholder="Nome Azienda"
              />
            </div>
            <div className="flex-grow flex flex-col mb-6">
              <label className="block text-white/60 text-xs font-bold uppercase tracking-widest mb-2">Messaggio *</label>
              <textarea 
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full flex-grow bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all resize-none font-medium placeholder:text-white/20 min-h-[150px]"
                placeholder="Descrivi la tua richiesta..."
              ></textarea>
              {errors.message && <p className="text-red-500 text-[10px] mt-1 font-bold uppercase">{errors.message}</p>}
            </div>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-slate-700 text-[#061626] font-bold py-5 rounded-xl transition-all shadow-lg shadow-amber-500/20 uppercase tracking-wider text-sm mt-auto"
            >
              {isSubmitting ? 'Invio in corso...' : 'Invia Messaggio'}
            </button>

            <AnimatePresence>
              {isSuccess && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex items-center justify-center bg-[#061626]/95 backdrop-blur-md rounded-[2.5rem] z-10 p-10 text-center border border-white/10"
                >
                  <div>
                    <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6 border border-green-500/40">
                      <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                    </div>
                    <h4 className="text-2xl font-black text-white mb-2">Inviato con successo!</h4>
                    <p className="text-slate-400 font-medium">Ti ricontatteremo il prima possibile.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
