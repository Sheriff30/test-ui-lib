import { useQuery, type QueryKey } from '@tanstack/react-query';
import type {
  ColumnFiltersState,
  PaginationState,
  SortingState,
  Updater,
} from '@tanstack/react-table';
import {
  parseAsInteger,
  parseAsString,
  useQueryStates,
} from 'nuqs';
import { useEffect, useMemo, useState } from 'react';

import { useDebounce } from '@hooks/shared';

import type { AbpPagedResultDto } from '@app-types';

import { appendColumnFiltersToParams } from './appendColumnFiltersToParams';

type SortToParamFn = (sorting: SortingState) => string | undefined;
type FiltersToParamFn = (filters: ColumnFiltersState, params: URLSearchParams) => void;

type UsePaginatedDataTableQueryOptions<T> = {
  queryKey: QueryKey;
  queryFn: (paramsString: string) => Promise<AbpPagedResultDto<T>>;
  pageKey?: string;
  perPageKey?: string;
  globalFilterKey?: string;
  sortKey?: string;
  defaultPageSize?: number;
  defaultFirstPage?: number;
  initialSorting?: SortingState;
  initialColumnFilters?: ColumnFiltersState;
  sortToParam?: SortToParamFn;
  filtersToParam?: FiltersToParamFn;
  enabled?: boolean;
  debounceMs?: number;
};

const defaultSortToParam: SortToParamFn = (sorting) =>
  sorting.length > 0
    ? sorting.map((s) => `${s.id} ${s.desc ? 'desc' : 'asc'}`).join(',')
    : undefined;

export function usePaginatedDataTableQuery<T>({
  queryKey,
  queryFn,
  pageKey = 'SkipCount',
  perPageKey = 'MaxResultCount',
  globalFilterKey = 'FilterText',
  sortKey = 'Sorting',
  defaultPageSize = 10,
  defaultFirstPage = 1,
  initialSorting = [],
  initialColumnFilters = [],
  sortToParam = defaultSortToParam,
  filtersToParam = appendColumnFiltersToParams,
  enabled = true,
  debounceMs = 500,
}: UsePaginatedDataTableQueryOptions<T>) {
  const [urlState, setUrlState] = useQueryStates({
    page: parseAsInteger.withDefault(defaultFirstPage),
    perPage: parseAsInteger.withDefault(defaultPageSize),
    globalFilter: parseAsString.withDefault(''),
  });

  const [sorting, setSorting] = useState<SortingState>(initialSorting);
  const [columnFilters, setColumnFilters] =
    useState<ColumnFiltersState>(initialColumnFilters);

  const debouncedGlobalFilter = useDebounce(urlState.globalFilter, debounceMs);

  const pageIndex = Math.max(0, urlState.page - defaultFirstPage);
  const pageSize = urlState.perPage;

  const pagination: PaginationState = useMemo(
    () => ({ pageIndex, pageSize }),
    [pageIndex, pageSize],
  );

  const setPagination = (updater: Updater<PaginationState>) => {
    const next =
      typeof updater === 'function'
        ? (updater as (value: PaginationState) => PaginationState)(pagination)
        : updater;
    void setUrlState({
      page: next.pageIndex + defaultFirstPage,
      perPage: next.pageSize,
    });
  };

  const setGlobalFilter = (value: string | undefined) => {
    void setUrlState({ globalFilter: value ?? '' });
  };

  useEffect(() => {
    if (urlState.page !== defaultFirstPage) {
      void setUrlState({ page: defaultFirstPage });
    }
  }, [debouncedGlobalFilter, JSON.stringify(columnFilters)]); // eslint-disable-line react-hooks/exhaustive-deps

  const paramsString = useMemo(() => {
    const params = new URLSearchParams();
    params.set(pageKey, String(pageIndex * pageSize));
    params.set(perPageKey, String(pageSize));
    if (debouncedGlobalFilter) params.set(globalFilterKey, debouncedGlobalFilter);
    const sortValue = sortToParam(sorting);
    if (sortValue) params.set(sortKey, sortValue);
    filtersToParam(columnFilters, params);
    return params.toString();
  }, [
    pageIndex,
    pageSize,
    debouncedGlobalFilter,
    sorting,
    columnFilters,
    pageKey,
    perPageKey,
    globalFilterKey,
    sortKey,
    sortToParam,
    filtersToParam,
  ]);

  const fullKey = useMemo(
    () => [...queryKey, paramsString] as QueryKey,
    [queryKey, paramsString],
  );

  const query = useQuery<AbpPagedResultDto<T>>({
    queryKey: fullKey,
    queryFn: () => queryFn(paramsString),
    enabled,
  });

  const data = query.data?.items ?? [];
  const rowCount = query.data?.totalCount ?? 0;
  const totalPages = pageSize > 0 ? Math.ceil(rowCount / pageSize) : 0;

  return {
    ...query,
    data,
    rowCount,
    totalPages,
    pagination,
    setPagination,
    globalFilter: urlState.globalFilter || undefined,
    setGlobalFilter,
    sorting,
    setSorting,
    columnFilters,
    setColumnFilters,
    initialColumnFilters,
  };
}
