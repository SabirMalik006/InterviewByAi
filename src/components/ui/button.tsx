import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium ring-offset-background transition-all duration-200 ease-in-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "bg-[#1e40af] text-white hover:bg-[#1e3a8a] hover:shadow-lg shadow-md",
        destructive:
          "bg-error text-error-foreground hover:bg-[#b91c1c] hover:shadow-lg shadow-md",
        outline:
          "border-2 border-input bg-surface hover:bg-surface-elevated hover:border-primary/50 hover:shadow-md transition-all",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[#334155] hover:shadow-lg shadow-md",
        ghost: "hover:bg-surface-elevated hover:text-foreground transition-colors",
        link: "text-primary underline-offset-4 hover:underline hover:text-[#1e3a8a] transition-colors",
        success: "bg-success text-success-foreground hover:bg-[#059669] hover:shadow-lg shadow-md",
        warning: "bg-warning text-warning-foreground hover:bg-[#d97706] hover:shadow-lg shadow-md",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-full px-3",
        lg: "h-11 rounded-full px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }

