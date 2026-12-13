import React from 'react';
export interface ModalProps {
    open: boolean;
    onClose: () => void;
    title: string;
    description?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    children: React.ReactNode;
    footer?: React.ReactNode;
}
export declare function Modal({ open, onClose, title, description, size, children, footer, }: ModalProps): React.JSX.Element | null;
export interface DrawerProps {
    open: boolean;
    onClose: () => void;
    title: string;
    description?: string;
    side?: 'right' | 'left';
    size?: 'sm' | 'md' | 'lg';
    children: React.ReactNode;
    footer?: React.ReactNode;
}
export declare function Drawer({ open, onClose, title, description, side, size, children, footer, }: DrawerProps): React.JSX.Element | null;
export interface TooltipProps {
    content: string;
    children: React.ReactElement;
    position?: 'top' | 'bottom';
}
export declare function Tooltip({ content, children, position }: TooltipProps): React.JSX.Element;
export interface DropdownItem {
    id: string;
    label: string;
    icon?: React.ReactNode;
    shortcut?: string;
    danger?: boolean;
    disabled?: boolean;
    onSelect: () => void;
}
export interface DropdownMenuProps {
    trigger: React.ReactNode;
    items: DropdownItem[];
    align?: 'left' | 'right';
}
export declare function DropdownMenu({ trigger, items, align }: DropdownMenuProps): React.JSX.Element;
//# sourceMappingURL=Overlay.d.ts.map