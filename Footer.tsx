
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="relative z-10">
      {/* Orange Divider: Shadow removed, reduced opacity/height to make it "less sharp" */}
      <div className="w-full h-1 bg-amber-500/50 relative z-20"></div>

      {/* Footer Content: Background changed to #061626 to match the section above */}
      <div className="bg-[#061626] pt-20 pb-12 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-5 mb-8">
                <div className="w-16 h-16 rounded-full bg-white p-2 overflow-hidden shadow-lg">
                  <img 
                    src="https://raw.githubusercontent.com/StackBlitz-User-Assets/geo-solutions/main/logo-gsg.png" 
                    alt="GSG Logo" 
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h4 className="text-white font-black text-2xl tracking-tight leading-none">GEO SOLUTIONS</h4>
                  <p className="text-amber-500 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">Garfagnana S.R.L.</p>
                </div>
              </div>
              <p className="text-slate-400 max-w-md leading-relaxed mb-10 font-medium text-sm">
                Specialisti in lavori in fune, ingegneria naturalistica e soluzioni operative complesse. 
                Interveniamo dove gli altri si fermano, garantendo sicurezza e precisione.
              </p>
              <div className="text-slate-600 text-xs font-semibold uppercase tracking-wider">
                © 2024 Geo Solutions Garfagnana S.R.L.<br/>P.IVA 01234567890
              </div>
            </div>

            <div>
              <h5 className="text-amber-500 font-black uppercase text-xs tracking-[0.25em] mb-8">Link Rapidi</h5>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#chi-siamo" className="text-slate-400 hover:text-white transition-colors flex items-center gap-3"><span className="w-1 h-1 rounded-full bg-amber-500"></span> Chi Siamo</a></li>
                <li><a href="#mezzi" className="text-slate-400 hover:text-white transition-colors flex items-center gap-3"><span className="w-1 h-1 rounded-full bg-amber-500"></span> Parco Mezzi</a></li>
                <li><a href="#servizi" className="text-slate-400 hover:text-white transition-colors flex items-center gap-3"><span className="w-1 h-1 rounded-full bg-amber-500"></span> Servizi</a></li>
                <li><a href="#portfolio" className="text-slate-400 hover:text-white transition-colors flex items-center gap-3"><span className="w-1 h-1 rounded-full bg-amber-500"></span> Portfolio</a></li>
              </ul>
            </div>

            <div>
              <h5 className="text-amber-500 font-black uppercase text-xs tracking-[0.25em] mb-8">Legale & Contatti</h5>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Cookie Policy</a></li>
                <li className="pt-4 text-slate-400">
                    <span className="block text-white text-xs font-bold uppercase tracking-widest mb-1">Email</span>
                    <a href="mailto:gsgarfagnana@gmail.com" className="hover:text-amber-500 transition-colors">gsgarfagnana@gmail.com</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
