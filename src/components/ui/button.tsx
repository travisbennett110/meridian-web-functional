import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium tracking-tight transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-solar/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-300",
  {
    variants: {
      variant: {
        solar:
          "bg-solar text-ink shadow-[0_0_0_1px_rgba(251,210,126,0.5),0_18px_50px_-12px_rgba(240,169,60,0.55)] hover:bg-solar-bright hover:shadow-[0_0_0_1px_rgba(251,210,126,0.8),0_22px_60px_-10px_rgba(240,169,60,0.7)] hover:-translate-y-0.5 [&_svg]:group-hover:translate-x-0.5",
        outline:
          "border border-line text-parchment hover:border-solar/60 hover:text-solar-bright hover:bg-white/[0.03]",
        ghost: "text-parchment/80 hover:text-parchment hover:bg-white/[0.04]",
      },
      size: {
        default: "h-11 px-6",
        lg: "h-13 px-8 text-[0.95rem]",
        sm: "h-9 px-4 text-xs",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "solar",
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
      className={cn("group", buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
