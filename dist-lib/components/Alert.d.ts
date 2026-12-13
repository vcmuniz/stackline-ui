import React from 'react';
export type AlertType = 'info' | 'success' | 'warning' | 'danger';
export interface AlertProps {
    type?: AlertType;
    title?: string;
    description?: React.ReactNode;
    action?: React.ReactNode;
    closable?: boolean;
    onClose?: () => void;
    className?: string;
}
export declare function Alert({ type, title, description, action, closable, onClose, className, }: AlertProps): React.JSX.Element;
//# sourceMappingURL=Alert.d.ts.map