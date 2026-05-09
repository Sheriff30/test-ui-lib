import type { FC, ReactNode } from 'react';
import type { FieldError } from 'react-hook-form';

import { ErrorTooltip } from '@components/shared';
import { cn } from '@utils';

type FormMessageProps = {
  className?: string;
  errorType?: 'tooltip' | 'inline';
  error?: FieldError;
  hidden?: boolean;
  children?: ReactNode;
};

const FormMessage: FC<FormMessageProps> = ({
  className,
  errorType = 'tooltip',
  error,
  hidden,
  children,
}) => {
  if (hidden) return null;
  const body = error ? String(error.message ?? '') : children;
  if (!body) return null;

  if (errorType === 'inline') {
    return <p className={cn('text-destructive text-xs', className)}>{body}</p>;
  }

  return <ErrorTooltip message={body} className={className} />;
};

export default FormMessage;
