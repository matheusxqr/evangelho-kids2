
import React from 'react';
import { motion } from 'framer-motion';
import { HandCoins, RefreshCw, DoorOpen, ShieldCheck, Lock } from 'lucide-react';

const TrustBadges: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col items-center justify-center mt-6 max-w-5xl mx-auto px-2"
    >
      {/* Desktop/Tablet: Single or double line. Mobile: Multi-line natural wrap */}
      <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-2 text-slate-900">
        
        {/* Item 1 */}
        <div className="flex items-center gap-1.5">
          <HandCoins size={18} className="text-black fill-transparent" strokeWidth={2.5} />
          <span className="italic text-sm md:text-base font-medium tracking-tight">Pagamento único</span>
        </div>
        
        <span className="text-slate-400 text-xs">•</span>

        {/* Item 2 */}
        <div className="flex items-center gap-1.5">
          <RefreshCw size={18} className="text-black" strokeWidth={2.5} />
          <span className="italic text-sm md:text-base font-medium tracking-tight">Atualizações mensais incluídas</span>
        </div>

        <span className="hidden sm:inline text-slate-400 text-xs">•</span>
        {/* Force break on very small screens if needed, but flex-wrap handles it */}

        {/* Item 3 */}
        <div className="flex items-center gap-1.5">
          <DoorOpen size={18} className="text-black" strokeWidth={2.5} />
          <span className="italic text-sm md:text-base font-medium tracking-tight">Acesso imediato</span>
        </div>

        <span className="text-slate-400 text-xs">•</span>

        {/* Item 4 */}
        <div className="flex items-center gap-1.5">
          <ShieldCheck size={18} className="text-black" strokeWidth={2.5} />
          <span className="italic text-sm md:text-base font-medium tracking-tight">Garantia de 30 dias</span>
        </div>

        <span className="text-slate-400 text-xs">•</span>

        {/* Item 5 */}
        <div className="flex items-center gap-1.5">
          <Lock size={18} className="text-black" strokeWidth={2.5} />
          <span className="italic text-sm md:text-base font-medium tracking-tight">Compra 100% Segura</span>
        </div>

      </div>
    </motion.div>
  );
};

export default TrustBadges;
