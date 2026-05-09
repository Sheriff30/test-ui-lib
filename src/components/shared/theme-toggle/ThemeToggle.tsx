import { Moon, Sun } from 'lucide-react';
import { useSyncExternalStore, type FC } from 'react';

import { Button } from '@components/ui';
import { useTheme } from '@contexts';

function subscribe(callback: () => void): () => void {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });
  return () => observer.disconnect();
}

function getResolvedIsDark(): boolean {
  return document.documentElement.classList.contains('dark');
}

const ThemeToggle: FC = () => {
  const { setTheme } = useTheme();
  const isDark = useSyncExternalStore(subscribe, getResolvedIsDark, () => false);

  const Icon = isDark ? Sun : Moon;

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
    >
      <Icon className="size-4" />
    </Button>
  );
};

export default ThemeToggle;
