
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { IMAGES } from '../constants';
import Button from './Button';

const FinalCTASection: React.FC = () => {
  const scrollToPricing = () => {
    const section = document.getElementById('pricing');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full py-24 md:py-32 overflow-hidden bg-gradient-to-b from-red-50 to-brand-yellow/10">
      {/* Background Texture */}
      <div 
        className="absolute inset-0 opacity-5 -z-10" 
        style={{ backgroundImage: `url(${IMAGES.bgTexture})` }}
      />
      
      {/* Ambient Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand-gold rounded-full blur-[180px] opacity-20 -z-10" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-display font-black text-brand-blue mb-8 leading-tight drop-shadow-sm">
            A fé não pode ser deixada 'pra depois'.
          </h2>
          
          <p className="text-xl md:text-2xl text-slate-700 font-medium mb-12 max-w-3xl mx-auto leading-relaxed">
            Clique no botão abaixo e dê às crianças um ambiente <span className="text-brand-green font-bold">divertido</span>, <span className="text-brand-blue font-bold">seguro</span> e <span className="text-brand-purple font-bold">profundamente cristão</span> para crescerem na fé.
          </p>

          <div className="relative inline-block group">
            {/* Continuous Pulse Effect behind button */}
            <div className="absolute inset-0 bg-brand-gold rounded-full blur-xl opacity-40 group-hover:opacity-60 animate-pulse transition-opacity duration-500" />
            
            <Button 
              text="Garantir o Kit Cristão Agora!" 
              onClick={scrollToPricing}
              className="relative z-10 px-10 py-6 text-xl md:text-3xl shadow-[0_10px_50px_rgba(245,158,11,0.5)] border-yellow-200 animate-[float_4s_ease-in-out_infinite]" 
            />
            
            <motion.div 
              animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -top-6 -right-6 text-brand-yellow drop-shadow-md hidden md:block"
            >
              <Sparkles size={48} fill="currentColor" />
            </motion.div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default FinalCTASection;
