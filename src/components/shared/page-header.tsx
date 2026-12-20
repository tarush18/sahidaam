import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  className,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <section
      className={cn(
        "border-b border-[#e5dfd0] bg-[#F7F1DF]",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="max-w-3xl space-y-3.5">
          {eyebrow ? (
            <Badge variant="mint" className="bg-[#D4ECE1] text-[#11392F]">
              {eyebrow}
            </Badge>
          ) : null}
          <h1 className="text-3xl font-bold tracking-tight text-[#11392F] sm:text-4xl leading-tight">
            {title}
          </h1>
          {subtitle ? (
            <p className="text-base leading-relaxed text-[#42554e]">{subtitle}</p>
          ) : null}
          {children ? <div className="pt-2">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
