import React from 'react';
import { Layout } from './Layout';

// Default layout with navigation and footer
export const DefaultLayout: React.FC = () => (
  <Layout 
    showNavigation={true}
    showFooter={true}
    className="max-w-6xl mx-auto px-8"
  />
);

// Minimal layout without navigation and footer
export const MinimalLayout: React.FC = () => (
  <Layout 
    showNavigation={false}
    showFooter={false}
    className="flex items-center justify-center"
  />
);

// Layout with navigation but no footer
export const NavigationLayout: React.FC = () => (
  <Layout 
    showNavigation={true}
    showFooter={false}
    className="max-w-6xl mx-auto px-8"
  />
);

// Layout with footer but no navigation
export const FooterLayout: React.FC = () => (
  <Layout 
    showNavigation={false}
    showFooter={true}
    className="max-w-6xl mx-auto px-8"
  />
);

// Full-width layout
export const FullWidthLayout: React.FC = () => (
  <Layout 
    showNavigation={true}
    showFooter={true}
    className="w-full px-4"
  />
);

// Centered layout for forms and modals
export const CenteredLayout: React.FC = () => (
  <Layout 
    showNavigation={true}
    showFooter={true}
    className="flex items-center justify-center min-h-[calc(100vh-200px)]"
  />
); 