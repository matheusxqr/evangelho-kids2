
import React from 'react';
import { motion } from 'framer-motion';
import { Palette } from 'lucide-react';
import { IMAGES } from '../constants';

const DrawingsPreviewSection: React.FC = () => {
  // Real drawing examples
  const drawingExamples = [
    "https://i.imgur.com/AnoHnAB.png",
    "https://i.imgur.com/TOKJkTo.png",
    "https://i.imgur.com/MmgpMB9.png",
    "https://i.imgur.com/AAO8ljS.png",
    "https://i.imgur.com/3MkhdO6.png",
    "https://i.imgur.com/RoIoZCW.png",
    "https://i.imgur.com/reXLwGd.png",
    "https://i.imgur.com/5Hn0FRq.png",
    "https://i.imgur.com/vNnfsqu.png"
  ];

  return (
    <section className="relative w-full py-20 overflow-hidden bg-[#fffdf5]">
      {/* Background Texture */}
      <div 
        className="absolute inset-0 opacity-5 -z-10" 
        style={{ backgroundImage: `url(${IMAGES.bgTexture})` }}
      />
      
      {/* Soft Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-lightBlue rounded-full blur-[120px] opacity-10 -z-10" />

      <div className="max-w-7xl mx-auto px-4 relative z-10 mb-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-block p-3 bg-white border border-slate-100 rounded-2xl text-brand-purple shadow-sm mb-4">
            <Palette size={32} strokeWidth={2.5} />
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-black text-slate-800 leading-tight">
             Exemplos de desenhos que você irá<br />
             <span className="text-brand-purple">encontrar em nossos livros</span>
          </h2>
        </motion.div>
      </div>

      {/* Marquee Container */}
      <div className="relative w-full py-8 overflow-hidden flex items-center mask-linear-fade">
        {/* Left/Right Fade Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-12 md:w-32 bg-gradient-to-r from-[#fffdf5] to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 md:w-32 bg-gradient-to-l from-[#fffdf5] to-transparent z-20 pointer-events-none" />

        <motion.div 
          className="flex gap-6 md:gap-8 px-4"
          // Moving from Left to Right (-50% to 0%)
          animate={{ x: ["-50%", "0%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          {/* Double array for seamless loop */}
          {[...drawingExamples, ...drawingExamples].map((src, idx) => (
            <motion.div 
              key={idx} 
              className="w-48 md:w-64 flex-shrink-0 bg-white p-2 rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.08)] border border-slate-100 transform transition-transform hover:scale-105 hover:rotate-1 hover:shadow-xl hover:z-10 cursor-default group"
            >
              <div className="w-full aspect-[3/4] bg-slate-50 rounded-xl overflow-hidden relative">
                <img 
                  src={src} 
                  alt={`Exemplo de desenho ${idx}`} 
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default DrawingsPreviewSection;
