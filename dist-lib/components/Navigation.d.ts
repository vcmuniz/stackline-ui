import React from 'react';
export interface TabItem {
    id: string;
    label: string;
    icon?: React.ReactNode;
    content: React.ReactNode;
    disabled?: boolean;
}
export interface TabsProps {
    items: TabItem[];
    defaultTab?: string;
    activeTab?: string;
    onChange?: (id: string) => void;
    variant?: 'line' | 'segmented';
    className?: string;
}
export declare function Tabs({ items, defaultTab, activeTab: controlledTab, onChange, variant, className, }: TabsProps): React.JSX.Element;
export interface AccordionItem {
    id: string;
    title: string;
    content: React.ReactNode;
}
export interface AccordionProps {
    items: AccordionItem[];
    allowMultiple?: boolean;
    defaultOpenIds?: string[];
    className?: string;
}
export declare function Accordion({ items, allowMultiple, defaultOpenIds, className, }: AccordionProps): React.JSX.Element;
export interface BreadcrumbItem {
    label: string;
    href?: string;
    onClick?: () => void;
}
export interface BreadcrumbProps {
    items: BreadcrumbItem[];
    className?: string;
}
export declare function Breadcrumb({ items, className }: BreadcrumbProps): React.JSX.Element;
export interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    className?: string;
}
export declare function Pagination({ currentPage, totalPages, onPageChange, className, }: PaginationProps): React.JSX.Element | null;
//# sourceMappingURL=Navigation.d.ts.map