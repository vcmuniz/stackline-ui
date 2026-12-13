import React from 'react';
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
export declare const Input: React.ForwardRefExoticComponent<InputProps & React.RefAttributes<HTMLInputElement>>;
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    helperText?: string;
    errorText?: string;
    status?: ValidationStatus;
    containerClassName?: string;
}
export declare const Textarea: React.ForwardRefExoticComponent<TextareaProps & React.RefAttributes<HTMLTextAreaElement>>;
//# sourceMappingURL=Input.d.ts.map