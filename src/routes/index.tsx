import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

import { Loader } from '@components/shared';
import { AuthGuard } from '@layouts/AuthGuard';
import { DashboardLayout } from '@layouts/DashboardLayout';
import { MainLayout } from '@layouts/MainLayout';

const HomePage = lazy(() => import('@pages/HomePage'));
const LoginPage = lazy(() => import('@pages/LoginPage'));
const DashboardPage = lazy(() => import('@pages/DashboardPage'));
const NotFoundPage = lazy(() => import('@pages/NotFoundPage'));
const ForbiddenPage = lazy(() => import('@pages/ForbiddenPage'));

export function AppRouter() {
  return (
    <Suspense fallback={<Loader fullscreen size="lg" />}>
      <Routes>
        <Route index element={<HomePage />} />

        <Route element={<MainLayout />}>
          <Route path="login" element={<LoginPage />} />
          <Route path="forbidden" element={<ForbiddenPage />} />
        </Route>

        <Route element={<AuthGuard />}>
          <Route path="dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardPage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}

