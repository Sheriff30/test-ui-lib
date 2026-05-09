import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { useState } from 'react';

import { Conditional } from '@components/shared';
import { Table } from '@components/ui';
import { cn } from '@utils';

type Column<TItem> = {
  key: string;
  header: ReactNode;
  cell: (item: TItem) => ReactNode;
  className?: string;
};

type Group<TItem> = {
  id: string;
  label: ReactNode;
  items: TItem[];
};

type GroupedTableProps<TItem> = {
  groups: Group<TItem>[];
  columns: Column<TItem>[];
  isLoading?: boolean;
  defaultExpandedAll?: boolean;
  emptyMessage?: ReactNode;
  className?: string;
  onRowClick?: (item: TItem) => void;
};

function GroupedTable<TItem>({
  groups,
  columns,
  isLoading,
  defaultExpandedAll = true,
  emptyMessage = 'No results.',
  className,
  onRowClick,
}: GroupedTableProps<TItem>) {
  const [collapsed, setCollapsed] = useState<Set<string>>(
    () => (defaultExpandedAll ? new Set() : new Set(groups.map((g) => g.id))),
  );

  const toggle = (id: string) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const colSpan = columns.length;
  const totalItems = groups.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <div
      className={cn(
        'border-border bg-card overflow-hidden rounded-xl border px-4 shadow-sm',
        className,
      )}
    >
      <div className="relative overflow-x-auto">
        <Table>
          <Table.Header>
            <Table.Row>
              {columns.map((column) => (
                <Table.Head key={column.key} className={column.className}>
                  {column.header}
                </Table.Head>
              ))}
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <Table.Loader isLoading={isLoading} colSpan={colSpan} rows={6} />
            <Table.Empty
              colSpan={colSpan}
              when={!isLoading && totalItems === 0}
              message={emptyMessage}
            />
            <Conditional.If condition={!isLoading && totalItems > 0}>
              {groups.map((group) => {
                const isCollapsed = collapsed.has(group.id);
                return (
                  <>
                    <Table.Row
                      key={`group-${group.id}`}
                      className="bg-muted/50 hover:bg-muted/70 cursor-pointer"
                      onClick={() => toggle(group.id)}
                      aria-expanded={!isCollapsed}
                    >
                      <Table.Cell colSpan={colSpan} className="font-medium">
                        <ChevronRight
                          className={cn(
                            'me-2 inline-block size-4 transition-transform',
                            !isCollapsed && 'rotate-90',
                          )}
                        />
                        {group.label}
                        <span className="text-muted-foreground ms-2 text-xs">
                          ({group.items.length})
                        </span>
                      </Table.Cell>
                    </Table.Row>
                    {!isCollapsed &&
                      group.items.map((item, index) => (
                        <Table.Row
                          key={`${group.id}-${index}`}
                          className={cn(onRowClick && 'hover:bg-muted/50 cursor-pointer')}
                          onClick={onRowClick ? () => onRowClick(item) : undefined}
                          role={onRowClick ? 'button' : undefined}
                          tabIndex={onRowClick ? 0 : undefined}
                        >
                          {columns.map((column) => (
                            <Table.Cell
                              key={`${group.id}-${index}-${column.key}`}
                              className={column.className}
                            >
                              {column.cell(item)}
                            </Table.Cell>
                          ))}
                        </Table.Row>
                      ))}
                  </>
                );
              })}
            </Conditional.If>
          </Table.Body>
        </Table>
      </div>
    </div>
  );
}

export default GroupedTable;
