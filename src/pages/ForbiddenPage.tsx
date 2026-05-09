import { Link } from 'react-router-dom';

import { Button } from '@components/ui';

export default function ForbiddenPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-3xl font-semibold">403</h1>
      <p className="text-muted-foreground">You don't have access to this page.</p>
      <Button asChild>
        <Link to="/">Go home</Link>
      </Button>
    </div>
  );
}
