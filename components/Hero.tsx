
import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { IMAGES, COPY } from '../constants';
import Button from './Button';
import TrustBadges from './TrustBadges';

const Hero: React.FC = () => {
  const scrollToPricing = () => {
    const section = document.getElementById('pricing');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full overflow-hidden min-h-screen pb-20 pt-8 md:pt-12">
      {/* Background Layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-300 via-blue-100 to-white -z-20" />
      
      {/* Texture overlay */}
      <div 
        className="absolute inset-0 opacity-10 -z-10" 
        style={{ backgroundImage: `url(${IMAGES.bgTexture})` }}
      />

      {/* Ambient Light / Glow Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-yellow-200 rounded-full blur-[120px] opacity-40 -z-10 mix-blend-overlay" />
      <div className="absolute top-[20%] right-0 w-[600px] h-[600px] bg-blue-300 rounded-full blur-[100px] opacity-30 -z-10" />

      {/* Floating 3D Elements (Decoration) */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-40 left-4 md:left-20 opacity-60 hidden lg:block"
      >
        <Star size={48} className="text-brand-yellow fill-brand-yellow drop-shadow-lg" />
      </motion.div>
      <motion.div 
        animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-60 right-4 md:right-20 opacity-60 hidden lg:block"
      >
        <Star size={32} className="text-brand-lightBlue fill-brand-lightBlue drop-shadow-lg" />
      </motion.div>


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center z-10 relative">
        
        {/* Logo - Much Larger */}
        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="mb-6 md:mb-8 w-full flex justify-center"
        >
          <img 
            src={IMAGES.LOGO} 
            alt="Evangelho Kids Logo" 
            className="h-40 md:h-60 object-contain drop-shadow-xl hover:scale-105 transition-transform duration-300"
          />
        </motion.div>

        {/* Removed Black Friday Badge */}

        {/* Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-black text-4xl md:text-6xl lg:text-7xl text-brand-blue leading-[1.1] tracking-tight mb-4 drop-shadow-sm max-w-4xl"
        >
          {COPY.headline}
        </motion.h1>

        {/* Price - Much Smaller & Animated */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="relative group mb-4"
        >
           <div className="absolute inset-0 bg-brand-yellow blur-md opacity-40 rounded-full animate-pulse"></div>
           <div className="relative bg-gradient-to-r from-brand-yellow to-brand-gold text-white font-black text-base md:text-lg px-6 py-2 rounded-full shadow-md border border-yellow-100 rotate-[-2deg] flex items-center gap-2">
             <span className="drop-shadow-sm tracking-wide">{COPY.price}</span>
           </div>
        </motion.div>

        {/* Central 3D Mockup */}
        <motion.div
           initial={{ y: 50, opacity: 0, scale: 0.9 }}
           whileInView={{ y: 0, opacity: 1, scale: 1 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ type: "spring", duration: 1.2, bounce: 0.3 }}
           className="relative w-full max-w-5xl mt-4 md:mt-8 mb-8"
        >
           {/* Glow behind image */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-white/60 blur-3xl rounded-full" />
           
           {/* Floating Animation Wrapper */}
           <motion.div
             animate={{ y: [-10, 10, -10] }}
             transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
           >
              <img 
                src={IMAGES.MOCKUP} 
                alt="Kit Evangelho Kids Completo" 
                className="w-full h-auto object-contain drop-shadow-2xl relative z-10"
              />
           </motion.div>

            {/* Sticker Badge */}
           <motion.div 
             animate={{ scale: [1, 1.1, 1], rotate: [12, 17, 12] }}
             transition={{ duration: 3, repeat: Infinity }}
             className="absolute top-0 right-[10%] md:right-[20%] bg-brand-green text-white font-bold rounded-full w-16 h-16 md:w-24 md:h-24 flex items-center justify-center text-center shadow-lg border-4 border-white z-20"
           >
             <span className="text-xs md:text-base leading-tight">200+<br/>Itens</span>
           </motion.div>
        </motion.div>

        {/* Subheadline */}
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-lg md:text-2xl text-gray-700 font-medium mb-8 max-w-2xl mx-auto leading-relaxed"
        >
          {COPY.subheadline}
        </motion.p>

        {/* CTA Section */}
        <div className="flex flex-col items-center gap-4 w-full">
           <Button text={COPY.cta} onClick={scrollToPricing} className="w-full md:w-auto px-12 py-5 text-lg md:text-2xl" />
        </div>

        <TrustBadges />
      </div>
      
      {/* Bottom Cloud Separator */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none rotate-180">
        <svg className="relative block w-[calc(100%+1.3px)] h-[60px] md:h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#FFFFFF"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
