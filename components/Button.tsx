import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  text: string;
  onClick?: () => void;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ text, onClick, className = "" }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        relative overflow-hidden group
        bg-gradient-to-b from-brand-yellow to-brand-gold
        text-white font-black font-display text-xl md:text-2xl
        py-4 px-8 rounded-full
        shadow-[0_6px_0_#b45309,0_15px_20px_rgba(0,0,0,0.2)]
        active:shadow-[0_0px_0_#b45309,0_0px_0_rgba(0,0,0,0)]
        active:translate-y-[6px]
        transition-all duration-100
        border-2 border-yellow-200
        ${className}
      `}
    >
      <span className="relative z-10 drop-shadow-md uppercase tracking-wide">
        {text}
      </span>
      
      {/* Shine Effect */}
      <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-40 group-hover:animate-shine" />
    </motion.button>
  );
};

export default Button;