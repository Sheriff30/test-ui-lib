import {
  ChartShowcase,
  ComponentsShowcase,
  Footer,
  FormShowcase,
  Hero,
  StatsRow,
  TableShowcase,
  TopBar,
} from '@views/home';

export default function HomePage() {
  return (
    <div className="bg-background min-h-svh">
      <TopBar />
      <main>
        <Hero />
        <StatsRow />
        <FormShowcase />
        <TableShowcase />
        <ChartShowcase />
        <ComponentsShowcase />
      </main>
      <Footer />
    </div>
  );
}
