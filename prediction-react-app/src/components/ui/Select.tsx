import React from 'react';

interface SelectProps {
  children: React.ReactNode;
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
}

export const Select: React.FC<SelectProps> = ({ 
  children, 
  value, 
  onValueChange, 
  className = '' 
}) => {
  const baseClasses = 'w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500';
  const classes = `${baseClasses} ${className}`;

  return (
    <select 
      value={value} 
      onChange={(e) => onValueChange(e.target.value)}
      className={classes}
    >
      {children}
    </select>
  );
};
