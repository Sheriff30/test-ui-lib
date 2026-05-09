import type { FC } from 'react';
import { useTranslation } from 'react-i18next';

import { Spinner } from '@components/ui';
import { cn } from '@utils';

type LoaderSize = 'sm' | 'md' | 'lg';

type LoaderProps = {
  label?: string;
  fullscreen?: boolean;
  hideLabel?: boolean;
  size?: LoaderSize;
  className?: string;
};

const SIZE_CLASS: Record<LoaderSize, string> = {
  sm: 'size-4',
  md: 'size-6',
  lg: 'size-10',
};

const Loader: FC<LoaderProps> = ({
  label,
  fullscreen = false,
  hideLabel = false,
  size = 'md',
  className,
}) => {
  const { t } = useTranslation('common');
  const text = label ?? t('loading');

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex items-center justify-center gap-2',
        fullscreen && 'min-h-svh',
        className,
      )}
    >
      <Spinner className={cn('text-muted-foreground', SIZE_CLASS[size])} />
      {!hideLabel && (
        <span className="text-muted-foreground text-sm">{text}</span>
      )}
    </div>
  );
};

export default Loader;
