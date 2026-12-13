import React, { forwardRef } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '../utils/cn';

export type ComponentColor = 'primary' | 'neutral' | 'success' | 'warning' | 'danger' | 'info' | (string & {});
export type ButtonVariant = 'solid' | 'outline' | 'soft' | 'ghost' | 'link';
export type ComponentSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  color?: ComponentColor;
  size?: ComponentSize;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const SIZE_CLASSES: Record<ComponentSize, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-11 px-5 text-sm gap-2',
};

function getColorVars(color: ComponentColor): { isCustom: boolean; style?: React.CSSProperties; token: string } {
  switch (color) {
    case 'primary':
      return { isCustom: false, token: 'primary' };
    case 'success':
      return { isCustom: false, token: 'success' };
    case 'warning':
      return { isCustom: false, token: 'warning' };
    case 'danger':
      return { isCustom: false, token: 'danger' };
    case 'info':
      return { isCustom: false, token: 'info' };
    case 'neutral':
      return { isCustom: false, token: 'neutral' };
    default:
      return {
        isCustom: true,
        token: 'custom',
        style: {
          '--btn-custom': color,
        } as React.CSSProperties,
      };
  }
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'solid',
      color = 'primary',
      size = 'md',
      loading = false,
      disabled,
      leftIcon,
      rightIcon,
      fullWidth = false,
      className,
      children,
      style,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;
    const { isCustom, token, style: customStyle } = getColorVars(color);

    let variantClasses = '';

    if (isCustom) {
      if (variant === 'solid') {
        variantClasses =
          'bg-[var(--btn-custom)] text-white hover:opacity-90 border border-transparent shadow-[var(--ui-shadow-sm)]';
      } else if (variant === 'outline') {
        variantClasses =
          'bg-transparent border border-[var(--btn-custom)] text-[var(--btn-custom)] hover:bg-[color-mix(in_srgb,var(--btn-custom)_10%,transparent)]';
      } else if (variant === 'soft') {
        variantClasses =
          'bg-[color-mix(in_srgb,var(--btn-custom)_12%,transparent)] text-[var(--btn-custom)] border border-transparent hover:bg-[color-mix(in_srgb,var(--btn-custom)_20%,transparent)]';
      } else if (variant === 'ghost') {
        variantClasses =
          'bg-transparent text-[var(--btn-custom)] border border-transparent hover:bg-[color-mix(in_srgb,var(--btn-custom)_10%,transparent)]';
      } else {
        variantClasses =
          'bg-transparent text-[var(--btn-custom)] underline-offset-4 hover:underline border border-transparent px-1';
      }
    } else if (token === 'neutral') {
      if (variant === 'solid') {
        variantClasses =
          'bg-[var(--ui-text)] text-[var(--ui-bg)] hover:opacity-90 border border-transparent shadow-[var(--ui-shadow-sm)]';
      } else if (variant === 'outline') {
        variantClasses =
          'bg-[var(--ui-surface)] text-[var(--ui-text)] border border-[var(--ui-border-strong)] hover:bg-[var(--ui-surface-subtle)]';
      } else if (variant === 'soft') {
        variantClasses =
          'bg-[var(--ui-surface-subtle)] text-[var(--ui-text)] border border-transparent hover:bg-[var(--ui-border)]';
      } else if (variant === 'ghost') {
        variantClasses =
          'bg-transparent text-[var(--ui-text-secondary)] border border-transparent hover:bg-[var(--ui-surface-subtle)] hover:text-[var(--ui-text)]';
      } else {
        variantClasses =
          'bg-transparent text-[var(--ui-text)] underline-offset-4 hover:underline border border-transparent px-1';
      }
    } else if (token === 'primary') {
      if (variant === 'solid') {
        variantClasses =
          'bg-[var(--ui-primary)] text-[var(--ui-primary-foreground)] hover:bg-[var(--ui-primary-hover)] border border-transparent shadow-[var(--ui-shadow-sm)]';
      } else if (variant === 'outline') {
        variantClasses =
          'bg-transparent text-[var(--ui-primary)] border border-[var(--ui-primary)] hover:bg-[var(--ui-primary-soft)]';
      } else if (variant === 'soft') {
        variantClasses =
          'bg-[var(--ui-primary-soft)] text-[var(--ui-primary)] border border-transparent hover:opacity-85';
      } else if (variant === 'ghost') {
        variantClasses =
          'bg-transparent text-[var(--ui-primary)] border border-transparent hover:bg-[var(--ui-primary-soft)]';
      } else {
        variantClasses =
          'bg-transparent text-[var(--ui-primary)] underline-offset-4 hover:underline border border-transparent px-1';
      }
    } else {
      // Semantic tokens: success, warning, danger, info
      const baseVar = `var(--ui-${token})`;
      const softVar = `var(--ui-${token}-soft)`;
      const textVar = `var(--ui-${token}-text)`;
      if (variant === 'solid') {
        variantClasses = `bg-[${baseVar}] text-white hover:opacity-90 border border-transparent shadow-[var(--ui-shadow-sm)]`;
      } else if (variant === 'outline') {
        variantClasses = `bg-transparent text-[${textVar}] border border-[${baseVar}] hover:bg-[${softVar}]`;
      } else if (variant === 'soft') {
        variantClasses = `bg-[${softVar}] text-[${textVar}] border border-transparent hover:opacity-85`;
      } else if (variant === 'ghost') {
        variantClasses = `bg-transparent text-[${textVar}] border border-transparent hover:bg-[${softVar}]`;
      } else {
        variantClasses = `bg-transparent text-[${textVar}] underline-offset-4 hover:underline border border-transparent px-1`;
      }
    }

    // Use explicit CSS variable styles for semantic colors so Tailwind JIT never misses dynamic bracket vars
    const semanticStyle: React.CSSProperties | undefined =
      !isCustom && token !== 'neutral' && token !== 'primary'
        ? ({
            '--btn-sem': `var(--ui-${token})`,
            '--btn-sem-soft': `var(--ui-${token}-soft)`,
            '--btn-sem-text': `var(--ui-${token}-text)`,
          } as React.CSSProperties)
        : undefined;

    if (!isCustom && token !== 'neutral' && token !== 'primary') {
      if (variant === 'solid') {
        variantClasses =
          'bg-[var(--btn-sem)] text-white hover:opacity-90 border border-transparent shadow-[var(--ui-shadow-sm)]';
      } else if (variant === 'outline') {
        variantClasses =
          'bg-transparent text-[var(--btn-sem-text)] border border-[var(--btn-sem)] hover:bg-[var(--btn-sem-soft)]';
      } else if (variant === 'soft') {
        variantClasses =
          'bg-[var(--btn-sem-soft)] text-[var(--btn-sem-text)] border border-transparent hover:opacity-85';
      } else if (variant === 'ghost') {
        variantClasses =
          'bg-transparent text-[var(--btn-sem-text)] border border-transparent hover:bg-[var(--btn-sem-soft)]';
      } else {
        variantClasses =
          'bg-transparent text-[var(--btn-sem-text)] underline-offset-4 hover:underline border border-transparent px-1';
      }
    }

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        style={{ ...customStyle, ...semanticStyle, ...style }}
        className={cn(
          'inline-flex items-center justify-center font-medium whitespace-nowrap shrink-0 select-none',
          'rounded-[var(--ui-radius-md)] transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)]',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-ring)]',
          'disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]',
          SIZE_CLASSES[size],
          variantClasses,
          fullWidth && 'w-full',
          className
        )}
        {...props}
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
        ) : (
          leftIcon && <span className="shrink-0 inline-flex items-center">{leftIcon}</span>
        )}
        {children && <span className="truncate">{children}</span>}
        {!loading && rightIcon && (
          <span className="shrink-0 inline-flex items-center">{rightIcon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export interface ButtonGroupProps {
  children: React.ReactNode;
  className?: string;
}

export function ButtonGroup({ children, className }: ButtonGroupProps) {
  return (
    <div
      role="group"
      className={cn(
        'inline-flex items-center [&>*:not(:first-child)]:rounded-l-none [&>*:not(:last-child)]:rounded-r-none [&>*:not(:first-child)]:-ml-px',
        className
      )}
    >
      {children}
    </div>
  );
}
