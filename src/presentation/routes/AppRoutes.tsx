import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { DefaultLayout, MinimalLayout } from '../layout/layouts';
import { PageLoader } from '../components/shared';

// Lazy load pages for better performance
const HomePage = lazy(()=> import('../pages/HomePage'))
const UsersPage = lazy(()=> import('../pages/UsersPage'))
const AboutPage = lazy(()=> import('../pages/AboutPage'))
const NotFoundPage = lazy(()=> import('../pages/NotFoundPage'))



export const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Default Layout Routes */}
        <Route path="/" element={<DefaultLayout />}>
          <Route index element={<HomePage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="about" element={<AboutPage />} />
        </Route>

        {/* Minimal Layout Routes */}
        <Route path="/" element={<MinimalLayout />}>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}; 