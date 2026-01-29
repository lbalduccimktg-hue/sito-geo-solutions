
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Data for the 3 main comparison projects
const projects = [
  {
    id: 1,
    title: "Consolidamento Versante",
    location: "Garfagnana, LU",
    before: "https://picsum.photos/seed/before1/1200/800?grayscale",
    after: "https://picsum.photos/seed/after1/1200/800"
  },
  {
    id: 2,
    title: "Messa in Sicurezza",
    location: "Media Valle, LU",
    before: "https://picsum.photos/seed/before2/1200/800?grayscale",
    after: "https://picsum.photos/seed/after2/1200/800"
  },
  {
    id: 3,
    title: "Ingegneria Naturalistica",
    location: "Appennino",
    before: "https://picsum.photos/seed/before3/1200/800?grayscale",
    after: "https://picsum.photos/seed/after3/1200/800"
  }
];

// Data for the recent projects gallery
const galleryImages = [
  { id: 1, src: "https://picsum.photos/seed/gallery1/800/600" },
  { id: 2, src: "https://picsum.photos/seed/gallery2/800/600" },
  { id: 3, src: "https://picsum.photos/seed/gallery3/800/600" },
  { id: 4, src: "https://picsum.photos/seed/gallery4/800/600" },
  { id: 5, src: "https://picsum.photos/seed/gallery5/800/600" },
  { id: 6, src: "https://picsum.photos/seed/gallery6/800/600" },
];

// Reusable Slider Component
const CompareSlider: React.FC<{ before: string; after: string; className?: string }> = ({ before, after, className = "" }) => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPos(percent);
  }, []);

  const onMouseDown = () => (isDragging.current = true);
  const onMouseUp = () => (isDragging.current = false);
  const onMouseMove = (e: React.MouseEvent) => {
    if (isDragging.current) handleMove(e.clientX);
  };
  const onTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    const stopDragging = () => (isDragging.current = false);
    window.addEventListener('mouseup', stopDragging);
    window.addEventListener('touchend', stopDragging);
    return () => {
      window.removeEventListener('mouseup', stopDragging);
      window.removeEventListener('touchend', stopDragging);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden cursor-ew-resize select-none bg-black ${className}`}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onTouchStart={onMouseDown}
      onTouchMove={onTouchMove}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Before Image (Bottom Layer) */}
      <img 
        src={before} 
        alt="Prima" 
        className="absolute inset-0 w-full h-full object-cover pointer-events-none" 
      />
      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm px-3 py-1 rounded text-white text-[10px] md:text-xs font-bold uppercase tracking-wider border border-white/10 z-10 pointer-events-none">
        Prima
      </div>

      {/* After Image (Top Layer, Clipped) */}
      <div 
        className="absolute inset-0 z-10 pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <img 
          src={after} 
          alt="Dopo" 
          className="absolute inset-0 w-full h-full object-cover" 
        />
        <div className="absolute top-4 right-4 bg-amber-500/90 backdrop-blur-sm px-3 py-1 rounded text-[#061626] text-[10px] md:text-xs font-bold uppercase tracking-wider shadow-sm">
          Dopo
        </div>
      </div>

      {/* Slider Handle */}
      <div 
        className="absolute top-0 bottom-0 z-20 w-0.5 md:w-1 bg-white shadow-[0_0_20px_rgba(0,0,0,0.5)] pointer-events-none"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full bg-white shadow-xl flex items-center justify-center border border-slate-200">
          <svg className="w-4 h-4 md:w-5 md:h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
          </svg>
        </div>
      </div>
    </div>
  );
};

const Portfolio: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<typeof galleryImages[0] | null>(null);

  return (
    <section id="portfolio" className="py-40 relative overflow-hidden bg-[#061626]">
       {/* Subtle Pattern */}
       <div className="absolute inset-0 opacity-10 pointer-events-none grid-pattern"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-amber-500 font-bold uppercase tracking-[0.2em] text-sm mb-4">Il Nostro Portfolio</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Prima e Dopo</h3>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed font-light">
            Esplora i nostri interventi trascinando lo slider. Clicca sul pulsante per ingrandire.
          </p>
        </div>

        {/* Grid of 3 Projects (Prima/Dopo) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 border-b border-white/10 pb-24">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              layoutId={`container-${project.id}`}
              className="group flex flex-col gap-5"
            >
              {/* Card Container for Slider (Interactive thumbnail) */}
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black">
                {/* The Slider is active here too */}
                <CompareSlider before={project.before} after={project.after} />
                
                {/* Expand Button Overlay */}
                <button 
                  onClick={() => setSelectedProject(project)}
                  className="absolute bottom-4 right-4 z-30 bg-[#061626]/80 hover:bg-amber-500 hover:text-[#061626] text-white p-3 rounded-full backdrop-blur-md transition-all border border-white/10 group-hover:scale-110 shadow-lg"
                  aria-label="Vedi in grande"
                  title="Vedi in grande"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                </button>
              </div>
              
              {/* Info */}
              <div className="px-2">
                 <div className="text-amber-500 text-xs font-bold uppercase tracking-widest mb-1">{project.location}</div>
                 <h4 
                   className="text-white font-extrabold text-xl cursor-pointer hover:text-amber-500 transition-colors inline-block"
                   onClick={() => setSelectedProject(project)}
                 >
                   {project.title}
                 </h4>
              </div>
            </motion.div>
          ))}
        </div>

        {/* NEW SECTION: Gallery of Recent Projects */}
        <div className="mt-24">
          <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-12 text-center">
            Altri nostri progetti
          </h3>
          
          <div className="relative w-full">
            {/* Horizontal Scroll Container */}
            <div className="flex overflow-x-auto gap-8 pb-12 snap-x snap-mandatory px-6 -mx-6 md:mx-0 md:px-0 scrollbar-hide">
              {galleryImages.map((img) => (
                <motion.div 
                  key={img.id}
                  layoutId={`gallery-${img.id}`}
                  className="relative shrink-0 w-[85vw] md:w-[450px] aspect-video rounded-3xl overflow-hidden snap-center border border-white/10 shadow-xl cursor-zoom-in"
                  initial={{ scale: 0.9, opacity: 0.7 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  viewport={{ amount: 0.6 }} // Trigger scale when 60% visible
                  onClick={() => setSelectedGalleryImage(img)}
                >
                  <img 
                    src={img.src} 
                    alt={`Progetto recente ${img.id}`} 
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061626]/80 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="bg-amber-500/20 p-3 rounded-full backdrop-blur-sm">
                      <svg className="w-6 h-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            {/* Scroll Indicator Hint */}
            <div className="hidden md:flex justify-center gap-2 mt-2">
              <div className="text-slate-500 text-xs uppercase tracking-widest animate-pulse">Scorri e clicca per ingrandire</div>
            </div>
          </div>
        </div>

        {/* Modal for Before/After & Gallery */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-sm"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div 
                layoutId={`container-${selectedProject.id}`}
                className="w-full max-w-6xl bg-[#061626] rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col h-[70vh] md:h-[85vh]"
                onClick={(e) => e.stopPropagation()} 
              >
                <div className="p-6 md:p-8 flex justify-between items-center border-b border-white/5 bg-[#061626]">
                  <div>
                    <h3 className="text-2xl font-extrabold text-white leading-none">{selectedProject.title}</h3>
                    <p className="text-amber-500 text-xs font-bold uppercase tracking-widest mt-1">{selectedProject.location}</p>
                  </div>
                  <button 
                    onClick={() => setSelectedProject(null)}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>
                
                {/* The Slider inside the modal (Large View) */}
                <div className="flex-1 w-full relative bg-black">
                  <CompareSlider before={selectedProject.before} after={selectedProject.after} className="h-full" />
                </div>
                
                <div className="p-4 bg-[#061626] text-center text-slate-400 text-xs border-t border-white/5">
                  Trascina il cursore per confrontare il prima e dopo.
                </div>
              </motion.div>
            </motion.div>
          )}

          {selectedGalleryImage && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8 bg-black/95 backdrop-blur-sm"
              onClick={() => setSelectedGalleryImage(null)}
            >
               <motion.div 
                layoutId={`gallery-${selectedGalleryImage.id}`}
                className="relative max-w-7xl max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl bg-black"
                onClick={(e) => e.stopPropagation()}
              >
                 <img 
                   src={selectedGalleryImage.src} 
                   alt={`Progetto ${selectedGalleryImage.id}`} 
                   className="w-auto h-auto max-w-full max-h-[90vh] object-contain"
                 />
                 <button 
                    onClick={() => setSelectedGalleryImage(null)}
                    className="absolute top-4 right-4 bg-black/50 hover:bg-black/80 text-white w-10 h-10 flex items-center justify-center rounded-full backdrop-blur-md transition-colors border border-white/10"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Portfolio;
