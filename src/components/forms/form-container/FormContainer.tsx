import type { ComponentProps, PropsWithChildren } from 'react';
import {
  type FieldValues,
  FormProvider,
  type SubmitHandler,
  type UseFormProps,
  type UseFormReturn,
} from 'react-hook-form';

import { cn } from '@utils';

export type FormContainerProps<
  TFieldValues extends FieldValues = FieldValues,
> = PropsWithChildren<
  UseFormProps<TFieldValues> &
    Omit<ComponentProps<'form'>, 'onSubmit' | 'children'> & {
      formContext: UseFormReturn<TFieldValues>;
      onSuccess: SubmitHandler<TFieldValues>;
    }
>;

function FormContainer<TFieldValues extends FieldValues = FieldValues>({
  children,
  formContext,
  onSuccess,
  className,
  ...props
}: FormContainerProps<TFieldValues>) {
  return (
    <FormProvider<TFieldValues> {...formContext}>
      <form
        autoComplete="new-password"
        noValidate
        className={cn('flex flex-col gap-4', className)}
        {...props}
        onSubmit={formContext.handleSubmit(onSuccess)}
      >
        {children}
      </form>
    </FormProvider>
  );
}

export default FormContainer;
