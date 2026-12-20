import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface SahiDaamLogoProps {
  inverted?: boolean;
  showTagline?: boolean;
  href?: string;
  variant?: "horizontal" | "stacked";
  className?: string;
}

/**
 * Official SahiDaam brand logo component.
 * Uses transparent assets from /public/images/sahidaam-mark.png and sahidaam-logo.png.
 */
export function SahiDaamLogo({
  inverted = false,
  showTagline = false,
  href = "/",
  variant = "horizontal",
  className,
}: SahiDaamLogoProps) {
  const content =
    variant === "stacked" ? (
      <span
        className={cn(
          "inline-flex items-center justify-center",
          inverted && "rounded-2xl bg-[#F7F1DF] px-4 py-3 shadow-sm",
          className
        )}
      >
        <Image
          src="/images/sahidaam-logo.png"
          alt="SahiDaam"
          width={140}
          height={120}
          sizes="140px"
          className="h-20 w-auto object-contain"
        />
      </span>
    ) : (
      <span className={cn("inline-flex items-center gap-2.5", className)}>
        <span
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl p-1",
            inverted
              ? "bg-[#F7F1DF] shadow-sm ring-1 ring-white/20"
              : "bg-transparent"
          )}
        >
          <Image
            src="/images/sahidaam-mark.png"
            alt="SahiDaam logo mark"
            width={40}
            height={52}
            sizes="40px"
            className="h-9 w-auto object-contain"
          />
        </span>
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "text-xl font-extrabold tracking-tight",
              inverted ? "text-white" : "text-[#082E22]"
            )}
          >
            Sahi<span className={inverted ? "text-[#F3C755]" : "text-[#11392F]"}>Daam</span>
          </span>
          {showTagline ? (
            <span
              className={cn(
                "mt-1 text-[11px] font-medium",
                inverted ? "text-[#D4ECE1]" : "text-[#54665f]"
              )}
            >
              Independent Advisor
            </span>
          ) : null}
        </span>
      </span>
    );

  if (!href) return content;

  return (
    <Link href={href} className="inline-flex items-center focus-visible:rounded-lg">
      {content}
    </Link>
  );
}
