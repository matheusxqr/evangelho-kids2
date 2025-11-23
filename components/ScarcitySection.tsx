
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Timer, AlertCircle } from 'lucide-react';
import { IMAGES } from '../constants';
import Button from './Button';

const ScarcitySection: React.FC = () => {
  // Countdown logic (Mocking 2 days, 4 hours from "now")
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Set a target date 28 hours from now for demo purposes
    const targetDate = new Date();
    targetDate.setHours(targetDate.getHours() + 28);
    targetDate.setMinutes(targetDate.getMinutes() + 45);

    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        // Reset for demo loop
        targetDate.setHours(targetDate.getHours() + 24);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const scrollToPricing = () => {
    const section = document.getElementById('pricing');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const TimeBox = ({ value, label }: { value: number, label: string }) => (
    <div className="flex flex-col items-center mx-2 md:mx-4">
      <div className="bg-white/90 backdrop-blur-sm w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center shadow-[0_4px_0_#e2e8f0] border border-slate-200 mb-2">
         <span className="font-display font-black text-2xl md:text-4xl text-slate-800">
           {value.toString().padStart(2, '0')}
         </span>
      </div>
      <span className="text-xs font-bold uppercase tracking-widest text-slate-500">{label}</span>
    </div>
  );

  return (
    <section className="relative w-full py-20 md:py-28 overflow-hidden bg-gradient-to-b from-white to-red-50">
      {/* Background Texture */}
      <div 
        className="absolute inset-0 opacity-5 -z-10" 
        style={{ backgroundImage: `url(${IMAGES.bgTexture})` }}
      />

      {/* Ambient Light - Warmer for urgency */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-red-200 rounded-full blur-[150px] opacity-20 -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-2 text-brand-red font-bold text-sm uppercase tracking-widest mb-6 bg-red-100 px-4 py-1 rounded-full animate-pulse">
            <Timer size={16} /> O tempo está acabando
          </div>
          
          <h2 className="text-2xl md:text-3xl font-medium text-slate-700 leading-relaxed max-w-3xl mx-auto">
            "Esta promoção existe para alcançar o máximo de famílias — mas o valor volta ao normal em poucos dias. <span className="font-bold text-brand-blue block mt-2">E não existe em nenhum lugar um acervo cristão tão grande por esse preço.</span>"
          </h2>
        </motion.div>

        {/* Countdown Timer */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center items-center mb-12"
        >
          <TimeBox value={timeLeft.days} label="Dias" />
          <span className="text-3xl font-black text-slate-300 mb-8">:</span>
          <TimeBox value={timeLeft.hours} label="Horas" />
          <span className="text-3xl font-black text-slate-300 mb-8">:</span>
          <TimeBox value={timeLeft.minutes} label="Min" />
          <span className="text-3xl font-black text-slate-300 mb-8">:</span>
          <TimeBox value={timeLeft.seconds} label="Seg" />
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
           <Button 
             text="GARANTIR MEU KIT AGORA" 
             onClick={scrollToPricing}
             className="px-12 py-5 text-xl md:text-2xl shadow-[0_10px_40px_rgba(239,68,68,0.4)] border-red-200" 
           />
           <p className="mt-4 text-sm text-slate-400 flex items-center justify-center gap-1">
             <AlertCircle size={14} /> Oferta sujeita a encerramento sem aviso prévio.
           </p>
        </motion.div>

      </div>
    </section>
  );
};

export default ScarcitySection;
