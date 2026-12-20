import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-11 w-full rounded-xl border border-[#cfd9d3] bg-white px-3.5 py-2 text-sm text-[#16241f] placeholder:text-[#7a8b84] transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#11392F] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";
