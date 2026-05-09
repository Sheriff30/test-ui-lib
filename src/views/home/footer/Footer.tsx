import { useTranslation } from 'react-i18next';

import { cn } from '@utils';

export default function Footer() {
  const { t } = useTranslation('home');

  return (
    <footer className="border-border mt-12 border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 sm:flex-row">
        <p className="text-muted-foreground text-xs">{t('footer.tagline')}</p>
        <a
          href="https://github.com"
          className={cn(
            'text-muted-foreground hover:text-foreground text-xs underline-offset-4 hover:underline',
          )}
        >
          {t('footer.docs')}
        </a>
      </div>
    </footer>
  );
}
