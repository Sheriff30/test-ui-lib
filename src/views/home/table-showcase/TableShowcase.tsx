import {
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
} from '@tanstack/react-table';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import {
  Avatar,
  AvatarFallback,
  Badge,
  Progress,
} from '@components/ui';
import { DataTable, DataTableToolbar } from '@components/tables';

import { TEAMMATES, type TeammateRow } from '@views/home/data';

export default function TableShowcase() {
  const { t } = useTranslation('home');
  const [globalFilter, setGlobalFilter] = useState<string>('');
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const columns = useMemo<ColumnDef<TeammateRow>[]>(
    () => [
      {
        accessorKey: 'name',
        header: t('table.columns.name'),
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <Avatar className="size-7">
              <AvatarFallback className="text-xs">
                {row.original.name
                  .split(' ')
                  .map((p) => p[0])
                  .join('')
                  .slice(0, 2)}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="font-medium">{row.original.name}</span>
              <span className="text-muted-foreground text-xs">
                {row.original.email}
              </span>
            </div>
          </div>
        ),
      },
      {
        id: 'role',
        accessorKey: 'role',
        header: t('table.columns.role'),
        enableColumnFilter: true,
        meta: {
          label: t('table.columns.role'),
          variant: 'multiSelect',
          options: [
            { value: 'admin', label: t('form.roles.admin') },
            { value: 'editor', label: t('form.roles.editor') },
            { value: 'viewer', label: t('form.roles.viewer') },
          ],
        },
        filterFn: (row, _id, value) =>
          Array.isArray(value) && value.length > 0
            ? value.includes(row.original.role)
            : true,
        cell: ({ row }) => (
          <Badge variant="outline" className="capitalize">
            {t(`form.roles.${row.original.role}`)}
          </Badge>
        ),
      },
      {
        id: 'status',
        accessorKey: 'status',
        header: t('table.columns.status'),
        enableColumnFilter: true,
        meta: {
          label: t('table.columns.status'),
          variant: 'multiSelect',
          options: [
            { value: 'active', label: t('table.status.active') },
            { value: 'pending', label: t('table.status.pending') },
            { value: 'banned', label: t('table.status.banned') },
          ],
        },
        filterFn: (row, _id, value) =>
          Array.isArray(value) && value.length > 0
            ? value.includes(row.original.status)
            : true,
        cell: ({ row }) => {
          const status = row.original.status;
          const variant =
            status === 'active'
              ? 'default'
              : status === 'pending'
                ? 'secondary'
                : 'destructive';
          return (
            <Badge variant={variant} className="capitalize">
              {t(`table.status.${status}`)}
            </Badge>
          );
        },
      },
      {
        accessorKey: 'joined',
        header: t('table.columns.joined'),
        cell: ({ row }) => (
          <span className="text-muted-foreground text-sm tabular-nums">
            {row.original.joined}
          </span>
        ),
      },
      {
        accessorKey: 'score',
        header: t('table.columns.score'),
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <Progress value={row.original.score} className="w-24" />
            <span className="tabular-nums">{row.original.score}</span>
          </div>
        ),
      },
    ],
    [t],
  );

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: TEAMMATES,
    columns,
    state: { sorting, globalFilter, columnFilters },
    onSortingChange: setSorting,
    onGlobalFilterChange: (next) =>
      setGlobalFilter(typeof next === 'string' ? next : ''),
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    initialState: { pagination: { pageSize: 5 } },
    enableGlobalFilter: true,
  });

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-6 flex flex-col gap-1">
        <h2 className="text-2xl font-semibold">{t('table.title')}</h2>
        <p className="text-muted-foreground text-sm">{t('table.subtitle')}</p>
      </div>

      <DataTable table={table}>
        <DataTableToolbar table={table} placeholder={t('table.search')} />
      </DataTable>
    </section>
  );
}
