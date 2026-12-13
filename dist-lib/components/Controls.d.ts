import React from 'react';
import type { ComponentColor } from './Button';
export interface CheckboxProps {
    checked?: boolean;
    indeterminate?: boolean;
    onChange?: (checked: boolean) => void;
    label?: string;
    description?: string;
    disabled?: boolean;
    color?: ComponentColor;
    className?: string;
}
export declare function Checkbox({ checked, indeterminate, onChange, label, description, disabled, color, className, }: CheckboxProps): React.JSX.Element;
export interface SwitchProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label?: string;
    description?: string;
    disabled?: boolean;
    size?: 'sm' | 'md';
    color?: ComponentColor;
    className?: string;
}
export declare function Switch({ checked, onChange, label, description, disabled, size, color, className, }: SwitchProps): React.JSX.Element;
export interface RadioOption {
    value: string;
    label: string;
    description?: string;
    disabled?: boolean;
}
export interface RadioGroupProps {
    options: RadioOption[];
    value: string;
    onChange: (value: string) => void;
    name?: string;
    label?: string;
    orientation?: 'vertical' | 'horizontal';
    className?: string;
}
export declare function RadioGroup({ options, value, onChange, name, label, orientation, className, }: RadioGroupProps): React.JSX.Element;
export interface SegmentedOption {
    value: string;
    label: string;
    icon?: React.ReactNode;
}
export interface SegmentedControlProps {
    options: SegmentedOption[];
    value: string;
    onChange: (value: string) => void;
    size?: 'sm' | 'md';
    className?: string;
}
export declare function SegmentedControl({ options, value, onChange, size, className, }: SegmentedControlProps): React.JSX.Element;
//# sourceMappingURL=Controls.d.ts.map