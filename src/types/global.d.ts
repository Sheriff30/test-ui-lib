import type { Matcher } from 'react-day-picker';
import type { RowData } from '@tanstack/react-table';
import type { FC, SVGProps } from 'react';

import type { FilterVariant, Option } from './data-table';

declare module '@tanstack/react-table' {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData extends RowData, TValue> {
    label?: string;
    placeholder?: string;
    variant?: FilterVariant;
    options?: Option[];
    range?: [number, number];
    unit?: string;
    icon?: FC<SVGProps<SVGSVGElement>>;
    mandatory?: boolean;
    defaultFilterValue?: unknown;
    disabled?: Matcher | Matcher[];
  }
}

export {};
