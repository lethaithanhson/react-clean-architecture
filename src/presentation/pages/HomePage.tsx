import React from 'react';
import { APP_CONFIG } from '../../shared/constants';

export const HomePage: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <div className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
          Welcome to {APP_CONFIG.APP_NAME}
        </h1>
        <p className="text-xl text-gray-200 max-w-2xl mx-auto">
          A React application built with Clean Architecture principles
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:transform hover:-translate-y-2 transition-all duration-300">
          <h3 className="text-xl font-semibold text-white mb-3">🏗️ Clean Architecture</h3>
          <p className="text-gray-200 text-sm leading-relaxed">
            Clear separation of concerns with domain, infrastructure, and presentation layers
          </p>
        </div>
        
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:transform hover:-translate-y-2 transition-all duration-300">
          <h3 className="text-xl font-semibold text-white mb-3">⚡ TypeScript</h3>
          <p className="text-gray-200 text-sm leading-relaxed">
            Full type safety throughout the application
          </p>
        </div>
        
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:transform hover:-translate-y-2 transition-all duration-300">
          <h3 className="text-xl font-semibold text-white mb-3">🚀 Vite</h3>
          <p className="text-gray-200 text-sm leading-relaxed">
            Fast development server and build tool
          </p>
        </div>
        
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:transform hover:-translate-y-2 transition-all duration-300">
          <h3 className="text-xl font-semibold text-white mb-3">🎨 Modern UI</h3>
          <p className="text-gray-200 text-sm leading-relaxed">
            Beautiful and responsive design with Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  );
}; 

export default HomePage;