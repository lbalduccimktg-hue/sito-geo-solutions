
import React from 'react';
import { motion } from 'framer-motion';

const RagnoFooter: React.FC = () => {
  return (
    <div className="relative h-20 w-full overflow-hidden pointer-events-none z-10 bg-gradient-to-b from-transparent to-[#0f2a4a]">
      {/* Behavior B: Ragno Meccanico */}
      <motion.div
        initial={{ x: '-100%' }}
        whileInView={{ x: '200%' }}
        viewport={{ once: true, margin: "0px 0px -100px 0px" }}
        transition={{ duration: 15, ease: "linear" }}
        className="absolute bottom-0 w-32 h-20 flex items-end justify-center"
      >
        <div className="relative">
          <img 
            src="https://cdn-icons-png.flaticon.com/512/3233/3233866.png" 
            alt="Ragno Escavatore" 
            className="w-full h-auto drop-shadow-[0_0_10px_rgba(245,158,11,0.3)] filter invert"
          />
          {/* Subtle tracks effect */}
          <div className="absolute bottom-0 left-[-100px] right-0 h-[2px] bg-amber-500/10"></div>
        </div>
      </motion.div>
    </div>
  );
};

export default RagnoFooter;
