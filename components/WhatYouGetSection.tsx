
import React from 'react';
import { motion } from 'framer-motion';
import { IMAGES } from '../constants';
import { CheckCircle2, BookOpen, Gamepad2, Heart, Calendar, Sparkles, Scroll } from 'lucide-react';

const WhatYouGetSection: React.FC = () => {
  // Book mockup images for the marquee
  const marqueeImages = [
    "https://i.imgur.com/mZMq8dz.png",
    "https://i.imgur.com/NW8lqh4.png",
    "https://i.imgur.com/JD2XLyH.png",
    "https://i.imgur.com/wxs0UEh.png",
    "https://i.imgur.com/21D3dyD.png",
    "https://i.imgur.com/L5z9CdX.png",
    "https://i.imgur.com/kqdN8ut.png",
    "https://i.imgur.com/52rpgxt.png",
    "https://i.imgur.com/TRRDthw.png",
    "https://i.imgur.com/2s4ELGW.png",
    "https://i.imgur.com/OqC89QJ.png",
    "https://i.imgur.com/l9THx6C.png",
    "https://i.imgur.com/qVsPCmH.png"
  ];

  return (
    <section className="relative w-full py-20 md:py-32 overflow-hidden bg-gradient-to-b from-[#fffdf5] to-white">
      {/* Background Texture */}
      <div 
        className="absolute inset-0 opacity-5 -z-10" 
        style={{ backgroundImage: `url(${IMAGES.bgTexture})` }}
      />

      {/* Decor Blobs */}
      <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-brand-lightBlue rounded-full blur-[150px] opacity-10 -z-10" />
      <div className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-brand-purple rounded-full blur-[150px] opacity-10 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-brand-blue/10 text-brand-blue font-bold text-sm uppercase tracking-widest mb-4">
            Conteúdo do Kit
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-black text-brand-blue drop-shadow-sm">
            O Que Você Vai Receber
          </h2>
          <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto font-medium">
            Um material completo, colorido e cheio de vida para ensinar a palavra de Deus.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* CARD 1: 42 Coloring Books (Marquee) */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="col-span-1 md:col-span-2 lg:col-span-3 bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden relative group"
          >
            <div className="p-8 md:p-10 relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-brand-yellow/20 rounded-2xl text-brand-gold">
                  <BookOpen size={32} strokeWidth={2.5} />
                </div>
                <h3 className="text-2xl md:text-3xl font-display font-bold text-slate-800">42 Livros de Colorir Cristãos</h3>
              </div>
              <p className="text-slate-600 text-lg mb-8 max-w-3xl">
                Histórias bíblicas ilustradas prontas para colorir. Do Gênesis ao Apocalipse, garantindo meses de diversão educativa.
              </p>
            </div>
            
            {/* Marquee Container */}
            <div className="relative w-full h-48 md:h-64 bg-slate-50 mb-0 md:mb-6 overflow-hidden flex items-center mask-linear-fade">
               <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.05)] pointer-events-none z-20" />
               
               {/* Animated Track */}
               <motion.div 
                 className="flex gap-4 md:gap-6 px-4 absolute"
                 animate={{ x: ["0%", "-50%"] }}
                 transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
               >
                  {/* Double the array for seamless loop */}
                  {[...marqueeImages, ...marqueeImages].map((src, idx) => (
                    <div key={idx} className="w-40 md:w-56 flex-shrink-0 transform transition-transform hover:scale-105">
                      <img src={src} alt={`Livro ${idx}`} className="w-full h-full object-contain drop-shadow-md" />
                    </div>
                  ))}
               </motion.div>
            </div>
          </motion.div>

          {/* CARD 2: Games (Floating Mockup) */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 flex flex-col h-full relative overflow-hidden group hover:shadow-2xl transition-all duration-300"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-3 bg-brand-red/10 rounded-2xl text-brand-red">
                  <Gamepad2 size={28} strokeWidth={2.5} />
                </div>
                <h3 className="text-xl md:text-2xl font-display font-bold text-slate-800 leading-tight">5 Jogos Bíblicos Divertidos</h3>
              </div>
              <p className="text-slate-600 mb-6">Jogos estilo UNO, jogo da memória, entre outros!</p>
            </div>
            
            <div className="flex-grow flex items-center justify-center min-h-[200px]">
               <motion.img 
                 src="https://i.imgur.com/U6qDCrC.png" 
                 alt="Jogos Mockup"
                 className="w-full object-contain drop-shadow-xl rotate-3"
                 animate={{ y: [-10, 10, -10], rotate: [3, 5, 3] }}
                 transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
               />
            </div>
          </motion.div>

          {/* CARD 3: Prayer Guide (Fade Rotate) */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 flex flex-col h-full overflow-hidden group hover:shadow-2xl transition-all duration-300"
          >
             <div className="relative z-10">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-3 bg-brand-purple/10 rounded-2xl text-brand-purple">
                  <Heart size={28} strokeWidth={2.5} />
                </div>
                <h3 className="text-xl md:text-2xl font-display font-bold text-slate-800 leading-tight">Meu Primeiro Guia de Orações</h3>
              </div>
              <p className="text-slate-600 mb-6">Orações simples, profundas e perfeitas para crianças.</p>
            </div>

             <div className="flex-grow flex items-center justify-center min-h-[200px]">
               <motion.img 
                 src="https://i.imgur.com/goxgQeC.png" 
                 alt="Guia de Oração"
                 className="w-[90%] object-contain drop-shadow-xl"
                 initial={{ opacity: 0, rotate: -10, scale: 0.8 }}
                 whileInView={{ opacity: 1, rotate: -3, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8 }}
               />
            </div>
          </motion.div>

          {/* CARD 4: 7 Day Challenge (Vertical Move) */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 flex flex-col h-full overflow-hidden group hover:shadow-2xl transition-all duration-300"
          >
             <div className="relative z-10">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-3 bg-brand-green/10 rounded-2xl text-brand-green">
                  <Calendar size={28} strokeWidth={2.5} />
                </div>
                <h3 className="text-xl md:text-2xl font-display font-bold text-slate-800 leading-tight">Desafio Bíblico de 7 Dias</h3>
              </div>
              <p className="text-slate-600 mb-6">Atividades rápidas para ensinar disciplina espiritual.</p>
            </div>

             <div className="flex-grow flex items-center justify-center min-h-[200px]">
               <motion.img 
                 src="https://i.imgur.com/f90hN9E.png" 
                 alt="Desafio 7 Dias"
                 className="w-[90%] object-contain drop-shadow-xl"
                 whileInView={{ y: [20, 0] }}
                 viewport={{ once: true }}
                 transition={{ type: "spring", stiffness: 50 }}
               />
            </div>
          </motion.div>

          {/* CARD 5: Educational Activities (Subtle) */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 flex flex-col h-full overflow-hidden group hover:shadow-2xl transition-all duration-300"
          >
             <div className="relative z-10">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-3 bg-brand-lightBlue/10 rounded-2xl text-brand-lightBlue">
                  <Sparkles size={28} strokeWidth={2.5} />
                </div>
                <h3 className="text-xl md:text-2xl font-display font-bold text-slate-800 leading-tight">Atividades Educativas Cristãs</h3>
              </div>
              <p className="text-slate-600 mb-6">Ensina os valores cristãos às crianças de forma divertida.</p>
            </div>

             <div className="flex-grow flex items-center justify-center min-h-[200px]">
               <motion.img 
                 src="https://i.imgur.com/QG1UvDn.png" 
                 alt="Atividades Educativas"
                 className="w-[90%] object-contain rotate-1 drop-shadow-xl"
                 whileHover={{ scale: 1.05, rotate: 0 }}
               />
            </div>
          </motion.div>

          {/* CARD 6: Stickers (Sticker Animation) */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 flex flex-col h-full overflow-hidden group hover:shadow-2xl transition-all duration-300"
          >
             <div className="relative z-10">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-3 bg-brand-yellow/10 rounded-2xl text-brand-gold">
                  <Scroll size={28} strokeWidth={2.5} />
                </div>
                <h3 className="text-xl md:text-2xl font-display font-bold text-slate-800 leading-tight">+100 Adesivos Cristãos</h3>
              </div>
              <p className="text-slate-600 mb-6">Perfeitos para cadernos, Bíblia, decorações e marcações.</p>
            </div>

             <div className="flex-grow flex items-center justify-center min-h-[200px] relative">
               <motion.img 
                 src="https://i.imgur.com/05KPRY9.png" 
                 alt="Adesivos"
                 className="w-full object-contain z-10 drop-shadow-xl"
                 initial={{ scale: 1.5, opacity: 0, rotate: 15 }}
                 whileInView={{ scale: 1, opacity: 1, rotate: -5 }}
                 viewport={{ once: true, amount: 0.5 }}
                 transition={{ type: "spring", bounce: 0.5 }}
               />
               {/* Background loose stickers for effect */}
               <div className="absolute top-4 right-4 w-12 h-12 bg-brand-red rounded-full opacity-20 blur-sm"></div>
               <div className="absolute bottom-4 left-4 w-16 h-10 bg-brand-green rounded-md opacity-20 blur-sm rotate-12"></div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WhatYouGetSection;
