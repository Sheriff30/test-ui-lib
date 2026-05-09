import { TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis } from 'recharts';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@components/ui';

import { CHANNEL_DATA, MONTHLY_DATA } from '@views/home/data';

export default function ChartShowcase() {
  const { t } = useTranslation('home');

  const lineConfig = {
    revenue: { label: t('chart.revenue'), color: 'var(--blue-500)' },
    orders: { label: t('chart.orders'), color: 'var(--success-500)' },
  } satisfies ChartConfig;

  const barConfig = {
    sales: { label: t('chart.channels'), color: 'var(--blue-500)' },
  } satisfies ChartConfig;

  const totalRevenue = MONTHLY_DATA[MONTHLY_DATA.length - 1]!.revenue;
  const totalChannelSales = CHANNEL_DATA.reduce((sum, d) => sum + d.sales, 0);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-6 flex flex-col gap-1">
        <h2 className="text-2xl font-semibold">{t('chart.title')}</h2>
        <p className="text-muted-foreground text-sm">{t('chart.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardDescription>{t('chart.monthly')}</CardDescription>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="size-5" />${totalRevenue.toLocaleString()}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={lineConfig} className="h-[260px] w-full">
              <LineChart data={MONTHLY_DATA} margin={{ left: 8, right: 8 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="var(--color-revenue)"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="orders"
                  stroke="var(--color-orders)"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription>{t('chart.channels')}</CardDescription>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="size-5" />
              {totalChannelSales.toLocaleString()}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={barConfig} className="h-[260px] w-full">
              <BarChart data={CHANNEL_DATA} margin={{ left: 8, right: 8 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="channel" tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="sales" fill="var(--color-sales)" radius={6} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
