import { CircleHelp } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertDescription,
  AlertTitle,
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@components/ui';

export default function ComponentsShowcase() {
  const { t } = useTranslation('home');

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-6 flex flex-col gap-1">
        <h2 className="text-2xl font-semibold">{t('components.title')}</h2>
        <p className="text-muted-foreground text-sm">
          {t('components.subtitle')}
        </p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <Tabs defaultValue="feedback">
            <TabsList>
              <TabsTrigger value="feedback">
                {t('components.tabs.feedback')}
              </TabsTrigger>
              <TabsTrigger value="overlays">
                {t('components.tabs.overlays')}
              </TabsTrigger>
              <TabsTrigger value="interactions">
                {t('components.tabs.interactions')}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="feedback" className="mt-4 flex flex-col gap-4">
              <Alert>
                <AlertTitle>{t('components.alertTitle')}</AlertTitle>
                <AlertDescription>
                  {t('components.alertDescription')}
                </AlertDescription>
              </Alert>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="q1">
                  <AccordionTrigger>
                    {t('components.accordion.q1')}
                  </AccordionTrigger>
                  <AccordionContent>
                    {t('components.accordion.a1')}
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="q2">
                  <AccordionTrigger>
                    {t('components.accordion.q2')}
                  </AccordionTrigger>
                  <AccordionContent>
                    {t('components.accordion.a2')}
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="q3">
                  <AccordionTrigger>
                    {t('components.accordion.q3')}
                  </AccordionTrigger>
                  <AccordionContent>
                    {t('components.accordion.a3')}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </TabsContent>

            <TabsContent value="overlays" className="mt-4 flex flex-wrap gap-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    {t('components.openDialog')}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{t('components.dialogTitle')}</DialogTitle>
                    <DialogDescription>
                      {t('components.dialogDescription')}
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <Button variant="outline">
                      {t('components.tabs.feedback')}
                    </Button>
                    <Button>{t('form.submit')}</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline">{t('components.openSheet')}</Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>{t('components.sheetTitle')}</SheetTitle>
                    <SheetDescription>
                      {t('components.sheetDescription')}
                    </SheetDescription>
                  </SheetHeader>
                </SheetContent>
              </Sheet>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" className="gap-1.5">
                    <CircleHelp className="size-4" />
                    {t('components.tooltipTrigger')}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  {t('components.tooltipContent')}
                </TooltipContent>
              </Tooltip>
            </TabsContent>

            <TabsContent
              value="interactions"
              className="mt-4 flex flex-wrap items-center gap-4"
            >
              <div className="flex items-center gap-2">
                <Avatar>
                  <AvatarFallback>SK</AvatarFallback>
                </Avatar>
                <Avatar>
                  <AvatarFallback>BC</AvatarFallback>
                </Avatar>
                <Avatar>
                  <AvatarFallback>HT</AvatarFallback>
                </Avatar>
              </div>
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="outline">Outline</Badge>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </section>
  );
}
