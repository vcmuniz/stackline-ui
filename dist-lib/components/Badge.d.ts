import React from 'react';
import type { ComponentColor } from './Button';
export interface BadgeProps {
    children: React.ReactNode;
    color?: ComponentColor;
    variant?: 'soft' | 'solid' | 'outline';
    icon?: React.ReactNode;
    onRemove?: () => void;
    className?: string;
}
export declare function Badge({ children, color, variant, icon, onRemove, className, }: BadgeProps): React.JSX.Element;
export interface StatusIndicatorProps {
    status: 'success' | 'warning' | 'danger' | 'info' | 'neutral';
    label: string;
    className?: string;
}
export declare function StatusIndicator({ status, label, className }: StatusIndicatorProps): React.JSX.Element;
//# sourceMappingURL=Badge.d.ts.map