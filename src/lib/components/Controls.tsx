import React, { useId } from 'react';
import { Check, Minus } from 'lucide-react';
import { cn } from '../utils/cn';
import type { ComponentColor } from './Button';

/* ==========================================================================
   Checkbox
   ========================================================================== */
export interface CheckboxProps {
  checked?: boolean;
  indeterminate?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  color?: ComponentColor;
  className?: string;
}

export function Checkbox({
  checked = false,
  indeterminate = false,
  onChange,
  label,
  description,
  disabled = false,
  color = 'primary',
  className,
}: CheckboxProps) {
  const id = useId();
  const activeColor =
    color === 'primary'
      ? 'var(--ui-primary)'
      : ['success', 'warning', 'danger', 'info'].includes(color)
      ? `var(--ui-${color})`
      : color === 'neutral'
      ? 'var(--ui-text)'
      : color;

  const isFilled = checked || indeterminate;

  return (
    <label
      htmlFor={id}
      className={cn(
        'inline-flex items-start gap-2.5 select-none',
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
        className
      )}
    >
      <span className="relative flex items-center justify-center mt-0.5 shrink-0">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange?.(e.target.checked)}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          style={
            isFilled
              ? { backgroundColor: activeColor, borderColor: activeColor }
              : undefined
          }
          className={cn(
            'h-4 w-4 rounded-[var(--ui-radius-sm)] border flex items-center justify-center transition-all duration-150',
            'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--ui-ring)]',
            !isFilled && 'bg-[var(--ui-surface)] border-[var(--ui-border-strong)]'
          )}
        >
          {indeterminate ? (
            <Minus className="h-3 w-3 text-white stroke-[3]" />
          ) : checked ? (
            <Check className="h-3 w-3 text-white stroke-[3]" />
          ) : null}
        </span>
      </span>

      {(label || description) && (
        <span className="flex flex-col">
          {label && <span className="text-sm font-medium text-[var(--ui-text)] leading-tight">{label}</span>}
          {description && <span className="text-xs text-[var(--ui-text-muted)] mt-0.5">{description}</span>}
        </span>
      )}
    </label>
  );
}

/* ==========================================================================
   Switch
   ========================================================================== */
export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  size?: 'sm' | 'md';
  color?: ComponentColor;
  className?: string;
}

export function Switch({
  checked,
  onChange,
  label,
  description,
  disabled = false,
  size = 'md',
  color = 'primary',
  className,
}: SwitchProps) {
  const id = useId();
  const activeColor =
    color === 'primary'
      ? 'var(--ui-primary)'
      : ['success', 'warning', 'danger', 'info'].includes(color)
      ? `var(--ui-${color})`
      : color === 'neutral'
      ? 'var(--ui-text)'
      : color;

  const trackClass = size === 'sm' ? 'w-8 h-4.5' : 'w-10 h-5.5';
  const thumbClass = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  const translateClass = size === 'sm' ? 'translate-x-3.5' : 'translate-x-4.5';

  return (
    <div className={cn('inline-flex items-center justify-between gap-3', className)}>
      {(label || description) && (
        <label
          htmlFor={id}
          className={cn(
            'flex flex-col select-none',
            disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
          )}
        >
          {label && <span className="text-sm font-medium text-[var(--ui-text)]">{label}</span>}
          {description && <span className="text-xs text-[var(--ui-text-muted)]">{description}</span>}
        </label>
      )}

      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={checked ? { backgroundColor: activeColor } : undefined}
        className={cn(
          'relative inline-flex shrink-0 items-center rounded-full p-0.5 transition-colors duration-150',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-ring)]',
          !checked && 'bg-[var(--ui-border-strong)]',
          disabled && 'opacity-50 cursor-not-allowed',
          trackClass
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none inline-block rounded-full bg-white shadow-sm transition-transform duration-150',
            thumbClass,
            checked ? translateClass : 'translate-x-0.5'
          )}
        />
      </button>
    </div>
  );
}

/* ==========================================================================
   RadioGroup
   ========================================================================== */
export interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  name?: string;
  label?: string;
  orientation?: 'vertical' | 'horizontal';
  className?: string;
}

export function RadioGroup({
  options,
  value,
  onChange,
  name,
  label,
  orientation = 'vertical',
  className,
}: RadioGroupProps) {
  const autoName = useId();
  const groupName = name || autoName;

  return (
    <fieldset className={cn('flex flex-col gap-2', className)}>
      {label && (
        <legend className="text-xs font-medium text-[var(--ui-text-secondary)] mb-1">
          {label}
        </legend>
      )}
      <div
        className={cn(
          'flex gap-3',
          orientation === 'vertical' ? 'flex-col' : 'flex-row flex-wrap'
        )}
      >
        {options.map((opt) => {
          const checked = opt.value === value;
          return (
            <label
              key={opt.value}
              className={cn(
                'inline-flex items-start gap-2.5 select-none',
                opt.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
              )}
            >
              <input
                type="radio"
                name={groupName}
                value={opt.value}
                checked={checked}
                disabled={opt.disabled}
                onChange={() => onChange(opt.value)}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  'mt-0.5 h-4 w-4 rounded-full border flex items-center justify-center shrink-0 transition-all',
                  'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--ui-ring)]',
                  checked
                    ? 'border-[var(--ui-primary)] border-[5px] bg-white'
                    : 'border-[var(--ui-border-strong)] bg-[var(--ui-surface)]'
                )}
              />
              <span className="flex flex-col">
                <span className="text-sm font-medium text-[var(--ui-text)] leading-tight">
                  {opt.label}
                </span>
                {opt.description && (
                  <span className="text-xs text-[var(--ui-text-muted)] mt-0.5">
                    {opt.description}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/* ==========================================================================
   SegmentedControl
   ========================================================================== */
export interface SegmentedOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

export interface SegmentedControlProps {
  options: SegmentedOption[];
  value: string;
  onChange: (value: string) => void;
  size?: 'sm' | 'md';
  className?: string;
}

export function SegmentedControl({
  options,
  value,
  onChange,
  size = 'md',
  className,
}: SegmentedControlProps) {
  return (
    <div
      role="tablist"
      className={cn(
        'inline-flex items-center p-1 bg-[var(--ui-surface-subtle)] border border-[var(--ui-border)] rounded-[var(--ui-radius-md)] gap-1',
        className
      )}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              'inline-flex items-center justify-center gap-1.5 font-medium whitespace-nowrap shrink-0 rounded-[var(--ui-radius-sm)] transition-all duration-150',
              'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--ui-ring)]',
              size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-xs',
              active
                ? 'bg-[var(--ui-surface)] text-[var(--ui-text)] shadow-[var(--ui-shadow-sm)]'
                : 'text-[var(--ui-text-muted)] hover:text-[var(--ui-text)]'
            )}
          >
            {opt.icon && <span className="shrink-0">{opt.icon}</span>}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
