import type { ColumnFiltersState } from '@tanstack/react-table';

export function appendColumnFiltersToParams(
  state: ColumnFiltersState,
  params: URLSearchParams,
): void {
  state.forEach(({ id, value }) => {
    if (value === undefined || value === null || value === '') return;
    if (Array.isArray(value)) {
      value.forEach((v) => {
        if (v !== undefined && v !== null && v !== '') {
          params.append(id, String(v));
        }
      });
      return;
    }
    if (value instanceof Date) {
      params.append(id, value.toISOString());
      return;
    }
    if (typeof value === 'object') {
      params.append(id, JSON.stringify(value));
      return;
    }
    params.append(id, String(value));
  });
}
