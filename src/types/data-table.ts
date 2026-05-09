import type { ColumnSort } from '@tanstack/react-table';
import type { FC, SVGProps } from 'react';

export type FilterVariant =
  | 'text'
  | 'number'
  | 'range'
  | 'date'
  | 'dateRange'
  | 'select'
  | 'multiSelect';

export type Option = {
  label: string;
  value: string | number;
  count?: number;
  icon?: FC<SVGProps<SVGSVGElement>>;
};

export type ExtendedColumnSort<TData extends Record<string, unknown>> = Omit<
  ColumnSort,
  'id'
> & {
  id: Extract<keyof TData, string>;
};

export type ExtendedSortingState<TData extends Record<string, unknown>> =
  ExtendedColumnSort<TData>[];
