import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import {
  Card,
  CardContent,
  LoadingButton,
} from '@components/ui';
import {
  FormButtonGroup,
  FormCheckbox,
  FormContainer,
  FormDatePicker,
  FormInput,
  FormSelect,
  FormSlider,
  FormSwitch,
  FormTextarea,
} from '@components/forms';
import { useToast } from '@hooks/shared';

import { showcaseSchema, type ShowcaseFormValues } from '@views/home/schemas';

export default function FormShowcase() {
  const { t } = useTranslation('home');
  const toast = useToast();

  const form = useForm<ShowcaseFormValues>({
    resolver: zodResolver(showcaseSchema),
    defaultValues: {
      fullName: '',
      email: '',
      role: '',
      interests: [],
      experience: 5,
      joinDate: null,
      newsletter: true,
      notifyMe: false,
      notes: '',
    },
  });

  const handleSubmit = (values: ShowcaseFormValues) => {
    console.log('[showcase form payload]', values);
    toast.success(t('form.success'), {
      description: t('form.successDescription'),
    });
    form.reset();
  };

  const roleOptions = [
    { value: 'admin', label: t('form.roles.admin') },
    { value: 'editor', label: t('form.roles.editor') },
    { value: 'viewer', label: t('form.roles.viewer') },
  ];
  const interestOptions = [
    { value: 'design', label: t('form.interestsOptions.design') },
    { value: 'engineering', label: t('form.interestsOptions.engineering') },
    { value: 'product', label: t('form.interestsOptions.product') },
    { value: 'research', label: t('form.interestsOptions.research') },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-6 flex flex-col gap-1">
        <h2 className="text-2xl font-semibold">{t('form.title')}</h2>
        <p className="text-muted-foreground text-sm">{t('form.subtitle')}</p>
      </div>
      <Card>
        <CardContent className="pt-6">
          <FormContainer
            formContext={form}
            onSuccess={handleSubmit}
            className="grid grid-cols-1 gap-5 md:grid-cols-2"
          >
            <FormInput<ShowcaseFormValues>
              name="fullName"
              label={t('form.fullName')}
              required
              autoComplete="name"
            />
            <FormInput<ShowcaseFormValues>
              name="email"
              type="email"
              label={t('form.email')}
              required
              autoComplete="email"
            />
            <FormSelect<ShowcaseFormValues, (typeof roleOptions)[number]>
              name="role"
              control={form.control}
              label={t('form.role')}
              placeholder={t('form.rolePlaceholder')}
              required
              options={roleOptions}
              getOptionValue={(o) => o.value}
              getOptionLabel={(o) => o.label}
            />
            <FormDatePicker<ShowcaseFormValues>
              name="joinDate"
              control={form.control}
              label={t('form.joinDate')}
            />
            <div className="md:col-span-2">
              <FormButtonGroup<ShowcaseFormValues>
                name="interests"
                control={form.control}
                label={t('form.interests')}
                required
                multiple
                options={interestOptions}
              />
            </div>
            <FormSlider<ShowcaseFormValues>
              name="experience"
              control={form.control}
              label={t('form.experience')}
              min={0}
              max={40}
              step={1}
            />
            <div className="flex flex-col gap-3">
              <FormSwitch<ShowcaseFormValues>
                name="newsletter"
                control={form.control}
                label={t('form.newsletter')}
              />
              <FormCheckbox<ShowcaseFormValues>
                name="notifyMe"
                control={form.control}
                label={t('form.notifyMe')}
              />
            </div>
            <div className="md:col-span-2">
              <FormTextarea<ShowcaseFormValues>
                name="notes"
                label={t('form.notes')}
                placeholder={t('form.notesPlaceholder')}
                rows={3}
              />
            </div>
            <div className="flex justify-end md:col-span-2">
              <LoadingButton
                type="submit"
                loading={form.formState.isSubmitting}
              >
                {t('form.submit')}
              </LoadingButton>
            </div>
          </FormContainer>
        </CardContent>
      </Card>
    </section>
  );
}
