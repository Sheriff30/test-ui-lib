import { ArrowRight, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { Badge, Button } from '@components/ui';

export default function Hero() {
  const { t } = useTranslation('home');

  return (
    <section className="relative overflow-hidden border-b">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-50 via-background to-background dark:from-blue-950/40 dark:via-background dark:to-background" />
      <div className="mx-auto max-w-6xl px-4 py-20 lg:py-28">
        <Badge variant="outline" className="mb-4 gap-1.5">
          <Sparkles className="size-3.5" />
          {t('hero.eyebrow')}
        </Badge>
        <h1 className="text-foreground max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          {t('hero.title')}
        </h1>
        <p className="text-muted-foreground mt-5 max-w-2xl text-base sm:text-lg">
          {t('hero.subtitle')}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <Link to="/dashboard">
              {t('hero.cta')}
              <ArrowRight className="ms-2 size-4 rtl:rotate-180" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="https://github.com" target="_blank" rel="noreferrer">
              {t('hero.secondary')}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
