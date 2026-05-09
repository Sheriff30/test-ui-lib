import { Navigate, Outlet, useLocation } from 'react-router-dom';

import { useAuth } from '@contexts';

import type { Role } from '@constants';

type AuthGuardProps = {
  roles?: Role[];
};

export function AuthGuard({ roles }: AuthGuardProps) {
  const { isAuthenticated, hasRole } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (roles && !hasRole(roles)) {
    return <Navigate to="/forbidden" replace />;
  }

  return <Outlet />;
}
