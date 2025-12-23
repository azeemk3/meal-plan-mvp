"use client";

import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverEffect?: boolean;
}

const Card = ({ children, className = '', onClick, hoverEffect = false }: CardProps) => {
  return (
    <div 
      onClick={onClick}
      className={`
        bg-white/80 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl shadow-slate-200/50
        ${hoverEffect ? 'cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-emerald-500/20' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default Card;
