import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center text-center px-4">
      <div className="max-w-md">
        <div className="text-8xl md:text-9xl font-black text-primary-400 mb-4 drop-shadow-lg">
          404
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Page Not Found
        </h1>
        <p className="text-lg text-gray-200 mb-8 leading-relaxed">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to="/" 
            className="btn btn-primary"
          >
            Go Home
          </Link>
          <Link 
            to="/users" 
            className="btn btn-secondary"
          >
            View Users
          </Link>
        </div>
      </div>
    </div>
  );
}; 

export default NotFoundPage;