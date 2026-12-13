import React from 'react';
import type { ComponentColor } from './Button';
export interface ProgressProps {
    value: number;
    max?: number;
    label?: string;
    showValue?: boolean;
    color?: ComponentColor;
    size?: 'sm' | 'md';
    className?: string;
}
export declare function Progress({ value, max, label, showValue, color, size, className, }: ProgressProps): React.JSX.Element;
export declare function Skeleton({ className }: {
    className?: string;
}): React.JSX.Element;
export interface AvatarProps {
    src?: string;
    alt: string;
    initials?: string;
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}
export declare function Avatar({ src, alt, initials, size, className }: AvatarProps): React.JSX.Element;
export declare function AvatarGroup({ children, className }: {
    children: React.ReactNode;
    className?: string;
}): React.JSX.Element;
export interface EmptyStateProps {
    icon?: React.ReactNode;
    title: string;
    description?: string;
    action?: React.ReactNode;
    className?: string;
}
export declare function EmptyState({ icon, title, description, action, className, }: EmptyStateProps): React.JSX.Element;
export type ToastType = 'info' | 'success' | 'warning' | 'danger';
export interface ToastInput {
    title: string;
    description?: string;
    type?: ToastType;
    durationMs?: number;
}
interface ToastContextValue {
    toast: (input: ToastInput) => void;
}
export declare function ToastProvider({ children }: {
    children: React.ReactNode;
}): React.JSX.Element;
export declare function useToast(): ToastContextValue;
export {};
//# sourceMappingURL=Feedback.d.ts.map