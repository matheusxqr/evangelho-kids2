
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { IMAGES } from '../constants';

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "O material é enviado pelos Correios?",
      answer: "Não! O Evangelho Kids é um produto 100% digital. Você recebe o acesso imediatamente por e-mail e pode imprimir quantas vezes quiser, sem pagar frete e sem esperar entregas."
    },
    {
      question: "Para qual idade as atividades são indicadas?",
      answer: "Nosso material foi desenvolvido com carinho para crianças de 3 a 10 anos. Temos desde desenhos para colorir simples até jogos e desafios que estimulam crianças maiores."
    },
    {
      question: "Como recebo meu acesso?",
      answer: "Assim que o pagamento for confirmado, você recebe um e-mail automático com seu login e senha para nossa área de membros exclusiva, onde pode baixar tudo."
    },
    {
      question: "E se eu não gostar do material?",
      answer: "Você tem Garantia Incondicional de 30 dias. Se achar que não valeu a pena, basta enviar um e-mail e devolvemos 100% do seu dinheiro, sem perguntas."
    },
    {
      question: "Posso imprimir quantas vezes quiser?",
      answer: "Sim! O acesso é vitalício e você pode baixar e imprimir os arquivos quantas vezes precisar, para todos os seus filhos ou alunos da escola dominical."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative w-full py-20 bg-white overflow-hidden">
       {/* Background Texture */}
       <div 
        className="absolute inset-0 opacity-5 -z-10" 
        style={{ backgroundImage: `url(${IMAGES.bgTexture})` }}
      />
      
      {/* Decor Blob */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-100 rounded-full blur-[100px] opacity-40 -z-10" />

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-block p-3 bg-brand-lightBlue/10 rounded-2xl text-brand-blue mb-4">
            <HelpCircle size={32} />
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-black text-slate-800">
            Perguntas Frequentes
          </h2>
          <p className="text-slate-500 mt-4 font-medium">Tire suas dúvidas rapidinho!</p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white border border-slate-100 rounded-[1.5rem] shadow-[0_4px_20px_-5px_rgba(0,0,0,0.05)] overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(idx)}
                className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
              >
                <span className="font-display font-bold text-lg text-slate-700">{faq.question}</span>
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openIndex === idx ? 'bg-brand-red text-white' : 'bg-slate-100 text-slate-400'}`}>
                  {openIndex === idx ? <Minus size={18} strokeWidth={3} /> : <Plus size={18} strokeWidth={3} />}
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 text-slate-600 font-medium leading-relaxed border-t border-slate-50 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FAQSection;
