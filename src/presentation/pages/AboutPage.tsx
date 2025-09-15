import React from 'react';
import { APP_CONFIG } from '../../shared/constants';

const AboutPage: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 text-center">
        About {APP_CONFIG.APP_NAME}
      </h1>
      
      <div className="space-y-8">
        <section className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20">
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4 border-b-2 border-primary-400 pb-2">
            What is Clean Architecture?
          </h2>
          <p className="text-gray-200 leading-relaxed mb-4">
            Clean Architecture is a software design philosophy that emphasizes separation of concerns 
            and dependency inversion. It was introduced by Robert C. Martin (Uncle Bob) and provides 
            a way to structure applications that are:
          </p>
          <ul className="text-gray-200 space-y-2 pl-6">
            <li className="flex items-start">
              <span className="text-primary-300 mr-2">•</span>
              <span><strong>Testable:</strong> Business logic can be tested independently</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-300 mr-2">•</span>
              <span><strong>Independent:</strong> Framework and database independence</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-300 mr-2">•</span>
              <span><strong>Maintainable:</strong> Clear separation makes code easier to maintain</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-300 mr-2">•</span>
              <span><strong>Scalable:</strong> Easy to add new features without affecting existing code</span>
            </li>
          </ul>
        </section>

        <section className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20">
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6 border-b-2 border-primary-400 pb-2">
            Project Structure
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/5 rounded-lg p-6 border-l-4 border-primary-500">
              <h3 className="text-lg font-semibold text-white mb-2">Domain Layer</h3>
              <p className="text-gray-200 text-sm leading-relaxed">
                Contains business logic, entities, and use cases. This layer is independent of external concerns.
              </p>
            </div>
            <div className="bg-white/5 rounded-lg p-6 border-l-4 border-primary-500">
              <h3 className="text-lg font-semibold text-white mb-2">Infrastructure Layer</h3>
              <p className="text-gray-200 text-sm leading-relaxed">
                Handles external concerns like APIs, databases, and third-party services.
              </p>
            </div>
            <div className="bg-white/5 rounded-lg p-6 border-l-4 border-primary-500">
              <h3 className="text-lg font-semibold text-white mb-2">Presentation Layer</h3>
              <p className="text-gray-200 text-sm leading-relaxed">
                Contains all UI-related code including components, pages, and hooks.
              </p>
            </div>
            <div className="bg-white/5 rounded-lg p-6 border-l-4 border-primary-500">
              <h3 className="text-lg font-semibold text-white mb-2">Shared Layer</h3>
              <p className="text-gray-200 text-sm leading-relaxed">
                Contains code that can be used across all layers like types, constants, and utilities.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20">
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6 border-b-2 border-primary-400 pb-2">
            Technologies Used
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/5 rounded-lg p-6 text-center border border-white/10 hover:transform hover:-translate-y-1 transition-all duration-200">
              <h4 className="text-lg font-semibold text-white mb-2">React 19</h4>
              <p className="text-gray-200 text-sm leading-relaxed">
                Modern React with hooks and functional components
              </p>
            </div>
            <div className="bg-white/5 rounded-lg p-6 text-center border border-white/10 hover:transform hover:-translate-y-1 transition-all duration-200">
              <h4 className="text-lg font-semibold text-white mb-2">TypeScript</h4>
              <p className="text-gray-200 text-sm leading-relaxed">
                Full type safety and better developer experience
              </p>
            </div>
            <div className="bg-white/5 rounded-lg p-6 text-center border border-white/10 hover:transform hover:-translate-y-1 transition-all duration-200">
              <h4 className="text-lg font-semibold text-white mb-2">Vite</h4>
              <p className="text-gray-200 text-sm leading-relaxed">
                Fast development server and build tool
              </p>
            </div>
            <div className="bg-white/5 rounded-lg p-6 text-center border border-white/10 hover:transform hover:-translate-y-1 transition-all duration-200">
              <h4 className="text-lg font-semibold text-white mb-2">Tailwind CSS</h4>
              <p className="text-gray-200 text-sm leading-relaxed">
                Utility-first CSS framework for rapid UI development
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}; 

export default AboutPage;