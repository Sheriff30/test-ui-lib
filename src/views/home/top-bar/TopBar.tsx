import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { Button } from '@components/ui';
import { LanguageSwitcher, ThemeToggle } from '@components/shared';

export default function TopBar() {
  const { t } = useTranslation('home');

  return (
    <header className="border-border bg-background/80 sticky top-0 z-40 border-b backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <span className="bg-primary text-primary-foreground inline-flex size-7 items-center justify-center rounded-md text-sm">
            R
          </span>
          {t('brand')}
        </Link>
        <div className="flex items-center gap-1">
          <LanguageSwitcher />
          <ThemeToggle />
          <Button asChild size="sm" className="ms-2">
            <Link to="/login">{t('hero.cta')}</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
