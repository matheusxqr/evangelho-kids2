import React from 'react';
import { Tag } from 'lucide-react';

const BlackFridayBanner: React.FC = () => {
  const text = "MEGA PROMOÇÃO DE BLACK FRIDAY • 80% DE DESCONTO • OFERTA POR TEMPO LIMITADO • ";
  
  // Duplicate text to create seamless loop
  const content = text.repeat(10);

  return (
    <div className="w-full overflow-hidden bg-gradient-to-r from-red-600 via-red-500 to-red-600 text-white py-2 border-b-4 border-yellow-400 shadow-lg z-50 relative">
      <div className="marquee-container flex items-center">
        <div className="marquee-content font-bold text-sm uppercase tracking-widest flex items-center gap-4">
           {/* Render content twice creates the illusion, but CSS handles the loop on a long string */}
           <span className="flex items-center gap-2"><Tag size={14} className="text-yellow-300" /> {content}</span>
        </div>
      </div>
    </div>
  );
};

export default BlackFridayBanner;