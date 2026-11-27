import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/services";
import { accentStyles } from "@/lib/accents";
import { cn } from "@/lib/utils";

export function ServiceCard({
  service,
  index,
  className,
}: {
  service: Service;
  index: number;
  className?: string;
}) {
  const styles = accentStyles[service.accent];

  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group grid items-start gap-4 rounded-control border-b border-ink/12 py-7 transition-colors duration-200 hover:bg-paper-deep/60 sm:grid-cols-[2.5rem_1fr_auto] lg:grid-cols-[3rem_1fr_17rem_auto] lg:items-center",
        className,
      )}
    >
      <span className="font-display text-label text-foreground-muted/85">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div>
        <p className={cn("text-label font-semibold uppercase tracking-[0.12em]", styles.text)}>
          {service.name}
        </p>
        <h3 className="mt-1.5 font-display text-h3 font-semibold text-forest transition-colors duration-200 group-hover:text-coral-ink">
          {service.cardTitle}
        </h3>
        <p className="mt-2 max-w-xl text-body-sm leading-relaxed text-foreground-muted lg:hidden">
          {service.cardDescription}
        </p>
      </div>

      <p className="hidden max-w-xs text-body-sm leading-relaxed text-foreground-muted lg:block">
        {service.cardDescription}
      </p>

      <span
        className="inline-flex size-11 items-center justify-center rounded-control border border-ink/20 text-forest transition-colors duration-200 group-hover:border-forest group-hover:bg-forest group-hover:text-paper"
        aria-hidden="true"
      >
        <ArrowUpRight className="size-4" />
      </span>
    </Link>
  );
}
