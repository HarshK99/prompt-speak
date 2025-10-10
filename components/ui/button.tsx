// components/ui/button.tsx
import React from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "default" | "sm" | "lg" | "icon";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLElement> {
  variant?: Variant;
  size?: Size;
  /**
   * Render the Button as a different element/component.
   * Example: <Button as="a" href="/x">...</Button>
   */
  as?: React.ElementType;
}

/**
 * Dependency-free Button with Tailwind variants and sizes.
 */
export const Button = React.forwardRef<HTMLElement, ButtonProps>(
  ({ variant = "primary", size = "default", className = "", as, children, ...props }, ref) => {
    const Comp: React.ElementType = as ?? "button";

    // base styles
    const base = "inline-flex items-center justify-center rounded-md font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2";

    // variant styles
    const variantStyles: Record<Variant, string> = {
      primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 disabled:bg-blue-300",
      secondary: "bg-gray-100 text-gray-800 border border-gray-300 hover:bg-gray-200 disabled:opacity-60",
      ghost: "bg-transparent text-gray-700 hover:bg-gray-100",
      outline: "bg-white text-gray-800 border border-gray-300 hover:shadow-sm",
    };

    // size styles
    const sizeStyles: Record<Size, string> = {
      default: "px-4 py-2 min-h-9",
      sm: "px-3 py-1.5 min-h-8 text-sm",
      lg: "px-6 py-3 min-h-10 text-base",
      icon: "h-9 w-9 p-0",
    };

    const combined = cn(base, variantStyles[variant], sizeStyles[size], className);

    return (
      <Comp ref={ref as any} className={combined} {...(props as any)}>
        {children}
      </Comp>
    );
  }
);

Button.displayName = "Button";
export default Button;
