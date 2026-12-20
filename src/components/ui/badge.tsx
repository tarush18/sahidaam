import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold leading-none transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[#11392F] text-white",
        mint: "bg-[#D4ECE1] text-[#11392F]",
        gold: "bg-[#F3C755]/35 text-[#11392F] border border-[#F3C755]/70",
        cream: "bg-[#F7F1DF] text-[#11392F] border border-[#e3d9be]",
        outline: "border border-[#cdd9d2] bg-white text-[#16241f]",
        amber: "bg-amber-100 text-amber-900 border border-amber-200",
        blue: "bg-sky-100 text-sky-900 border border-sky-200",
        green: "bg-emerald-100 text-emerald-900 border border-emerald-200",
        red: "bg-red-100 text-red-900 border border-red-200",
        slate: "bg-slate-100 text-slate-700 border border-slate-200",
      },
    },
    defaultVariants: {
      variant: "mint",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
