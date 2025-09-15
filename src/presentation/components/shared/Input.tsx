import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  className = '',
  id,
  ...props
}) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  
  const baseClasses = 'w-full px-4 py-3 border rounded-lg bg-white/10 text-white placeholder-gray-300 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-400/25';
  const errorClasses = error ? 'border-red-500 focus:border-red-500' : 'border-white/20 focus:border-primary-400';
  const iconClasses = leftIcon ? 'pl-12' : rightIcon ? 'pr-12' : '';
  
  const classes = [baseClasses, errorClasses, iconClasses, className].join(' ');
  
  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={inputId} className="block text-white font-medium">
          {label}
        </label>
      )}
      
      <div className="relative">
        {leftIcon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <div className="text-gray-300">
              {leftIcon}
            </div>
          </div>
        )}
        
        <input
          id={inputId}
          className={classes}
          {...props}
        />
        
        {rightIcon && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <div className="text-gray-300">
              {rightIcon}
            </div>
          </div>
        )}
      </div>
      
      {error && (
        <p className="text-red-400 text-sm">{error}</p>
      )}
      
      {helperText && !error && (
        <p className="text-gray-300 text-sm">{helperText}</p>
      )}
    </div>
  );
}; 