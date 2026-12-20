import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[104px] w-full rounded-xl border border-[#cfd9d3] bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#16241f] placeholder:text-[#7a8b84] transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#11392F] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";
