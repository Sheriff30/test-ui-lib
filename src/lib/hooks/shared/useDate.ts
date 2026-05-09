import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';

type DateInput = Date | string | number;

function toDate(input: DateInput): Date {
  return input instanceof Date ? input : new Date(input);
}

export const useDate = () => {
  const { i18n } = useTranslation();
  const locale = i18n.language || 'en';

  const formatDate = useCallback(
    (input: DateInput, options: Intl.DateTimeFormatOptions = { dateStyle: 'medium' }): string => {
      return new Intl.DateTimeFormat(locale, options).format(toDate(input));
    },
    [locale],
  );

  const formatRelative = useCallback(
    (input: DateInput): string => {
      const date = toDate(input);
      const diffSec = Math.round((date.getTime() - Date.now()) / 1000);
      const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
      const units: Array<{ unit: Intl.RelativeTimeFormatUnit; ms: number }> = [
        { unit: 'year', ms: 60 * 60 * 24 * 365 },
        { unit: 'month', ms: 60 * 60 * 24 * 30 },
        { unit: 'day', ms: 60 * 60 * 24 },
        { unit: 'hour', ms: 60 * 60 },
        { unit: 'minute', ms: 60 },
      ];
      for (const { unit, ms } of units) {
        if (Math.abs(diffSec) >= ms) {
          return rtf.format(Math.round(diffSec / ms), unit);
        }
      }
      return rtf.format(diffSec, 'second');
    },
    [locale],
  );

  const startOfWeek = useCallback((input: DateInput, weekStartsOn: 0 | 1 = 0): Date => {
    const date = toDate(input);
    const day = date.getDay();
    const diff = (day < weekStartsOn ? 7 : 0) + day - weekStartsOn;
    const result = new Date(date);
    result.setDate(date.getDate() - diff);
    result.setHours(0, 0, 0, 0);
    return result;
  }, []);

  const getWeekDates = useCallback(
    (input: DateInput, weekStartsOn: 0 | 1 = 0): Date[] => {
      const start = startOfWeek(input, weekStartsOn);
      return Array.from({ length: 7 }, (_, i) => {
        const d = new Date(start);
        d.setDate(start.getDate() + i);
        return d;
      });
    },
    [startOfWeek],
  );

  const isSameDay = useCallback((a: DateInput, b: DateInput): boolean => {
    const dateA = toDate(a);
    const dateB = toDate(b);
    return (
      dateA.getFullYear() === dateB.getFullYear() &&
      dateA.getMonth() === dateB.getMonth() &&
      dateA.getDate() === dateB.getDate()
    );
  }, []);

  return { formatDate, formatRelative, startOfWeek, getWeekDates, isSameDay };
};
