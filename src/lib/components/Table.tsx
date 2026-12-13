import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown, Search } from 'lucide-react';
import { cn } from '../utils/cn';
import { Checkbox } from './Controls';
import { EmptyState, Skeleton } from './Feedback';
import { Pagination } from './Navigation';

export interface TableColumn<T> {
  key: string;
  title: string;
  align?: 'left' | 'right' | 'center';
  sortable?: boolean;
  width?: string;
  render?: (row: T) => React.ReactNode;
  sortValue?: (row: T) => string | number;
}

export interface DataTableProps<T extends { id: string }> {
  columns: TableColumn<T>[];
  data: T[];
  loading?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  searchKeys?: (keyof T)[];
  selectable?: boolean;
  selectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  onRowClick?: (row: T) => void;
  pageSize?: number;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: React.ReactNode;
  toolbarExtra?: React.ReactNode;
  className?: string;
}

export function DataTable<T extends { id: string }>({
  columns,
  data,
  loading = false,
  searchable = false,
  searchPlaceholder = 'Buscar registros...',
  searchKeys,
  selectable = false,
  selectedIds = [],
  onSelectionChange,
  onRowClick,
  pageSize = 6,
  emptyTitle = 'Nenhum registro encontrado',
  emptyDescription = 'Ajuste os filtros ou adicione um novo item para começar.',
  emptyAction,
  toolbarExtra,
  className,
}: DataTableProps<T>) {
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);

  const filteredData = useMemo(() => {
    if (!query.trim()) return data;
    const q = query.toLowerCase();
    return data.filter((row) => {
      const keys = searchKeys || (Object.keys(row) as (keyof T)[]);
      return keys.some((k) => {
        const val = row[k];
        return val !== null && val !== undefined && String(val).toLowerCase().includes(q);
      });
    });
  }, [data, query, searchKeys]);

  const sortedData = useMemo(() => {
    if (!sortKey) return filteredData;
    const col = columns.find((c) => c.key === sortKey);
    if (!col) return filteredData;
    return [...filteredData].sort((a, b) => {
      const aVal = col.sortValue
        ? col.sortValue(a)
        : ((a as Record<string, unknown>)[sortKey] as string | number);
      const bVal = col.sortValue
        ? col.sortValue(b)
        : ((b as Record<string, unknown>)[sortKey] as string | number);
      if (aVal === bVal) return 0;
      const cmp = aVal > bVal ? 1 : -1;
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [filteredData, sortKey, sortDir, columns]);

  const totalPages = Math.max(1, Math.ceil(sortedData.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageData = sortedData.slice((safePage - 1) * pageSize, safePage * pageSize);

  const handleSort = (key: string) => {
    if (sortKey === key) {
      if (sortDir === 'asc') setSortDir('desc');
      else {
        setSortKey(null);
        setSortDir('asc');
      }
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
    setPage(1);
  };

  const allPageSelected =
    pageData.length > 0 && pageData.every((row) => selectedIds.includes(row.id));
  const somePageSelected =
    pageData.some((row) => selectedIds.includes(row.id)) && !allPageSelected;

  const toggleAll = (checked: boolean) => {
    if (!onSelectionChange) return;
    if (checked) {
      const merged = Array.from(new Set([...selectedIds, ...pageData.map((r) => r.id)]));
      onSelectionChange(merged);
    } else {
      const pageSet = new Set(pageData.map((r) => r.id));
      onSelectionChange(selectedIds.filter((id) => !pageSet.has(id)));
    }
  };

  const toggleRow = (id: string, checked: boolean) => {
    if (!onSelectionChange) return;
    if (checked) {
      onSelectionChange([...selectedIds, id]);
    } else {
      onSelectionChange(selectedIds.filter((i) => i !== id));
    }
  };

  return (
    <div
      className={cn(
        'bg-[var(--ui-surface)] border border-[var(--ui-border)] rounded-[var(--ui-radius-lg)] overflow-hidden',
        className
      )}
    >
      {(searchable || toolbarExtra) && (
        <div className="px-4 py-3 border-b border-[var(--ui-border)] flex flex-wrap items-center justify-between gap-3">
          {searchable ? (
            <div className="relative flex-1 min-w-[200px] max-w-xs">
              <Search
                className="h-4 w-4 text-[var(--ui-text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                className="w-full h-9 pl-9 pr-3 text-sm bg-[var(--ui-bg)] border border-[var(--ui-border)] rounded-[var(--ui-radius-md)] text-[var(--ui-text)] placeholder:text-[var(--ui-text-muted)] focus:outline-none focus:border-[var(--ui-primary)] focus:ring-2 focus:ring-[var(--ui-primary-soft)]"
              />
            </div>
          ) : (
            <div />
          )}
          {toolbarExtra && <div className="flex items-center gap-2">{toolbarExtra}</div>}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-[var(--ui-surface-subtle)] border-b border-[var(--ui-border)]">
              {selectable && (
                <th className="w-10 px-4 py-2.5">
                  <Checkbox
                    checked={allPageSelected}
                    indeterminate={somePageSelected}
                    onChange={toggleAll}
                    aria-label="Selecionar todos desta página"
                  />
                </th>
              )}
              {columns.map((col) => {
                const isSorted = sortKey === col.key;
                return (
                  <th
                    key={col.key}
                    style={col.width ? { width: col.width } : undefined}
                    className={cn(
                      'px-4 py-2.5 text-xs font-semibold text-[var(--ui-text-secondary)] whitespace-nowrap',
                      col.align === 'right' && 'text-right',
                      col.align === 'center' && 'text-center'
                    )}
                  >
                    {col.sortable ? (
                      <button
                        type="button"
                        onClick={() => handleSort(col.key)}
                        className={cn(
                          'inline-flex items-center gap-1.5 hover:text-[var(--ui-text)] focus-visible:outline-2 focus-visible:outline-[var(--ui-ring)] rounded',
                          col.align === 'right' && 'flex-row-reverse'
                        )}
                      >
                        <span>{col.title}</span>
                        {isSorted ? (
                          sortDir === 'asc' ? (
                            <ArrowUp className="h-3.5 w-3.5 text-[var(--ui-primary)]" aria-hidden="true" />
                          ) : (
                            <ArrowDown className="h-3.5 w-3.5 text-[var(--ui-primary)]" aria-hidden="true" />
                          )
                        ) : (
                          <ArrowUpDown className="h-3.5 w-3.5 text-[var(--ui-text-muted)] opacity-60" aria-hidden="true" />
                        )}
                      </button>
                    ) : (
                      col.title
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--ui-border)]">
            {loading ? (
              Array.from({ length: Math.min(pageSize, 5) }).map((_, i) => (
                <tr key={i} className="h-11">
                  {selectable && (
                    <td className="px-4 py-2.5">
                      <Skeleton className="h-4 w-4 rounded" />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-2.5">
                      <Skeleton className="h-4 w-24 rounded" />
                    </td>
                  ))}
                </tr>
              ))
            ) : pageData.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0)} className="p-8">
                  <EmptyState
                    title={emptyTitle}
                    description={emptyDescription}
                    action={emptyAction}
                  />
                </td>
              </tr>
            ) : (
              pageData.map((row) => {
                const isSelected = selectedIds.includes(row.id);
                return (
                  <tr
                    key={row.id}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                    className={cn(
                      'h-11 transition-colors duration-100',
                      isSelected
                        ? 'bg-[var(--ui-primary-soft)]'
                        : 'hover:bg-[var(--ui-surface-subtle)]',
                      onRowClick && 'cursor-pointer'
                    )}
                  >
                    {selectable && (
                      <td
                        className="px-4 py-2.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Checkbox
                          checked={isSelected}
                          onChange={(checked) => toggleRow(row.id, checked)}
                        />
                      </td>
                    )}
                    {columns.map((col) => {
                      const raw = (row as Record<string, unknown>)[col.key];
                      return (
                        <td
                          key={col.key}
                          className={cn(
                            'px-4 py-2.5 text-sm text-[var(--ui-text)]',
                            col.align === 'right' && 'text-right font-mono tabular-nums',
                            col.align === 'center' && 'text-center'
                          )}
                        >
                          {col.render ? col.render(row) : String(raw ?? '')}
                        </td>
                      );
                    })}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {!loading && sortedData.length > pageSize && (
        <div className="px-4 py-3 border-t border-[var(--ui-border)] flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-[var(--ui-text-muted)] font-mono tabular-nums">
            Exibindo {(safePage - 1) * pageSize + 1}–{Math.min(safePage * pageSize, sortedData.length)} de{' '}
            {sortedData.length}
          </span>
          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}
