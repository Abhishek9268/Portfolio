import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from './Card';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-yellow-400 disabled:pointer-events-none disabled:opacity-50 h-10 px-6 py-2";
    
    const variants = {
      primary: "bg-yellow-400 text-black hover:bg-yellow-500 shadow-[0_0_15px_rgba(250,204,21,0.5)]",
      outline: "border border-yellow-400/50 text-yellow-400 hover:bg-yellow-400/10",
      ghost: "hover:bg-white/10 hover:text-white"
    };

    return (
      <button ref={ref} className={cn(baseStyles, variants[variant], className)} {...props} />
    );
  }
);
Button.displayName = 'Button';
