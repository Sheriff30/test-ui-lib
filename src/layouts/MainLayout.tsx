import { Outlet } from 'react-router-dom';

export function MainLayout() {
  return (
    <div className="bg-background flex min-h-svh flex-col">
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
