import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant =
  | "primary"
  | "teal"
  | "orange"
  | "navy"
  | "outline"
  | "outline-light"
  | "white"
  | "ghost";

type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-on-primary shadow-soft hover:bg-primary-strong hover:shadow-lift",
  teal: "bg-accent text-on-accent shadow-soft hover:bg-accent-strong hover:shadow-lift",
  orange: "bg-orange text-paper shadow-soft hover:bg-orange-strong hover:shadow-lift",
  navy: "bg-forest text-paper shadow-soft hover:bg-forest-deep hover:shadow-lift",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
  "outline-light": "border border-paper/50 text-paper hover:border-paper hover:bg-paper hover:text-forest",
  white: "bg-paper text-forest hover:bg-sand",
  ghost: "text-ink hover:bg-ink/5",
};

const sizes: Record<Size, string> = {
  sm: "min-h-11 px-4 text-label",
  md: "min-h-12 px-5 text-label",
  lg: "min-h-14 px-7 text-label",
};

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  arrow?: boolean;
  arrowClassName?: string;
}

type ButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
    href?: undefined;
  };

type LinkProps = BaseProps & {
  href: string;
  target?: string;
  rel?: string;
  prefetch?: boolean;
  onClick?: () => void;
};

function content(children: ReactNode, arrow: boolean, arrowClassName?: string) {
  return (
    <>
      <span>{children}</span>
      {arrow ? (
        <ArrowUpRight
          aria-hidden="true"
          className={cn(
            "size-4 shrink-0 transition-transform duration-200 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
            arrowClassName,
          )}
          strokeWidth={1.75}
        />
      ) : null}
    </>
  );
}

export function Button(props: ButtonProps | LinkProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    className,
    arrow = false,
    arrowClassName,
  } = props;

  const classes = cn(
    "group inline-flex min-w-fit items-center justify-center gap-2 whitespace-nowrap rounded-control font-semibold uppercase tracking-[0.12em] transition-[color,background-color,border-color,box-shadow] duration-200 ease-out-soft disabled:pointer-events-none disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );

  if ("href" in props && props.href) {
    const isExternal =
      props.href.startsWith("http") ||
      props.href.startsWith("mailto:") ||
      props.href.startsWith("tel:");

    if (isExternal) {
      return (
        <a
          href={props.href}
          target={props.target}
          rel={props.rel ?? (props.target === "_blank" ? "noopener noreferrer" : undefined)}
          className={classes}
        >
          {content(children, arrow, arrowClassName)}
        </a>
      );
    }

    return (
      <Link
        href={props.href}
        prefetch={props.prefetch}
        onClick={props.onClick}
        className={classes}
      >
        {content(children, arrow, arrowClassName)}
      </Link>
    );
  }

  const rest = { ...(props as ButtonProps) } as Record<string, unknown>;
  delete rest.children;
  delete rest.variant;
  delete rest.size;
  delete rest.className;
  delete rest.arrow;
  delete rest.arrowClassName;

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content(children, arrow, arrowClassName)}
    </button>
  );
}
