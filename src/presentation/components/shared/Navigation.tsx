import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { APP_CONFIG } from '../../../shared/constants';

export const Navigation: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-8 flex justify-between items-center h-16">
        <Link 
          to="/" 
          className="text-2xl font-bold text-white hover:text-gray-100 transition-colors duration-200"
          onClick={closeMenu}
        >
          {APP_CONFIG.APP_NAME}
        </Link>
        
        <button 
          className={`md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1 transition-all duration-300 ${
            isMenuOpen ? 'rotate-90' : ''
          }`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${
            isMenuOpen ? 'rotate-45 translate-y-1.5' : ''
          }`}></span>
          <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${
            isMenuOpen ? 'opacity-0' : ''
          }`}></span>
          <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${
            isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
          }`}></span>
        </button>

        <ul className={`md:flex md:static md:bg-transparent md:backdrop-blur-none md:border-none md:flex-row md:gap-8 md:opacity-100 md:visible md:transform-none absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-b border-white/20 flex-col gap-0 py-4 transform opacity-0 invisible transition-all duration-300 ${
          isMenuOpen ? 'translate-y-0 opacity-100 visible' : ''
        }`}>
          <li>
            <Link 
              to="/" 
              className={`nav-link block px-8 py-4 md:px-4 md:py-2 md:text-white md:hover:bg-white/10 md:hover:text-gray-100 md:active:bg-white/20 md:active:text-white ${
                isActive('/') ? 'bg-primary-100 text-primary-600 md:bg-white/20 md:text-white' : 'text-gray-700 hover:bg-gray-100'
              }`}
              onClick={closeMenu}
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              to="/users" 
              className={`nav-link block px-8 py-4 md:px-4 md:py-2 md:text-white md:hover:bg-white/10 md:hover:text-gray-100 md:active:bg-white/20 md:active:text-white ${
                isActive('/users') ? 'bg-primary-100 text-primary-600 md:bg-white/20 md:text-white' : 'text-gray-700 hover:bg-gray-100'
              }`}
              onClick={closeMenu}
            >
              Users
            </Link>
          </li>
          <li>
            <Link 
              to="/about" 
              className={`nav-link block px-8 py-4 md:px-4 md:py-2 md:text-white md:hover:bg-white/10 md:hover:text-gray-100 md:active:bg-white/20 md:active:text-white ${
                isActive('/about') ? 'bg-primary-100 text-primary-600 md:bg-white/20 md:text-white' : 'text-gray-700 hover:bg-gray-100'
              }`}
              onClick={closeMenu}
            >
              About
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}; 