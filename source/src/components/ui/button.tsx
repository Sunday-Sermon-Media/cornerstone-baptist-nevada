import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-medium tracking-tight transition-[background-color,box-shadow,transform,color] duration-150 ease-out active:not-disabled:scale-[0.96] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy",
  {
    variants: {
      variant: {
        primary: "bg-navy text-cream hover:bg-navy-deep",
        secondary:
          "bg-cream text-navy shadow-[0_0_0_1px_color-mix(in_oklab,var(--color-navy)_16%,transparent)] hover:bg-paper",
        ghost: "text-cream hover:bg-cream/10",
        outline:
          "bg-transparent text-navy shadow-[0_0_0_1px_color-mix(in_oklab,var(--color-navy)_18%,transparent)] hover:bg-navy/5",
        cream:
          "bg-cream text-navy hover:bg-paper",
      },
      size: {
        sm: "h-9 rounded-md px-3.5 text-sm",
        default: "h-11 rounded-lg px-5 text-sm",
        lg: "h-12 rounded-xl px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export function Button({
  className,
  variant,
  size,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & { children: ReactNode }) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </button>
  );
}

export { buttonVariants };
