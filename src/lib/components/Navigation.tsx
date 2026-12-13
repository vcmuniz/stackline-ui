import React, { useId, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../utils/cn';

/* ==========================================================================
   Tabs
   ========================================================================== */
export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  content: React.ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  defaultTab?: string;
  activeTab?: string;
  onChange?: (id: string) => void;
  variant?: 'line' | 'segmented';
  className?: string;
}

export function Tabs({
  items,
  defaultTab,
  activeTab: controlledTab,
  onChange,
  variant = 'line',
  className,
}: TabsProps) {
  const [internalTab, setInternalTab] = useState(defaultTab || items[0]?.id || '');
  const currentId = controlledTab !== undefined ? controlledTab : internalTab;
  const baseId = useId();

  const selectTab = (id: string) => {
    if (controlledTab === undefined) setInternalTab(id);
    onChange?.(id);
  };

  const activeItem = items.find((i) => i.id === currentId) || items[0];

  return (
    <div className={cn('w-full', className)}>
      <div
        role="tablist"
        className={cn(
          'flex items-center overflow-x-auto',
          variant === 'line'
            ? 'border-b border-[var(--ui-border)] gap-6'
            : 'p-1 bg-[var(--ui-surface-subtle)] border border-[var(--ui-border)] rounded-[var(--ui-radius-md)] gap-1 w-fit'
        )}
      >
        {items.map((item) => {
          const isSelected = item.id === activeItem?.id;
          return (
            <button
              key={item.id}
              id={`${baseId}-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`${baseId}-panel-${item.id}`}
              disabled={item.disabled}
              onClick={() => selectTab(item.id)}
              className={cn(
                'inline-flex items-center gap-2 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150',
                'focus-visible:outline-2 focus-visible:outline-[var(--ui-ring)] disabled:opacity-45 disabled:pointer-events-none',
                variant === 'line'
                  ? cn(
                      'py-2.5 border-b-2 -mb-px',
                      isSelected
                        ? 'border-[var(--ui-primary)] text-[var(--ui-text)]'
                        : 'border-transparent text-[var(--ui-text-muted)] hover:text-[var(--ui-text)]'
                    )
                  : cn(
                      'px-3 py-1.5 text-xs rounded-[var(--ui-radius-sm)]',
                      isSelected
                        ? 'bg-[var(--ui-surface)] text-[var(--ui-text)] shadow-[var(--ui-shadow-sm)]'
                        : 'text-[var(--ui-text-muted)] hover:text-[var(--ui-text)]'
                    )
              )}
            >
              {item.icon && <span className="shrink-0">{item.icon}</span>}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {activeItem && (
        <div
          id={`${baseId}-panel-${activeItem.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeItem.id}`}
          className="pt-4"
        >
          {activeItem.content}
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   Accordion
   ========================================================================== */
export interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultOpenIds?: string[];
  className?: string;
}

export function Accordion({
  items,
  allowMultiple = false,
  defaultOpenIds = [],
  className,
}: AccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenIds);
  const baseId = useId();

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      return allowMultiple ? [...prev, id] : [id];
    });
  };

  return (
    <div
      className={cn(
        'border border-[var(--ui-border)] rounded-[var(--ui-radius-lg)] divide-y divide-[var(--ui-border)] bg-[var(--ui-surface)] overflow-hidden',
        className
      )}
    >
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const panelId = `${baseId}-acc-${item.id}`;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(item.id)}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-[var(--ui-text)] hover:bg-[var(--ui-surface-subtle)] transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--ui-ring)]"
            >
              <span>{item.title}</span>
              <ChevronDown
                className={cn(
                  'h-4 w-4 text-[var(--ui-text-muted)] shrink-0 transition-transform duration-150',
                  isOpen && 'rotate-180'
                )}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div
                id={panelId}
                className="px-5 pb-4 pt-1 text-sm text-[var(--ui-text-secondary)] leading-relaxed"
              >
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ==========================================================================
   Breadcrumb
   ========================================================================== */
export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn('flex items-center gap-1.5 text-xs', className)}>
      <ol className="flex items-center gap-1.5 flex-wrap">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <span className="text-[var(--ui-text-muted)]" aria-hidden="true">
                  /
                </span>
              )}
              {isLast ? (
                <span aria-current="page" className="font-medium text-[var(--ui-text)]">
                  {item.label}
                </span>
              ) : item.onClick ? (
                <button
                  type="button"
                  onClick={item.onClick}
                  className="text-[var(--ui-text-muted)] hover:text-[var(--ui-text)] transition-colors"
                >
                  {item.label}
                </button>
              ) : (
                <a
                  href={item.href || '#'}
                  className="text-[var(--ui-text-muted)] hover:text-[var(--ui-text)] transition-colors"
                >
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/* ==========================================================================
   Pagination
   ========================================================================== */
export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Paginação" className={cn('inline-flex items-center gap-1', className)}>
      <button
        type="button"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="Página anterior"
        className="h-8 w-8 inline-flex items-center justify-center rounded-[var(--ui-radius-sm)] border border-[var(--ui-border)] bg-[var(--ui-surface)] text-[var(--ui-text-secondary)] hover:bg-[var(--ui-surface-subtle)] disabled:opacity-40 disabled:pointer-events-none"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
      </button>
      {pages.map((p) => {
        const active = p === currentPage;
        return (
          <button
            key={p}
            type="button"
            aria-current={active ? 'page' : undefined}
            onClick={() => onPageChange(p)}
            className={cn(
              'h-8 min-w-[32px] px-2 inline-flex items-center justify-center text-xs font-mono tabular-nums font-medium rounded-[var(--ui-radius-sm)] border transition-colors',
              active
                ? 'bg-[var(--ui-primary)] text-[var(--ui-primary-foreground)] border-[var(--ui-primary)]'
                : 'bg-[var(--ui-surface)] text-[var(--ui-text-secondary)] border-[var(--ui-border)] hover:bg-[var(--ui-surface-subtle)]'
            )}
          >
            {p}
          </button>
        );
      })}
      <button
        type="button"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="Próxima página"
        className="h-8 w-8 inline-flex items-center justify-center rounded-[var(--ui-radius-sm)] border border-[var(--ui-border)] bg-[var(--ui-surface)] text-[var(--ui-text-secondary)] hover:bg-[var(--ui-surface-subtle)] disabled:opacity-40 disabled:pointer-events-none"
      >
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </nav>
  );
}
