
import React from 'react';
import { IMAGES } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-white pt-16 pb-8 border-t border-slate-100 shadow-[0_-10px_40px_rgba(0,0,0,0.02)]">
       {/* Background Texture */}
       <div 
        className="absolute inset-0 opacity-5 -z-10" 
        style={{ backgroundImage: `url(${IMAGES.bgTexture})` }}
      />

      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
        
        {/* Logo */}
        <div className="mb-6 opacity-90 grayscale hover:grayscale-0 transition-all duration-500">
           <img src={IMAGES.LOGO} alt="Evangelho Kids" className="h-10 md:h-12" />
        </div>

        <p className="text-slate-400 font-medium text-sm md:text-base mb-2">
          2025 - Evangelho Kids — Todos os direitos reservados
        </p>
        
        <p className="text-slate-300 text-xs max-w-md mx-auto mb-6">
          Este site não faz parte do site do Facebook ou Facebook Inc. Além disso, este site NÃO é endossado pelo Facebook de nenhuma maneira. FACEBOOK é uma marca comercial da FACEBOOK, Inc.
        </p>

        <div className="flex gap-6 text-sm font-bold text-slate-400">
          <a href="#" className="hover:text-brand-blue transition-colors">Termos de uso</a>
          <a href="#" className="hover:text-brand-blue transition-colors">Política de privacidade</a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
