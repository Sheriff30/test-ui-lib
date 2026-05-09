import { BrowserRouter } from 'react-router-dom';
import { NuqsAdapter } from 'nuqs/adapters/react-router/v6';

import { TooltipProvider } from '@components/ui';
import { ErrorBoundary } from '@layouts/ErrorBoundary';
import { AppRouter } from '@routes';

export function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <NuqsAdapter>
          <TooltipProvider>
            <AppRouter />
          </TooltipProvider>
        </NuqsAdapter>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
