import React from 'react';
import { AlertCircle, CheckCircle2, Info, TriangleAlert, X } from 'lucide-react';
import { cn } from '../utils/cn';

export type AlertType = 'info' | 'success' | 'warning' | 'danger';

export interface AlertProps {
  type?: AlertType;
  title?: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
  closable?: boolean;
  onClose?: () => void;
  className?: string;
}

const ALERT_STYLES: Record<
  AlertType,
  { Icon: React.ComponentType<{ className?: string }>; bg: string; border: string; iconColor: string }
> = {
  info: {
    Icon: Info,
    bg: 'bg-[var(--ui-info-soft)]',
    border: 'border-[color-mix(in_srgb,var(--ui-info)_35%,transparent)]',
    iconColor: 'text-[var(--ui-info-text)]',
  },
  success: {
    Icon: CheckCircle2,
    bg: 'bg-[var(--ui-success-soft)]',
    border: 'border-[color-mix(in_srgb,var(--ui-success)_35%,transparent)]',
    iconColor: 'text-[var(--ui-success-text)]',
  },
  warning: {
    Icon: TriangleAlert,
    bg: 'bg-[var(--ui-warning-soft)]',
    border: 'border-[color-mix(in_srgb,var(--ui-warning)_35%,transparent)]',
    iconColor: 'text-[var(--ui-warning-text)]',
  },
  danger: {
    Icon: AlertCircle,
    bg: 'bg-[var(--ui-danger-soft)]',
    border: 'border-[color-mix(in_srgb,var(--ui-danger)_35%,transparent)]',
    iconColor: 'text-[var(--ui-danger-text)]',
  },
};

export function Alert({
  type = 'info',
  title,
  description,
  action,
  closable = false,
  onClose,
  className,
}: AlertProps) {
  const { Icon, bg, border, iconColor } = ALERT_STYLES[type];

  return (
    <div
      role={type === 'danger' || type === 'warning' ? 'alert' : 'status'}
      className={cn(
        'flex items-start gap-3 p-4 border rounded-[var(--ui-radius-md)]',
        bg,
        border,
        className
      )}
    >
      <Icon className={cn('h-4 w-4 shrink-0 mt-0.5', iconColor)} aria-hidden="true" />
      <div className="flex-1 min-w-0">
        {title && <div className="text-sm font-semibold text-[var(--ui-text)]">{title}</div>}
        {description && (
          <div className={cn('text-xs text-[var(--ui-text-secondary)]', title && 'mt-1')}>
            {description}
          </div>
        )}
        {action && <div className="mt-3">{action}</div>}
      </div>
      {closable && onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar alerta"
          className="p-1 rounded text-[var(--ui-text-muted)] hover:text-[var(--ui-text)] hover:bg-black/5 dark:hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-[var(--ui-ring)]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
