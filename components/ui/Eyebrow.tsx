import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 text-label font-semibold uppercase tracking-[0.16em]",
        tone === "dark" ? "text-paper/75" : "text-foreground-muted",
        className,
      )}
    >
      <span className="h-px w-8 bg-coral" aria-hidden="true" />
      {children}
    </span>
  );
}
