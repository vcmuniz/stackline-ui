import React from 'react';
export interface TableColumn<T> {
    key: string;
    title: string;
    align?: 'left' | 'right' | 'center';
    sortable?: boolean;
    width?: string;
    render?: (row: T) => React.ReactNode;
    sortValue?: (row: T) => string | number;
}
export interface DataTableProps<T extends {
    id: string;
}> {
    columns: TableColumn<T>[];
    data: T[];
    loading?: boolean;
    searchable?: boolean;
    searchPlaceholder?: string;
    searchKeys?: (keyof T)[];
    selectable?: boolean;
    selectedIds?: string[];
    onSelectionChange?: (ids: string[]) => void;
    onRowClick?: (row: T) => void;
    pageSize?: number;
    emptyTitle?: string;
    emptyDescription?: string;
    emptyAction?: React.ReactNode;
    toolbarExtra?: React.ReactNode;
    className?: string;
}
export declare function DataTable<T extends {
    id: string;
}>({ columns, data, loading, searchable, searchPlaceholder, searchKeys, selectable, selectedIds, onSelectionChange, onRowClick, pageSize, emptyTitle, emptyDescription, emptyAction, toolbarExtra, className, }: DataTableProps<T>): React.JSX.Element;
//# sourceMappingURL=Table.d.ts.map