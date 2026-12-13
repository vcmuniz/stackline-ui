import React from 'react';
import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react';
import { cn } from '../utils/cn';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: 'none' | 'sm' | 'md' | 'lg';
  interactive?: boolean;
}

const CARD_PADDING = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6',
};

export function Card({
  padding = 'md',
  interactive = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'bg-[var(--ui-surface)] text-[var(--ui-text)] border border-[var(--ui-border)] rounded-[var(--ui-radius-lg)]',
        interactive &&
          'transition-colors duration-150 hover:border-[var(--ui-border-strong)] cursor-pointer',
        CARD_PADDING[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('flex items-start justify-between gap-4 pb-4', className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn('text-base font-semibold text-[var(--ui-text)] tracking-tight', className)}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn('text-xs text-[var(--ui-text-muted)] mt-0.5', className)} {...props}>
      {children}
    </p>
  );
}

export function CardContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('text-sm text-[var(--ui-text-secondary)]', className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'flex items-center justify-between gap-3 pt-4 mt-4 border-t border-[var(--ui-border)]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/* ==========================================================================
   StatCard — KPI Corporativo com Tabular Numerals
   ========================================================================== */
export interface StatCardProps {
  label: string;
  value: string;
  delta?: string;
  deltaTrend?: 'up' | 'down' | 'neutral';
  context?: string;
  className?: string;
}

export function StatCard({
  label,
  value,
  delta,
  deltaTrend = 'neutral',
  context,
  className,
}: StatCardProps) {
  const TrendIcon =
    deltaTrend === 'up' ? ArrowUpRight : deltaTrend === 'down' ? ArrowDownRight : Minus;
  const trendColor =
    deltaTrend === 'up'
      ? 'text-[var(--ui-success-text)]'
      : deltaTrend === 'down'
      ? 'text-[var(--ui-danger-text)]'
      : 'text-[var(--ui-text-muted)]';

  return (
    <Card padding="md" className={cn('flex flex-col justify-between gap-2', className)}>
      <span className="text-xs font-medium text-[var(--ui-text-muted)]">{label}</span>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-2xl font-semibold text-[var(--ui-text)] font-mono tabular-nums tracking-tight">
          {value}
        </span>
        {delta && (
          <span
            className={cn(
              'inline-flex items-center gap-0.5 text-xs font-medium font-mono tabular-nums shrink-0',
              trendColor
            )}
          >
            <TrendIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{delta}</span>
          </span>
        )}
      </div>
      {context && <span className="text-xs text-[var(--ui-text-muted)]">{context}</span>}
    </Card>
  );
}
