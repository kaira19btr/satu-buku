import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const gradientButtonVariants = cva(
  [
    'gradient-button',
    'inline-flex items-center justify-center gap-2',
    'rounded-[11px] min-h-[44px] px-5 py-2.5',
    'text-[13.5px] leading-[18px] font-bold text-white whitespace-nowrap shrink-0',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]/70',
    'disabled:pointer-events-none disabled:opacity-65 active:scale-[0.98]',
  ],
  {
    variants: {
      variant: {
        default: '',
        variant: 'gradient-button-variant',
        secondary: 'gradient-button-secondary',
        emerald: 'gradient-button-emerald',
        amber: 'gradient-button-amber',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface GradientButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof gradientButtonVariants> {
  asChild?: boolean;
}

const GradientButton = React.forwardRef<HTMLButtonElement, GradientButtonProps>(
  ({ className, variant, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(gradientButtonVariants({ variant, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
GradientButton.displayName = 'GradientButton';

export { GradientButton, gradientButtonVariants };
