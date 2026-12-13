import React from 'react';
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
export declare const Button: React.ForwardRefExoticComponent<ButtonProps & React.RefAttributes<HTMLButtonElement>>;
export interface ButtonGroupProps {
    children: React.ReactNode;
    className?: string;
}
export declare function ButtonGroup({ children, className }: ButtonGroupProps): React.JSX.Element;
//# sourceMappingURL=Button.d.ts.map