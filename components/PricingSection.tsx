
import React from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Play, Zap, Crown } from 'lucide-react';
import { IMAGES } from '../constants';
import Button from './Button';

const PricingSection: React.FC = () => {
  const basicItems = [
    "42 Livros de Colorir Cristãos",
    "5 Jogos Bíblicos Divertidos",
    "Meu Primeiro Guia de Orações",
    "Desafio Bíblico de 7 Dias",
    "Atividades Educativas Cristãs",
    "+100 Adesivos Cristãos Para Impressão"
  ];

  const premiumItems = [
    { text: "10 Histórias Bíblicas Em Quadrinhos — narrativas ilustradas estilo revista para prender a atenção real da criança", icon: Star },
    { text: "1 Ano de Atualizações Semanais — novos materiais adicionados automaticamente", icon: Zap },
    { text: "Acesso à Plataforma Online Exclusiva — joguinhos cristãos, mini-app de colorir, desafios bíblicos, cartões de oração e atividades para fazer em família", icon: Crown },
  ];

  return (
    <section id="pricing" className="relative w-full py-20 md:py-32 overflow-hidden bg-gradient-to-b from-white to-[#fffbeb]">
      {/* Background Texture */}
      <div 
        className="absolute inset-0 opacity-5 -z-10" 
        style={{ backgroundImage: `url(${IMAGES.bgTexture})` }}
      />

      {/* Ambient Light */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-brand-yellow rounded-full blur-[180px] opacity-10 -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-black text-brand-blue drop-shadow-sm mb-4">
            Escolha o Melhor para Sua Família
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Comece hoje mesmo a transformar o aprendizado cristão dos seus filhos.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
          
          {/* BASIC PLAN */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-[2rem] p-8 shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-slate-100 relative flex flex-col"
          >
             <div className="mb-6">
               <h3 className="text-2xl font-display font-bold text-slate-700">Kit Básico</h3>
               <div className="flex items-baseline gap-1 mt-2">
                 <span className="text-sm text-slate-400 font-medium">Por apenas</span>
                 <span className="text-4xl font-black text-brand-blue">R$19,90</span>
               </div>
             </div>

             <ul className="space-y-4 mb-8 flex-grow">
               {basicItems.map((item, idx) => (
                 <li key={idx} className="flex items-start gap-3 text-slate-600 text-sm md:text-base">
                   <div className="mt-0.5 bg-green-100 p-1 rounded-full text-brand-green flex-shrink-0">
                     <Check size={14} strokeWidth={3} />
                   </div>
                   <span>{item}</span>
                 </li>
               ))}
             </ul>

             <Button 
               text="Quero meu kit por R$19,90" 
               className="w-full py-5 text-xl md:text-2xl shadow-[0_8px_0_#b45309,0_20px_40px_rgba(245,158,11,0.4)] active:shadow-none border-yellow-200/50 relative overflow-hidden"
             />
          </motion.div>


          {/* PREMIUM PLAN */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", duration: 0.8, bounce: 0.3 }}
            className="relative bg-white rounded-[2.5rem] p-1 p-8 md:p-10 shadow-[0_20px_60px_rgba(251,191,36,0.4)] border-2 border-brand-gold/30 flex flex-col md:-mt-8 z-20"
          >
            {/* Radiant Aura & Glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-brand-yellow/10 to-transparent rounded-[2.5rem] pointer-events-none" />
            <div className="absolute -inset-[2px] bg-gradient-to-b from-brand-gold via-yellow-300 to-brand-yellow rounded-[2.6rem] -z-10 blur-sm opacity-60 animate-pulse" />
            
            {/* Badge */}
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-brand-red to-red-500 text-white px-6 py-2 rounded-full font-bold text-sm uppercase tracking-widest shadow-lg flex items-center gap-2">
              <Crown size={16} fill="currentColor" />
              Mais Completo
            </div>

            <div className="mb-6 relative z-10">
               <h3 className="text-3xl font-display font-black text-brand-gold drop-shadow-sm">Kit Premium Completo</h3>
               <div className="flex items-baseline gap-1 mt-2">
                 <span className="text-sm text-slate-500 font-medium">De <span className="line-through">R$97,00</span> por</span>
                 <span className="text-5xl font-black text-brand-gold">R$37,90</span>
               </div>
               <p className="text-sm text-brand-gold/80 font-bold mt-1">OFERTA ESPECIAL</p>
             </div>

             {/* "Includes Basic" Summary */}
             <div className="bg-slate-50 rounded-xl p-4 mb-6 border border-slate-100">
               <p className="text-slate-500 font-bold flex items-center gap-2 text-sm uppercase tracking-wide">
                 <Check size={16} className="text-brand-green" /> Inclui tudo do plano básico +
               </p>
             </div>

             {/* Exclusive Items */}
             <ul className="space-y-5 mb-8 relative z-10">
               {premiumItems.map((item, idx) => (
                 <li key={idx} className="flex items-start gap-3 text-slate-700">
                   <div className="mt-1 bg-yellow-100 p-1.5 rounded-full text-brand-gold shadow-sm flex-shrink-0">
                     <item.icon size={16} fill="currentColor" strokeWidth={2} />
                   </div>
                   <span className="text-sm md:text-base font-medium leading-snug">{item.text}</span>
                 </li>
               ))}
             </ul>

             {/* Video Placeholder */}
             <div className="w-full aspect-video bg-slate-900 rounded-2xl mb-8 relative overflow-hidden group shadow-inner border border-slate-200">
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300 cursor-pointer">
                      <Play size={32} className="text-white fill-white ml-1" />
                   </div>
                </div>
                <div className="absolute bottom-4 left-0 right-0 text-center text-white/80 text-xs font-bold uppercase tracking-widest">
                  Demonstração da Plataforma
                </div>
             </div>

             {/* Premium CTA */}
             <Button 
               text="Quero Tudo Isso por Apenas R$37,90" 
               className="w-full py-5 text-xl md:text-2xl shadow-[0_8px_0_#b45309,0_20px_40px_rgba(245,158,11,0.4)] active:shadow-none border-yellow-200/50 relative overflow-hidden"
             />
             
             <p className="text-center text-xs text-slate-400 mt-4 font-medium">
               <span className="text-brand-gold">★</span> Acesso vitalício e imediato
             </p>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default PricingSection;
