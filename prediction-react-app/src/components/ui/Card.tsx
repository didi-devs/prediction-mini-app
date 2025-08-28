import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  const baseClasses = 'bg-white rounded-lg border border-gray-200 shadow-sm';
  const classes = `${baseClasses} ${className}`;

  return (
    <div className={classes}>
      {children}
    </div>
  );
};
