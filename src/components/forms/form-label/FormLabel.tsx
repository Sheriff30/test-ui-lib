import * as LabelPrimitive from '@radix-ui/react-label';
import { Asterisk } from 'lucide-react';
import type { ComponentProps, FC, ReactNode } from 'react';
import type { FieldError } from 'react-hook-form';

import { cn } from '@utils';

type FormLabelProps = ComponentProps<typeof LabelPrimitive.Root> & {
  required?: boolean;
  error?: FieldError;
  hidden?: boolean;
  children?: ReactNode;
};

const FormLabel: FC<FormLabelProps> = ({
  className,
  error,
  children,
  required,
  hidden,
  ...props
}) => {
  if (hidden) return null;
  return (
    <LabelPrimitive.Root
      data-slot="form-label"
      className={cn(
        'inline-flex items-center text-sm leading-none font-medium',
        error && 'text-destructive',
        className,
      )}
      {...props}
    >
      {children}
      {required && (
        <Asterisk className="ms-0.5 inline-block size-2.5 align-text-top text-destructive" />
      )}
    </LabelPrimitive.Root>
  );
};

export default FormLabel;
