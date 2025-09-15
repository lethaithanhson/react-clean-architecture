import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  padding = 'md',
  hover = false,
}) => {
  const baseClasses = 'bg-white/10 backdrop-blur-md rounded-xl border border-white/20';
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };
  const hoverClasses = hover ? 'hover:transform hover:-translate-y-2 transition-all duration-300' : '';
  
  const classes = [baseClasses, paddingClasses[padding], hoverClasses, className].join(' ');
  
  return (
    <div className={classes}>
      {children}
    </div>
  );
}; 