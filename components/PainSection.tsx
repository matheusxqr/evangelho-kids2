
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Smartphone, BatteryWarning, FileX, HeartHandshake, Zap, Printer, CalendarCheck } from 'lucide-react';
import { IMAGES } from '../constants';

const PainSection: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 50, damping: 20 }
    }
  };

  return (
    <section className="relative w-full py-20 md:py-32 overflow-hidden bg-[#fffdf5]">
      {/* Background Texture & Decor */}
      <div 
        className="absolute inset-0 opacity-5 -z-10" 
        style={{ backgroundImage: `url(${IMAGES.bgTexture})` }}
      />
      
      {/* Soft Glows */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-brand-yellow rounded-full blur-[150px] opacity-20 -z-10" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-lightBlue rounded-full blur-[150px] opacity-15 -z-10" />

      <div className="max-w-4xl mx-auto px-6 md:px-8 relative z-10">
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-12 md:gap-16 text-center md:text-left"
        >
          
          {/* Block 1: Screens */}
          <motion.div variants={itemVariants} className="flex flex-col md:flex-row items-center gap-6 md:gap-8 group">
            <div className="bg-red-100 p-4 rounded-3xl rotate-[-3deg] group-hover:rotate-0 transition-transform duration-300 shadow-lg">
              <Smartphone size={40} className="text-brand-red" strokeWidth={2.5} />
            </div>
            <p className="text-xl md:text-3xl text-slate-700 font-medium leading-relaxed">
              Você já percebeu como as crianças de hoje <span className="text-brand-red font-bold font-display">só querem saber de telas?</span>
            </p>
          </motion.div>

          {/* Block 2: Difficulty */}
          <motion.div variants={itemVariants} className="flex flex-col md:flex-row-reverse items-center gap-6 md:gap-8 group">
             <div className="bg-brand-yellow/20 p-4 rounded-3xl rotate-[3deg] group-hover:rotate-0 transition-transform duration-300 shadow-lg">
              <BatteryWarning size={40} className="text-brand-gold" strokeWidth={2.5} />
            </div>
            <p className="text-xl md:text-3xl text-slate-700 font-medium leading-relaxed md:text-right">
              Você já tentou preparar alguma atividade cristã… mas a <span className="text-brand-gold font-bold font-display">correria, o cansaço e a falta de materiais</span> dificultam tudo?
            </p>
          </motion.div>

          {/* Block 3: Bad Quality */}
          <motion.div variants={itemVariants} className="flex flex-col md:flex-row items-center gap-6 md:gap-8 group">
            <div className="bg-gray-100 p-4 rounded-3xl rotate-[-2deg] group-hover:rotate-0 transition-transform duration-300 shadow-lg">
              <FileX size={40} className="text-gray-600" strokeWidth={2.5} />
            </div>
            <p className="text-xl md:text-3xl text-slate-700 font-medium leading-relaxed">
              E, quando finalmente encontra algo na internet, é <span className="underline decoration-wavy decoration-brand-red/50">raso, mal feito</span>, ou totalmente fora dos valores que você acredita.
            </p>
          </motion.div>

          {/* The Truth */}
          <motion.div variants={itemVariants} className="bg-white/80 backdrop-blur-sm p-8 rounded-[2rem] shadow-sm border border-indigo-50 text-center my-4">
            <p className="text-2xl md:text-4xl font-display font-bold text-brand-blue">
              A verdade é simples: <br className="hidden md:block" />
              <span className="text-slate-600 font-sans font-normal text-lg md:text-2xl mt-2 block">Está cada vez mais difícil ensinar a fé para famílias cristãs.</span>
            </p>
          </motion.div>

          {/* The Solution */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
             <div className="inline-block bg-green-100 text-brand-green px-4 py-1 rounded-full font-bold text-sm uppercase tracking-widest mb-2">
                Boas Notícias
             </div>
             <h2 className="text-3xl md:text-5xl font-display font-black text-slate-800 leading-tight">
                Mas agora existe uma <span className="text-brand-green relative inline-block">
                  solução completa
                  <svg className="absolute w-full h-3 -bottom-1 left-0 text-brand-green opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                  </svg>
                </span> e simples!
             </h2>
             <p className="text-xl text-slate-600 max-w-2xl mx-auto">
               Apresentamos o <strong className="text-brand-blue">Evangelho Kids</strong>, uma solução completa e organizada… por um preço incrível!
             </p>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
};

export default PainSection;
