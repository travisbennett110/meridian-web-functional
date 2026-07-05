import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-mono text-xs font-bold uppercase tracking-[0.18em] transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        ink: "border-2 border-ink bg-ink text-paper hover:-translate-y-0.5 hover:border-royal hover:bg-royal",
        butter:
          "border-2 border-ink bg-butter text-ink shadow-[4px_4px_0_0_var(--color-ink)] hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--color-ink)]",
        paper:
          "border-2 border-ink bg-paper text-ink hover:-translate-y-0.5 hover:bg-butter",
        ghost: "text-ink/70 hover:text-ink",
      },
      size: {
        default: "h-11 px-6",
        lg: "h-13 px-8",
        sm: "h-9 px-4",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "ink",
      size: "default",
    },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
