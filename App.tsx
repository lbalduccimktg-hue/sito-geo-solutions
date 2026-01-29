
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import SocialProof from './components/SocialProof';
import Fleet from './components/Fleet';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Rocciatore parallax logic: descend from top to bottom as user scrolls
  const rocciatoreY = useTransform(scrollYProgress, [0, 1], ["5%", "90%"]);
  
  return (
    <div ref={containerRef} className="relative min-h-screen bg-[#061626] selection:bg-amber-500/30 overflow-x-hidden">
      <Navbar />

      {/* Behavior A: Rocciatore Parallasse */}
      <motion.div 
        style={{ top: rocciatoreY }}
        className="fixed right-[5%] md:right-[5%] w-16 md:w-24 z-50 pointer-events-none"
      >
        <div className="relative">
          {/* Rope - made darker/more visible for both backgrounds */}
          <div className="absolute top-[-2000px] left-1/2 w-[2px] h-[3000px] bg-slate-500/50 shadow-sm"></div>
          {/* Silhouette Climber with high contrast shadow for visibility on white */}
          <img 
            src="https://raw.githubusercontent.com/StackBlitz-User-Assets/geo-solutions/main/climber-silhouette.png" 
            alt="Rocciatore"
            className="w-full h-auto drop-shadow-[0_0_15px_rgba(0,0,0,0.8)] filter brightness-110"
            onError={(e) => {
               // Fallback if asset fails
               (e.target as HTMLImageElement).src = "https://cdn-icons-png.flaticon.com/512/2821/2821105.png";
               (e.target as HTMLImageElement).style.filter = "invert(1)";
            }}
          />
        </div>
      </motion.div>

      <main className="relative z-10">
        {/* Dark (Original) */}
        <Hero /> 
        
        {/* Light (White) */}
        <About />
        
        {/* Light (White) - attached to About */}
        <SocialProof />
        
        {/* Dark (Original Blue) */}
        <Fleet />
        
        {/* Light (White) */}
        <Services />
        
        {/* Dark (Original Blue) */}
        <Portfolio />
        
        {/* Light (White) */}
        <Certifications />
        
        {/* Dark (Original Blue) */}
        <Contact />
      </main>

      <div className="relative z-20">
        <Footer />
      </div>
    </div>
  );
};

export default App;
