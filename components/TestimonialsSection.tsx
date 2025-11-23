
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { IMAGES } from '../constants';

const TestimonialsSection: React.FC = () => {
  // Real testimonial images
  const testimonials = [
    "https://i.imgur.com/TawZy7D.png",
    "https://i.imgur.com/9gq2y88.png",
    "https://i.imgur.com/iJV5HgT.png",
    "https://i.imgur.com/7hhNk0i.png",
    "https://i.imgur.com/29WUbrd.png",
    "https://i.imgur.com/CfBiPMT.png",
    "https://i.imgur.com/s4xq8T6.png",
    "https://i.imgur.com/jwG1hWM.png"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="relative w-full py-20 md:py-32 overflow-hidden bg-white">
       {/* Background Texture */}
       <div 
        className="absolute inset-0 opacity-5 -z-10" 
        style={{ backgroundImage: `url(${IMAGES.bgTexture})` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-4">
            <div className="flex gap-1">
              {[1,2,3,4,5].map(i => (
                <Star key={i} size={20} className="text-brand-gold fill-brand-gold" />
              ))}
            </div>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-black text-brand-blue drop-shadow-sm relative inline-block">
            O que mais de 5.200 famílias estão dizendo
            <span className="absolute -right-8 -top-8 text-4xl animate-pulse">✨</span>
          </h2>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative max-w-6xl mx-auto">
          
          {/* Buttons - Visible on all screens now */}
          <button 
            onClick={prevSlide}
            className="absolute left-2 md:-left-12 top-1/2 -translate-y-1/2 z-20 bg-white text-brand-blue p-2 md:p-3 rounded-full shadow-lg hover:scale-110 transition-transform border border-slate-100 flex items-center justify-center"
            aria-label="Anterior"
          >
            <ChevronLeft size={28} strokeWidth={2.5} />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-2 md:-right-12 top-1/2 -translate-y-1/2 z-20 bg-white text-brand-blue p-2 md:p-3 rounded-full shadow-lg hover:scale-110 transition-transform border border-slate-100 flex items-center justify-center"
            aria-label="Próximo"
          >
            <ChevronRight size={28} strokeWidth={2.5} />
          </button>

          {/* Slider Track */}
          <div className="overflow-hidden py-10 -my-10 px-4">
            <motion.div 
              className="flex gap-6"
              drag="x"
              dragConstraints={{ right: 0, left: -((testimonials.length - 1) * 320) }}
              animate={{ x: -currentIndex * 320 }} // 300px card + 20px gap approx
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              style={{ cursor: 'grab' }}
            >
              {testimonials.map((src, index) => (
                <motion.div 
                  key={index}
                  className="min-w-[280px] md:min-w-[320px] h-[500px] bg-white rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-slate-100 relative p-2 flex flex-col select-none"
                  whileHover={{ y: -5, scale: 1.02 }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  {/* Fake Mobile UI Header */}
                  <div className="h-8 border-b border-slate-100 flex items-center px-4 gap-2 bg-slate-50 rounded-t-[1.5rem]">
                     <div className="w-2 h-2 rounded-full bg-red-400"></div>
                     <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                     <div className="w-2 h-2 rounded-full bg-green-400"></div>
                  </div>

                  {/* Image Container */}
                  <div className="flex-1 bg-slate-100 rounded-b-[1.5rem] relative overflow-hidden">
                     <img 
                       src={src} 
                       alt={`Depoimento ${index + 1}`} 
                       className="w-full h-full object-contain"
                       loading="lazy"
                     />
                  </div>

                </motion.div>
              ))}
            </motion.div>
          </div>
          
          {/* Mobile Navigation Dots (Optional visual indicator alongside arrows) */}
          <div className="flex justify-center gap-2 mt-8 flex-wrap px-4">
             {testimonials.map((_, idx) => (
               <button 
                 key={idx}
                 onClick={() => setCurrentIndex(idx)}
                 className={`w-3 h-3 rounded-full transition-colors ${idx === currentIndex ? 'bg-brand-blue' : 'bg-slate-200'}`}
               />
             ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
