import React, { ButtonHTMLAttributes, forwardRef } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Loader2 } from 'lucide-react';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
    size?: 'sm' | 'default' | 'lg' | 'icon';
    isLoading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'default', isLoading = false, leftIcon, rightIcon, children, disabled, ...props }, ref) => {
        return (
            <button
                ref={ref}
                disabled={disabled || isLoading}
                className={cn(
                    'inline-flex items-center justify-center whitespace-nowrap rounded-ms text-[11px] font-black uppercase tracking-[0.15em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ms-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 active:scale-[0.98] select-none',
                    {
                        'bg-gradient-to-tr from-ms-primary to-ms-secondary text-white hover:shadow-xl hover:shadow-ms-primary/30 border border-white/10': variant === 'primary',
                        'bg-ms-secondary text-white hover:opacity-90 shadow-lg shadow-ms-secondary/20': variant === 'secondary',
                        'border border-ms-border bg-white/5 hover:bg-white/10 text-ms-text-secondary hover:text-ms-text backdrop-blur-sm': variant === 'outline',
                        'hover:bg-white/5 hover:text-ms-text text-ms-text-secondary': variant === 'ghost',
                        'bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20': variant === 'danger',
                        'h-11 px-8 py-2': size === 'default',
                        'h-9 rounded-lg px-4 text-[10px]': size === 'sm',
                        'h-14 rounded-2xl px-12 text-sm': size === 'lg',
                        'h-11 w-11 p-0': size === 'icon',
                    },
                    className
                )}
                {...props}
            >
                {isLoading && <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />}
                {!isLoading && leftIcon && <span className="mr-2 opacity-80">{leftIcon}</span>}
                <span className="relative z-10">{children}</span>
                {!isLoading && rightIcon && <span className="ml-2 opacity-80">{rightIcon}</span>}
            </button>
        );
    }
);
Button.displayName = 'Button';
