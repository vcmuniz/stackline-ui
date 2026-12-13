import React from 'react';
import type { ComponentSize } from './Button';
export interface SelectOption {
    value: string;
    label: string;
    description?: string;
    disabled?: boolean;
}
export interface SelectProps {
    options: SelectOption[];
    value?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    label?: string;
    helperText?: string;
    errorText?: string;
    searchable?: boolean;
    clearable?: boolean;
    disabled?: boolean;
    size?: ComponentSize;
    className?: string;
}
export declare function Select({ options, value, onChange, placeholder, label, helperText, errorText, searchable, clearable, disabled, size, className, }: SelectProps): React.JSX.Element;
//# sourceMappingURL=Select.d.ts.map