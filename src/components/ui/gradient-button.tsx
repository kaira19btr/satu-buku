"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const gradientButtonVariants = cva(
  [
    "gradient-button",
    "inline-flex items-center justify-center gap-2",
    "rounded-[11px] font-sans font-bold whitespace-nowrap",
    "transition-transform duration-150 active:scale-[0.98]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] focus-visible:ring-offset-2",
    "disabled:pointer-events-none disabled:opacity-45",
  ],
  {
    variants: {
      variant: {
        default: "text-[#E2EEFF]",
        variant: "gradient-button-variant text-[#FEF08A]",
        secondary: "gradient-button-secondary text-[#E2EEFF]",
        teal: "gradient-button-teal text-[#E2FFFB]",
        emerald: "gradient-button-emerald text-[#ECFDF5]",
        amber: "gradient-button-amber text-[#FEF3C7]",
        danger: "gradient-button-danger text-[#FEE2E2]",
        sidebar: "gradient-button-sidebar text-[#E2EEFF]",
      },
      size: {
        default: "min-w-[132px] px-7 py-3.5 text-sm leading-[19px]",
        md: "px-4 py-2.5 text-xs sm:text-sm leading-tight",
        sm: "px-3.5 py-2 text-xs leading-tight",
        xs: "px-2.5 py-1.5 text-[11px] leading-tight rounded-[9px]",
        icon: "w-9 h-9 p-0 shrink-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface GradientButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof gradientButtonVariants> {
  asChild?: boolean
}

const GradientButton = React.forwardRef<HTMLButtonElement, GradientButtonProps>(
  ({ className, variant, size, asChild = false, type = "button", ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        type={asChild ? undefined : type}
        className={cn(gradientButtonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
GradientButton.displayName = "GradientButton"

export { GradientButton, gradientButtonVariants }
