
import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, MessageCircle, Zap, Infinity as InfinityIcon, Lock } from 'lucide-react';
import { IMAGES } from '../constants';

const GuaranteeSection: React.FC = () => {
  const features = [
    { 
      icon: ShieldCheck, 
      title: "Garantia de 30 Dias", 
      desc: "Se não amar, devolvemos seu dinheiro.",
      color: "text-brand-green", 
      bg: "bg-green-100",
      shadow: "shadow-green-200"
    },
    { 
      icon: MessageCircle, 
      title: "Suporte 24h no WhatsApp", 
      desc: "Dúvidas? Estamos prontos para ajudar.",
      color: "text-brand-blue", 
      bg: "bg-blue-100",
      shadow: "shadow-blue-200"
    },
    { 
      icon: Zap, 
      title: "Entrega Imediata", 
      desc: "Acesso liberado assim que o pagamento confirmar.",
      color: "text-brand-yellow", 
      bg: "bg-yellow-100",
      shadow: "shadow-yellow-200"
    },
    { 
      icon: InfinityIcon, 
      title: "Acesso Vitalício", 
      desc: "Compre uma vez, o material é seu para sempre.",
      color: "text-brand-purple", 
      bg: "bg-purple-100",
      shadow: "shadow-purple-200"
    },
  ];

  return (
    <section className="relative w-full py-20 overflow-hidden bg-white">
       {/* Background Texture */}
       <div 
        className="absolute inset-0 opacity-5 -z-10" 
        style={{ backgroundImage: `url(${IMAGES.bgTexture})` }}
      />

      {/* Decor Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-20 bg-gradient-to-b from-slate-50 to-transparent opacity-50" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-slate-600 font-bold text-sm uppercase tracking-wider mb-4">
            <Lock size={14} /> Compra 100% Segura
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-black text-slate-800">
            Sua tranquilidade é nossa prioridade
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, type: "spring", stiffness: 50 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)] hover:shadow-xl transition-all duration-300 text-center group relative overflow-hidden"
            >
              {/* Hover Glow */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 ${item.bg.replace('100', '500')}`} />

              <div className="relative z-10 flex flex-col items-center">
                {/* Icon Halo */}
                <div className={`relative mb-4`}>
                  <div className={`absolute inset-0 ${item.bg} rounded-full blur-lg opacity-60 group-hover:opacity-100 transition-opacity duration-300 animate-pulse`} />
                  <div className={`relative w-16 h-16 ${item.bg} rounded-2xl flex items-center justify-center ${item.color} shadow-inner`}>
                    <item.icon size={32} strokeWidth={2.5} />
                  </div>
                </div>

                <h3 className="text-lg font-display font-bold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500 font-medium leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default GuaranteeSection;
