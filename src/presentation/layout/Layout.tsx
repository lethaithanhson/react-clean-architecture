import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navigation } from '../components/shared/Navigation';
import { APP_CONFIG } from '../../shared/constants';

interface LayoutProps {
  showNavigation?: boolean;
  showFooter?: boolean;
  className?: string;
}

export const Layout: React.FC<LayoutProps> = ({
  showNavigation = true,
  showFooter = true,
  className = '',
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-500 to-primary-700 flex flex-col">
      {showNavigation && <Navigation />}
      
      <main className={`flex-1 py-8 ${className}`}>
        <Outlet />
      </main>
      
      {showFooter && (
        <footer className="bg-white/10 backdrop-blur-md border-t border-white/20 py-4 mt-auto">
          <div className="max-w-6xl mx-auto px-8 text-center">
            <p className="text-white text-sm opacity-80">
              &copy; 2024 {APP_CONFIG.APP_NAME}. Built with Clean Architecture.
            </p>
          </div>
        </footer>
      )}
    </div>
  );
}; 