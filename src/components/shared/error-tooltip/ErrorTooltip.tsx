import { AlertCircle } from 'lucide-react';
import type { FC, ReactNode } from 'react';

import { Tooltip, TooltipContent, TooltipTrigger } from '@components/ui';
import { cn } from '@utils';

type ErrorTooltipProps = {
  message: ReactNode;
  className?: string;
  iconClassName?: string;
};

const ErrorTooltip: FC<ErrorTooltipProps> = ({ message, className, iconClassName }) => {
  if (!message) return null;
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span
          aria-label="error"
          className={cn(
            'absolute start-2 top-1/2 -translate-y-1/2 text-destructive',
            className,
          )}
        >
          <AlertCircle className={cn('size-4', iconClassName)} />
        </span>
      </TooltipTrigger>
      <TooltipContent side="top" className="bg-destructive text-destructive-foreground">
        {message}
      </TooltipContent>
    </Tooltip>
  );
};

export default ErrorTooltip;
