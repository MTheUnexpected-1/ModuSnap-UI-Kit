import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'success';
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
    return (
        <div
            className={cn(
                "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest transition-colors focus:outline-none focus:ring-2 focus:ring-ms-primary focus:ring-offset-2",
                {
                    "border-transparent bg-ms-primary text-ms-text shadow-sm": variant === "default",
                    "border-transparent bg-ms-app text-ms-text-secondary hover:text-ms-text": variant === "secondary",
                    "border-transparent bg-ms-error/10 text-ms-error hover:bg-ms-error/20": variant === "destructive",
                    "border-transparent bg-ms-success/10 text-ms-success hover:bg-ms-success/20": variant === "success",
                    "text-ms-text-secondary border-ms-border": variant === "outline",
                },
                className
            )}
            {...props}
        />
    )
}
