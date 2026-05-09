import type { ComponentProps, FC } from 'react';

import { cn } from '@utils';

const FormControl: FC<ComponentProps<'div'>> = ({ className, ...props }) => (
  <div
    data-slot="form-control"
    className={cn('relative flex flex-col gap-1.5', className)}
    {...props}
  />
);

export default FormControl;
