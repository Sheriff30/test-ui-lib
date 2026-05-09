import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';

type DateInput = Date | string | number;

function toDate(input: DateInput): Date {
  return input instanceof Date ? input : new Date(input);
}

export const useTime = () => {
  const { i18n } = useTranslation();
  const locale = i18n.language || 'en';

  const formatTime = useCallback(
    (input: DateInput, options: Intl.DateTimeFormatOptions = { timeStyle: 'short' }): string => {
      return new Intl.DateTimeFormat(locale, options).format(toDate(input));
    },
    [locale],
  );

  const formatDateTime = useCallback(
    (input: DateInput): string => {
      return new Intl.DateTimeFormat(locale, {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(toDate(input));
    },
    [locale],
  );

  const minutesBetween = useCallback((a: DateInput, b: DateInput): number => {
    return Math.round((toDate(b).getTime() - toDate(a).getTime()) / 60000);
  }, []);

  return { formatTime, formatDateTime, minutesBetween };
};
