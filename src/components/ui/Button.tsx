import React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "glass";
  size?: "sm" | "md" | "lg";
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  isLoading?: boolean;
}

const variantClasses = {
  primary:
    "bg-neon-cyan text-black font-semibold hover:bg-[#38f8ff] shadow-neon-cyan hover:shadow-[0_0_25px_rgba(0,240,255,0.7)] active:scale-[0.98]",
  secondary:
    "bg-neon-purple text-white font-semibold hover:bg-[#e879f9] shadow-neon-purple hover:shadow-[0_0_25px_rgba(217,70,239,0.7)] active:scale-[0.98]",
  outline:
    "border border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/10 hover:border-neon-cyan shadow-[0_0_12px_rgba(0,240,255,0.2)] active:scale-[0.98]",
  ghost:
    "text-gray-300 hover:text-white hover:bg-white/5 active:scale-[0.98]",
  glass:
    "glass-card-interactive text-white hover:border-neon-cyan/60 hover:text-neon-cyan active:scale-[0.98]",
};

const sizeClasses = {
  sm: "h-9 px-3.5 text-xs rounded-lg gap-1.5",
  md: "h-11 px-5 text-sm rounded-xl gap-2",
  lg: "h-13 px-7 text-base rounded-xl gap-2.5",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      iconLeft,
      iconRight,
      isLoading,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          "inline-flex items-center justify-center font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 select-none cursor-pointer",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {isLoading ? (
          <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : (
          iconLeft
        )}
        {children}
        {!isLoading && iconRight}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;

