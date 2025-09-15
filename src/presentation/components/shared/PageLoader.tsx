import React from 'react';
import { LoadingSpinner } from './LoadingSpinner';

interface PageLoaderProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const PageLoader: React.FC<PageLoaderProps> = ({
  message = 'Loading page...',
  size = 'lg',
  className = '',
}) => {
  return (
    <div className={`flex items-center justify-center min-h-[400px] ${className}`}>
      <div className="flex flex-col items-center space-y-4">
        <LoadingSpinner size={size} />
        <span className="text-white text-lg font-medium">{message}</span>
      </div>
    </div>
  );
}; 