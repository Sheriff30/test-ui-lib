import { ArrowDown, ArrowUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Progress,
} from '@components/ui';

const STATS = [
  { key: 'users', value: '12,489', delta: 8.2, up: true, progress: 78 },
  { key: 'revenue', value: '$248K', delta: 14.6, up: true, progress: 64 },
  { key: 'orders', value: '1,302', delta: -3.1, up: false, progress: 42 },
  { key: 'uptime', value: '99.98%', delta: 0.04, up: true, progress: 99 },
] as const;

export default function StatsRow() {
  const { t } = useTranslation('home');

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-6 flex flex-col gap-1">
        <h2 className="text-2xl font-semibold">{t('stats.title')}</h2>
        <p className="text-muted-foreground text-sm">{t('stats.subtitle')}</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat) => {
          const DeltaIcon = stat.up ? ArrowUp : ArrowDown;
          return (
            <Card key={stat.key}>
              <CardHeader className="pb-2">
                <CardDescription>{t(`stats.${stat.key}`)}</CardDescription>
                <CardTitle className="text-3xl tabular-nums">
                  {stat.value}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <Badge
                    variant={stat.up ? 'default' : 'destructive'}
                    className="gap-1"
                  >
                    <DeltaIcon className="size-3" />
                    {stat.up ? '+' : ''}
                    {stat.delta}%
                  </Badge>
                  <span className="text-muted-foreground text-xs">
                    {t('stats.trend')}
                  </span>
                </div>
                <Progress value={stat.progress} />
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
