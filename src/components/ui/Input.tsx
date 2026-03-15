import React, { InputHTMLAttributes, forwardRef } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    icon?: React.ReactNode;
    error?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ className, type = 'text', icon, error, ...props }, ref) => {
        return (
            <div className="relative flex items-center w-full">
                {icon && (
                    <div className="absolute left-3 text-slate-500 pointer-events-none">
                        {icon}
                    </div>
                )}
                <input
                    type={type}
                    className={cn(
                        "flex h-10 w-full rounded-lg border border-ms-border bg-ms-app/50 px-4 py-2 text-sm text-ms-text placeholder:text-ms-text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ms-primary/50 disabled:cursor-not-allowed disabled:opacity-50 transition-all",
                        icon && "pl-11",
                        error && "border-ms-error focus-visible:ring-ms-error/50",
                        className
                    )}
                    ref={ref}
                    {...props}
                />
            </div>
        );
    }
);
Input.displayName = 'Input';
