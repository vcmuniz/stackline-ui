import React from 'react';
import { AlertCircle, CheckCircle2, Info, TriangleAlert, X } from 'lucide-react';
import { cn } from '../utils/cn';
import type { ComponentColor } from './Button';

export interface BadgeProps {
  children: React.ReactNode;
  color?: ComponentColor;
  variant?: 'soft' | 'solid' | 'outline';
  icon?: React.ReactNode;
  onRemove?: () => void;
  className?: string;
}

export function Badge({
  children,
  color = 'neutral',
  variant = 'soft',
  icon,
  onRemove,
  className,
}: BadgeProps) {
  const isSemantic = ['primary', 'success', 'warning', 'danger', 'info'].includes(color);
  const isNeutral = color === 'neutral';

  let style: React.CSSProperties | undefined;
  let colorClasses = '';

  if (isNeutral) {
    if (variant === 'solid') {
      colorClasses = 'bg-[var(--ui-text)] text-[var(--ui-bg)] border-transparent';
    } else if (variant === 'outline') {
      colorClasses = 'bg-transparent text-[var(--ui-text-secondary)] border-[var(--ui-border-strong)]';
    } else {
      colorClasses = 'bg-[var(--ui-surface-subtle)] text-[var(--ui-text-secondary)] border-transparent';
    }
  } else if (isSemantic) {
    const baseVar = color === 'primary' ? 'var(--ui-primary)' : `var(--ui-${color})`;
    const softVar = color === 'primary' ? 'var(--ui-primary-soft)' : `var(--ui-${color}-soft)`;
    const textVar = color === 'primary' ? 'var(--ui-primary)' : `var(--ui-${color}-text)`;
    style = {
      '--badge-base': baseVar,
      '--badge-soft': softVar,
      '--badge-text': textVar,
    } as React.CSSProperties;

    if (variant === 'solid') {
      colorClasses = 'bg-[var(--badge-base)] text-white border-transparent';
    } else if (variant === 'outline') {
      colorClasses = 'bg-transparent text-[var(--badge-text)] border-[var(--badge-base)]';
    } else {
      colorClasses = 'bg-[var(--badge-soft)] text-[var(--badge-text)] border-transparent';
    }
  } else {
    style = { '--badge-custom': color } as React.CSSProperties;
    if (variant === 'solid') {
      colorClasses = 'bg-[var(--badge-custom)] text-white border-transparent';
    } else if (variant === 'outline') {
      colorClasses = 'bg-transparent text-[var(--badge-custom)] border-[var(--badge-custom)]';
    } else {
      colorClasses =
        'bg-[color-mix(in_srgb,var(--badge-custom)_14%,transparent)] text-[var(--badge-custom)] border-transparent';
    }
  }

  return (
    <span
      style={style}
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium border rounded-[var(--ui-radius-sm)] whitespace-nowrap shrink-0',
        colorClasses,
        className
      )}
    >
      {icon && <span className="shrink-0 inline-flex items-center">{icon}</span>}
      <span>{children}</span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label="Remover item"
          className="ml-0.5 p-0.5 rounded hover:bg-black/10 dark:hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[var(--ui-ring)]"
        >
          <X className="h-3 w-3" aria-hidden="true" />
        </button>
      )}
    </span>
  );
}

/* ==========================================================================
   StatusIndicator — Semântica acessível (sempre ícone + texto, nunca só cor)
   ========================================================================== */
export interface StatusIndicatorProps {
  status: 'success' | 'warning' | 'danger' | 'info' | 'neutral';
  label: string;
  className?: string;
}

const STATUS_MAP = {
  success: { Icon: CheckCircle2, cls: 'text-[var(--ui-success-text)]' },
  warning: { Icon: TriangleAlert, cls: 'text-[var(--ui-warning-text)]' },
  danger: { Icon: AlertCircle, cls: 'text-[var(--ui-danger-text)]' },
  info: { Icon: Info, cls: 'text-[var(--ui-info-text)]' },
  neutral: { Icon: Info, cls: 'text-[var(--ui-text-muted)]' },
};

export function StatusIndicator({ status, label, className }: StatusIndicatorProps) {
  const { Icon, cls } = STATUS_MAP[status];
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap', cls, className)}>
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
