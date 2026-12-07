"use client";

import React from "react";
import { type VariantProps } from "class-variance-authority";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type LinkButtonProps = React.ComponentProps<"a"> &
  VariantProps<typeof buttonVariants>;

export function LinkButton({
  variant,
  size,
  className,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <a className={cn(buttonVariants({ variant, size }), className)} {...props}>
      {children}
    </a>
  );
}
