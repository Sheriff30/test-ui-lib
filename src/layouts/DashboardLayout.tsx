import { Outlet, NavLink } from 'react-router-dom';

import { Button } from '@components/ui';
import { useAuth } from '@contexts';
import { cn } from '@utils';

export function DashboardLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="bg-background flex min-h-svh">
      <aside className="border-border bg-card w-60 shrink-0 border-r p-4">
        <div className="mb-6">
          <h2 className="text-lg font-semibold">Dashboard</h2>
          {user && (
            <p className="text-muted-foreground mt-1 text-sm">
              {user.name}
            </p>
          )}
        </div>
        <nav className="flex flex-col gap-1">
          <NavLink
            to="/dashboard"
            end
            className={({ isActive }) =>
              cn(
                'rounded-md px-3 py-2 text-sm transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:bg-muted',
              )
            }
          >
            Overview
          </NavLink>
        </nav>
        <Button
          variant="outline"
          className="mt-6 w-full"
          onClick={logout}
        >
          Sign out
        </Button>
      </aside>
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}
