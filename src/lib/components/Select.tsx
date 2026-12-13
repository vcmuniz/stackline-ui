import React, { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown, Search, X } from 'lucide-react';
import { cn } from '../utils/cn';
import type { ComponentSize } from './Button';

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  label?: string;
  helperText?: string;
  errorText?: string;
  searchable?: boolean;
  clearable?: boolean;
  disabled?: boolean;
  size?: ComponentSize;
  className?: string;
}

const TRIGGER_SIZES: Record<ComponentSize, string> = {
  sm: 'h-8 px-2.5 text-xs',
  md: 'h-10 px-3 text-sm',
  lg: 'h-11 px-3.5 text-sm',
};

export function Select({
  options,
  value,
  onChange,
  placeholder = 'Selecionar opção...',
  label,
  helperText,
  errorText,
  searchable = false,
  clearable = false,
  disabled = false,
  size = 'md',
  className,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);

  const rootRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const triggerId = useId();
  const listboxId = useId();

  const selected = options.find((opt) => opt.value === value);

  const filtered = searchable && query.trim()
    ? options.filter(
        (opt) =>
          opt.label.toLowerCase().includes(query.toLowerCase()) ||
          opt.description?.toLowerCase().includes(query.toLowerCase())
      )
    : options;

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    if (open) {
      setActiveIndex(
        Math.max(
          0,
          filtered.findIndex((o) => o.value === value)
        )
      );
      if (searchable) {
        setTimeout(() => searchInputRef.current?.focus(), 10);
      }
    } else {
      setQuery('');
    }
  }, [open, searchable]);

  const handleSelect = (opt: SelectOption) => {
    if (opt.disabled) return;
    onChange?.(opt.value);
    setOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;
    if (!open) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }

    if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1 < filtered.length ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 >= 0 ? prev - 1 : filtered.length - 1));
    } else if (e.key === 'Enter' && activeIndex >= 0 && filtered[activeIndex]) {
      e.preventDefault();
      handleSelect(filtered[activeIndex]);
    }
  };

  return (
    <div ref={rootRef} className={cn('relative flex flex-col gap-1.5 w-full', className)} onKeyDown={handleKeyDown}>
      {label && (
        <label htmlFor={triggerId} className="text-xs font-medium text-[var(--ui-text-secondary)]">
          {label}
        </label>
      )}

      <div className="relative">
        <button
          id={triggerId}
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-haspopup="listbox"
          disabled={disabled}
          onClick={() => setOpen((o) => !o)}
          className={cn(
            'w-full flex items-center justify-between gap-2 bg-[var(--ui-surface)] border rounded-[var(--ui-radius-md)] text-left transition-all duration-150',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-ring)]',
            errorText
              ? 'border-[var(--ui-danger)]'
              : open
              ? 'border-[var(--ui-primary)] ring-2 ring-[var(--ui-primary-soft)]'
              : 'border-[var(--ui-border-strong)] hover:border-[var(--ui-text-muted)]',
            disabled && 'opacity-55 cursor-not-allowed bg-[var(--ui-surface-subtle)]',
            TRIGGER_SIZES[size]
          )}
        >
          <span
            className={cn(
              'truncate',
              selected ? 'text-[var(--ui-text)]' : 'text-[var(--ui-text-muted)]'
            )}
          >
            {selected ? selected.label : placeholder}
          </span>
          <span className="flex items-center gap-1 shrink-0 text-[var(--ui-text-muted)]">
            {clearable && selected && !disabled && (
              <span
                role="button"
                tabIndex={0}
                aria-label="Limpar seleção"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange?.('');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.stopPropagation();
                    onChange?.('');
                  }
                }}
                className="p-0.5 rounded hover:bg-[var(--ui-surface-subtle)] hover:text-[var(--ui-text)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            )}
            <ChevronDown
              className={cn(
                'h-4 w-4 transition-transform duration-150',
                open && 'rotate-180'
              )}
              aria-hidden="true"
            />
          </span>
        </button>

        {open && (
          <div
            className="absolute z-50 mt-1.5 w-full bg-[var(--ui-surface-elevated)] border border-[var(--ui-border)] rounded-[var(--ui-radius-md)] shadow-[var(--ui-shadow-md)] overflow-hidden"
          >
            {searchable && (
              <div className="p-2 border-b border-[var(--ui-border)] flex items-center gap-2">
                <Search className="h-3.5 w-3.5 text-[var(--ui-text-muted)] shrink-0" aria-hidden="true" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                  placeholder="Filtrar opções..."
                  aria-label="Filtrar opções"
                  className="w-full text-xs bg-transparent text-[var(--ui-text)] placeholder:text-[var(--ui-text-muted)] focus:outline-none"
                />
              </div>
            )}

            <ul
              id={listboxId}
              role="listbox"
              className="max-h-60 overflow-y-auto py-1"
            >
              {filtered.length === 0 ? (
                <li className="px-3 py-4 text-xs text-center text-[var(--ui-text-muted)]">
                  Nenhuma opção encontrada
                </li>
              ) : (
                filtered.map((opt, idx) => {
                  const isSelected = opt.value === value;
                  const isActive = idx === activeIndex;
                  return (
                    <li
                      key={opt.value}
                      role="option"
                      aria-selected={isSelected}
                      aria-disabled={opt.disabled}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handleSelect(opt)}
                      className={cn(
                        'px-3 py-2 text-sm flex items-center justify-between gap-2 cursor-pointer transition-colors',
                        opt.disabled && 'opacity-45 cursor-not-allowed',
                        isActive && !opt.disabled && 'bg-[var(--ui-surface-subtle)]',
                        isSelected && 'text-[var(--ui-primary)] font-medium'
                      )}
                    >
                      <div className="min-w-0">
                        <div className="truncate">{opt.label}</div>
                        {opt.description && (
                          <div className="text-xs text-[var(--ui-text-muted)] truncate">
                            {opt.description}
                          </div>
                        )}
                      </div>
                      {isSelected && <Check className="h-4 w-4 shrink-0 text-[var(--ui-primary)]" aria-hidden="true" />}
                    </li>
                  );
                })
              )}
            </ul>
          </div>
        )}
      </div>

      {(errorText || helperText) && (
        <p className={cn('text-xs', errorText ? 'text-[var(--ui-danger-text)]' : 'text-[var(--ui-text-muted)]')}>
          {errorText || helperText}
        </p>
      )}
    </div>
  );
}
