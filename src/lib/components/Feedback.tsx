import React, { createContext, useCallback, useContext, useState } from 'react';
import { AlertCircle, CheckCircle2, FolderOpen, Info, TriangleAlert, X } from 'lucide-react';
import { cn } from '../utils/cn';
import type { ComponentColor } from './Button';

/* ==========================================================================
   Progress
   ========================================================================== */
export interface ProgressProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  color?: ComponentColor;
  size?: 'sm' | 'md';
  className?: string;
}

export function Progress({
  value,
  max = 100,
  label,
  showValue = false,
  color = 'primary',
  size = 'md',
  className,
}: ProgressProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  const fillColor =
    color === 'primary'
      ? 'var(--ui-primary)'
      : ['success', 'warning', 'danger', 'info'].includes(color)
      ? `var(--ui-${color})`
      : color === 'neutral'
      ? 'var(--ui-text)'
      : color;

  return (
    <div className={cn('w-full flex flex-col gap-1.5', className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between text-xs">
          {label && <span className="font-medium text-[var(--ui-text-secondary)]">{label}</span>}
          {showValue && (
            <span className="font-mono tabular-nums text-[var(--ui-text-muted)]">
              {Math.round(pct)}%
            </span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={Math.round(pct)}
        aria-valuemin={0}
        aria-valuemax={100}
        className={cn(
          'w-full bg-[var(--ui-surface-subtle)] rounded-full overflow-hidden',
          size === 'sm' ? 'h-1.5' : 'h-2.5'
        )}
      >
        <div
          style={{ width: `${pct}%`, backgroundColor: fillColor }}
          className="h-full rounded-full transition-all duration-300 ease-out"
        />
      </div>
    </div>
  );
}

/* ==========================================================================
   Skeleton
   ========================================================================== */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-pulse bg-[var(--ui-surface-subtle)] rounded-[var(--ui-radius-sm)]',
        className
      )}
    />
  );
}

/* ==========================================================================
   Avatar & AvatarGroup
   ========================================================================== */
export interface AvatarProps {
  src?: string;
  alt: string;
  initials?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const AVATAR_SIZES = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
};

export function Avatar({ src, alt, initials, size = 'md', className }: AvatarProps) {
  const [failed, setFailed] = useState(false);

  const fallbackText =
    initials ||
    alt
      .split(' ')
      .slice(0, 2)
      .map((n) => n[0])
      .join('')
      .toUpperCase();

  return (
    <span
      className={cn(
        'inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 bg-[var(--ui-primary-soft)] text-[var(--ui-primary)] font-semibold border border-[var(--ui-border)]',
        AVATAR_SIZES[size],
        className
      )}
    >
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span aria-label={alt}>{fallbackText}</span>
      )}
    </span>
  );
}

export function AvatarGroup({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('flex items-center -space-x-2 [&>*]:ring-2 [&>*]:ring-[var(--ui-surface)]', className)}>
      {children}
    </div>
  );
}

/* ==========================================================================
   EmptyState
   ========================================================================== */
export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center py-8 px-4 max-w-md mx-auto',
        className
      )}
    >
      <div className="h-11 w-11 rounded-[var(--ui-radius-lg)] bg-[var(--ui-surface-subtle)] border border-[var(--ui-border)] flex items-center justify-center text-[var(--ui-text-muted)] mb-3">
        {icon || <FolderOpen className="h-5 w-5" aria-hidden="true" />}
      </div>
      <h4 className="text-sm font-semibold text-[var(--ui-text)]">{title}</h4>
      {description && (
        <p className="text-xs text-[var(--ui-text-muted)] mt-1 leading-relaxed">
          {description}
        </p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

/* ==========================================================================
   ToastProvider & useToast
   ========================================================================== */
export type ToastType = 'info' | 'success' | 'warning' | 'danger';

export interface ToastInput {
  title: string;
  description?: string;
  type?: ToastType;
  durationMs?: number;
}

interface ToastRecord extends ToastInput {
  id: string;
}

interface ToastContextValue {
  toast: (input: ToastInput) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastRecord[]>([]);

  const dismiss = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback(
    ({ durationMs = 4000, type = 'info', ...rest }: ToastInput) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setItems((prev) => [...prev.slice(-3), { id, type, ...rest }]);
      setTimeout(() => dismiss(id), durationMs);
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 w-full max-w-sm pointer-events-none px-4 sm:px-0"
      >
        {items.map((item) => {
          const Icon =
            item.type === 'success'
              ? CheckCircle2
              : item.type === 'warning'
              ? TriangleAlert
              : item.type === 'danger'
              ? AlertCircle
              : Info;
          const iconCls =
            item.type === 'success'
              ? 'text-[var(--ui-success-text)]'
              : item.type === 'warning'
              ? 'text-[var(--ui-warning-text)]'
              : item.type === 'danger'
              ? 'text-[var(--ui-danger-text)]'
              : 'text-[var(--ui-info-text)]';

          return (
            <div
              key={item.id}
              role="status"
              className="pointer-events-auto flex items-start gap-3 p-3.5 bg-[var(--ui-surface-elevated)] border border-[var(--ui-border)] rounded-[var(--ui-radius-lg)] shadow-[var(--ui-shadow-md)]"
            >
              <Icon className={cn('h-4 w-4 shrink-0 mt-0.5', iconCls)} aria-hidden="true" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-[var(--ui-text)]">{item.title}</div>
                {item.description && (
                  <div className="text-xs text-[var(--ui-text-muted)] mt-0.5">
                    {item.description}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismiss(item.id)}
                aria-label="Fechar notificação"
                className="p-1 rounded text-[var(--ui-text-muted)] hover:text-[var(--ui-text)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast deve ser usado dentro de um ToastProvider');
  }
  return ctx;
}
