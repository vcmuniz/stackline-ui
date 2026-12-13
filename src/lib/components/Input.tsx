import React, { forwardRef, useId } from 'react';
import { X } from 'lucide-react';
import { cn } from '../utils/cn';
import type { ComponentSize } from './Button';

export type ValidationStatus = 'default' | 'error' | 'success';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  helperText?: string;
  errorText?: string;
  status?: ValidationStatus;
  size?: ComponentSize;
  leftAddon?: React.ReactNode;
  rightAddon?: React.ReactNode;
  clearable?: boolean;
  onClear?: () => void;
  containerClassName?: string;
}

const INPUT_SIZES: Record<ComponentSize, string> = {
  sm: 'h-8 text-xs px-2.5',
  md: 'h-10 text-sm px-3',
  lg: 'h-11 text-sm px-3.5',
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      helperText,
      errorText,
      status = 'default',
      size = 'md',
      leftAddon,
      rightAddon,
      clearable = false,
      onClear,
      containerClassName,
      className,
      id,
      value,
      required,
      disabled,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    const messageId = `${inputId}-msg`;
    const activeStatus: ValidationStatus = errorText ? 'error' : status;
    const hasValue = value !== undefined && value !== null && String(value).length > 0;

    const borderStyle =
      activeStatus === 'error'
        ? 'border-[var(--ui-danger)] focus-within:ring-2 focus-within:ring-[var(--ui-danger-soft)]'
        : activeStatus === 'success'
        ? 'border-[var(--ui-success)] focus-within:ring-2 focus-within:ring-[var(--ui-success-soft)]'
        : 'border-[var(--ui-border-strong)] hover:border-[var(--ui-text-muted)] focus-within:border-[var(--ui-primary)] focus-within:ring-2 focus-within:ring-[var(--ui-primary-soft)]';

    return (
      <div className={cn('flex flex-col gap-1.5 w-full', containerClassName)}>
        {label && (
          <label
            htmlFor={inputId}
            className="text-xs font-medium text-[var(--ui-text-secondary)] flex items-center gap-1"
          >
            <span>{label}</span>
            {required && (
              <span className="text-[var(--ui-danger)]" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}

        <div
          className={cn(
            'flex items-center w-full bg-[var(--ui-surface)] border rounded-[var(--ui-radius-md)] transition-all duration-150',
            borderStyle,
            disabled && 'opacity-55 bg-[var(--ui-surface-subtle)] cursor-not-allowed'
          )}
        >
          {leftAddon && (
            <span className="pl-3 text-[var(--ui-text-muted)] shrink-0 inline-flex items-center">
              {leftAddon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            value={value}
            disabled={disabled}
            required={required}
            aria-invalid={activeStatus === 'error' || undefined}
            aria-describedby={errorText || helperText ? messageId : undefined}
            className={cn(
              'w-full bg-transparent text-[var(--ui-text)] placeholder:text-[var(--ui-text-muted)] focus:outline-none disabled:cursor-not-allowed',
              INPUT_SIZES[size],
              Boolean(leftAddon) && 'pl-2',
              Boolean(rightAddon || (clearable && hasValue)) && 'pr-2',
              className
            )}
            {...props}
          />

          {clearable && hasValue && !disabled && (
            <button
              type="button"
              onClick={onClear}
              aria-label="Limpar campo"
              className="p-1 mr-1.5 rounded text-[var(--ui-text-muted)] hover:text-[var(--ui-text)] hover:bg-[var(--ui-surface-subtle)] focus-visible:outline-2 focus-visible:outline-[var(--ui-ring)]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}

          {rightAddon && (
            <span className="pr-3 text-[var(--ui-text-muted)] shrink-0 inline-flex items-center">
              {rightAddon}
            </span>
          )}
        </div>

        {(errorText || helperText) && (
          <p
            id={messageId}
            className={cn(
              'text-xs',
              activeStatus === 'error'
                ? 'text-[var(--ui-danger-text)]'
                : activeStatus === 'success'
                ? 'text-[var(--ui-success-text)]'
                : 'text-[var(--ui-text-muted)]'
            )}
          >
            {errorText || helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  errorText?: string;
  status?: ValidationStatus;
  containerClassName?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      helperText,
      errorText,
      status = 'default',
      containerClassName,
      className,
      id,
      required,
      disabled,
      rows = 4,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const areaId = id || generatedId;
    const messageId = `${areaId}-msg`;
    const activeStatus: ValidationStatus = errorText ? 'error' : status;

    const borderStyle =
      activeStatus === 'error'
        ? 'border-[var(--ui-danger)] focus:ring-2 focus:ring-[var(--ui-danger-soft)]'
        : activeStatus === 'success'
        ? 'border-[var(--ui-success)] focus:ring-2 focus:ring-[var(--ui-success-soft)]'
        : 'border-[var(--ui-border-strong)] hover:border-[var(--ui-text-muted)] focus:border-[var(--ui-primary)] focus:ring-2 focus:ring-[var(--ui-primary-soft)]';

    return (
      <div className={cn('flex flex-col gap-1.5 w-full', containerClassName)}>
        {label && (
          <label
            htmlFor={areaId}
            className="text-xs font-medium text-[var(--ui-text-secondary)] flex items-center gap-1"
          >
            <span>{label}</span>
            {required && (
              <span className="text-[var(--ui-danger)]" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}

        <textarea
          ref={ref}
          id={areaId}
          rows={rows}
          disabled={disabled}
          required={required}
          aria-invalid={activeStatus === 'error' || undefined}
          aria-describedby={errorText || helperText ? messageId : undefined}
          className={cn(
            'w-full px-3 py-2.5 text-sm bg-[var(--ui-surface)] text-[var(--ui-text)] placeholder:text-[var(--ui-text-muted)]',
            'border rounded-[var(--ui-radius-md)] transition-all duration-150 focus:outline-none disabled:opacity-55 disabled:cursor-not-allowed',
            borderStyle,
            className
          )}
          {...props}
        />

        {(errorText || helperText) && (
          <p
            id={messageId}
            className={cn(
              'text-xs',
              activeStatus === 'error'
                ? 'text-[var(--ui-danger-text)]'
                : 'text-[var(--ui-text-muted)]'
            )}
          >
            {errorText || helperText}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
