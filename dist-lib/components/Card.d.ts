import React from 'react';
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    padding?: 'none' | 'sm' | 'md' | 'lg';
    interactive?: boolean;
}
export declare function Card({ padding, interactive, className, children, ...props }: CardProps): React.JSX.Element;
export declare function CardHeader({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
export declare function CardTitle({ className, children, ...props }: React.HTMLAttributes<HTMLHeadingElement>): React.JSX.Element;
export declare function CardDescription({ className, children, ...props }: React.HTMLAttributes<HTMLParagraphElement>): React.JSX.Element;
export declare function CardContent({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
export declare function CardFooter({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
export interface StatCardProps {
    label: string;
    value: string;
    delta?: string;
    deltaTrend?: 'up' | 'down' | 'neutral';
    context?: string;
    className?: string;
}
export declare function StatCard({ label, value, delta, deltaTrend, context, className, }: StatCardProps): React.JSX.Element;
//# sourceMappingURL=Card.d.ts.map