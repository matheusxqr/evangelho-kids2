
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, CheckCircle2, Sparkles } from 'lucide-react';
import { IMAGES } from '../constants';

const ValueComparisonSection: React.FC = () => {
  const items = [
    { label: "Livros de colorir", price: "R$ 60,00" },
    { label: "Jogos bíblicos", price: "R$ 40,00" },
    { label: "Quadrinhos", price: "R$ 50,00" },
    { label: "Atividades educativas", price: "R$ 29,90" },
    { label: "Adesivos", price: "R$ 10,00" },
    { label: "Guia de orações", price: "R$ 19,90" },
  ];

  return (
    <section className="relative w-full py-20 overflow-hidden bg-slate-50">
      {/* Background Texture */}
      <div 
        className="absolute inset-0 opacity-5 -z-10" 
        style={{ backgroundImage: `url(${IMAGES.bgTexture})` }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-display font-black text-slate-700 mb-4">
            Quanto custaria tudo isso?
          </h2>
        </motion.div>

        <div className="flex flex-col items-center">
          
          {/* The "Receipt" Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white w-full max-w-md rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-slate-200 overflow-hidden relative"
          >
            {/* Header */}
            <div className="bg-slate-100 p-6 text-center border-b border-slate-200">
              <p className="font-bold text-slate-600 text-lg uppercase tracking-wide">Se comprasse separadamente</p>
            </div>

            {/* List */}
            <div className="p-8 space-y-4">
              {items.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex justify-between items-center text-slate-600 border-b border-dashed border-slate-100 pb-2 last:border-0"
                >
                  <span className="font-medium flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                    {item.label}
                  </span>
                  <span className="font-mono text-slate-500">{item.price}</span>
                </motion.div>
              ))}
            </div>

            {/* Total */}
            <div className="bg-slate-50 p-6 border-t border-slate-200 flex justify-between items-center">
              <span className="font-bold text-xl text-slate-500">Total Real:</span>
              <motion.span 
                initial={{ scale: 1 }}
                whileInView={{ scale: [1, 1.1, 1] }}
                transition={{ delay: 1 }}
                className="font-black text-3xl text-slate-400 line-through decoration-red-400 decoration-4"
              >
                R$ 189,90
              </motion.span>
            </div>
          </motion.div>

          {/* Animated Arrow */}
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="my-8 text-brand-gold"
          >
            <ArrowDown size={48} strokeWidth={3} />
          </motion.div>

          {/* The Deal Highlight */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
             <div className="absolute inset-0 bg-brand-gold blur-2xl opacity-30 rounded-full group-hover:opacity-50 transition-opacity duration-500" />
             
             <div className="relative bg-gradient-to-r from-brand-yellow to-brand-gold text-white p-1 rounded-[2rem] shadow-2xl transform rotate-[-2deg] hover:rotate-0 transition-transform duration-300">
                <div className="bg-white/10 backdrop-blur-sm rounded-[1.8rem] px-8 py-6 md:px-12 md:py-8 border border-white/30 text-center">
                  <div className="flex items-center justify-center gap-2 mb-2 text-yellow-100 font-bold uppercase tracking-widest text-sm">
                    <Sparkles size={16} /> Economia Gigante
                  </div>
                  <p className="text-xl md:text-2xl font-medium text-yellow-50 mb-2">Hoje, por apenas:</p>
                  <div className="text-4xl md:text-6xl font-black font-display drop-shadow-md">
                    R$ 19,90
                  </div>
                  <p className="text-sm md:text-base text-white/80 mt-2 font-medium">
                    ou R$ 37,90 no Plano Premium
                  </p>
                </div>
                
                {/* Shine animation */}
                <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 animate-shine" />
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ValueComparisonSection;
