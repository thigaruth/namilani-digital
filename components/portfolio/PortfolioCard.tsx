import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import { ProjectVisual } from "@/components/portfolio/ProjectVisual";
import { cn } from "@/lib/utils";

export function PortfolioCard({
  project,
  className,
  tone = "light",
}: {
  project: Project;
  className?: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";

  return (
    <article className={cn("group", className)}>
      <Link href={`/portfolio/${project.slug}`} className="block rounded-card">
        <div className="overflow-hidden rounded-card shadow-card transition-[transform,box-shadow] duration-500 ease-out group-hover:-translate-y-1 group-hover:shadow-lift">
          <ProjectVisual project={project} className="rounded-card" />
        </div>

        <div
          className={cn(
            "mt-4 flex items-start justify-between gap-4 border-t pt-4",
            dark ? "border-paper/15" : "border-ink/12",
          )}
        >
          <div>
            <p
              className={cn(
                "text-label font-semibold uppercase",
                dark ? "text-paper/75" : "text-foreground-muted",
              )}
            >
              {project.category}
            </p>
            <h3
              className={cn(
                "mt-1.5 font-display text-h3 font-semibold transition-colors",
                dark ? "text-paper group-hover:text-coral" : "text-forest group-hover:text-coral-ink",
              )}
            >
              {project.name}
            </h3>
            <p
              className={cn(
                "mt-2 line-clamp-2 text-body-sm",
                dark ? "text-paper/75" : "text-foreground-muted",
              )}
            >
              {project.cardDescription}
            </p>
          </div>
          <span
            className={cn(
              "mt-1 inline-flex size-9 shrink-0 items-center justify-center rounded-control border transition-colors",
              dark
                ? "border-paper/25 text-paper/75 group-hover:border-coral group-hover:bg-coral group-hover:text-ink"
                : "border-ink/15 text-forest group-hover:border-coral group-hover:bg-coral group-hover:text-ink",
            )}
          >
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
