import { ArrowRight } from "lucide-react";
import { Link } from "@/components/ui/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Actions are square and set at regular weight; hover inverts them.
 *
 *   solid   — primary action on a light band
 *   light   — primary action on a dark band or over film
 *   accent  — the one action per page that should carry colour (forms)
 *   outline — secondary action on a light band
 *   onDeep  — secondary action on a dark band
 *   quiet   — inline text action
 *
 * `arrow` adds a small arrow that moves on hover. Pressing nudges the action
 * down 1px — tactile feedback without scaling.
 */
const action = cva(
  "group/action inline-flex items-center justify-center gap-3 rounded-none border text-[0.9375rem] font-medium leading-none tracking-[-0.01em] transition-[color,background-color,border-color,transform] duration-200 active:translate-y-px disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        solid: "border-ink-strong bg-ink-strong text-white hover:bg-transparent hover:text-ink-strong",
        light: "border-white bg-white text-deep hover:bg-transparent hover:text-white focus-visible:outline-white",
        accent: "border-accent bg-accent text-white hover:border-accent-hover hover:bg-accent-hover",
        outline: "border-ink-strong bg-transparent text-ink-strong hover:bg-ink-strong hover:text-white",
        onDeep: "border-white/45 bg-transparent text-white hover:border-white hover:bg-white hover:text-deep focus-visible:outline-white",
        quiet: "border-transparent text-accent underline-offset-4 hover:text-accent-hover hover:underline",
      },
      size: {
        md: "min-h-12 px-6 py-3.5",
        sm: "min-h-10 px-4 py-2.5 text-sm",
      },
    },
    compoundVariants: [
      { variant: "quiet", size: "md", class: "relative min-h-0 px-0 py-0 before:absolute before:inset-x-0 before:-inset-y-3" },
      { variant: "quiet", size: "sm", class: "relative min-h-0 px-0 py-0 before:absolute before:inset-x-0 before:-inset-y-3" },
    ],
    defaultVariants: { variant: "solid", size: "md" },
  },
);

function Arrow() {
  return (
    <ArrowRight
      aria-hidden
      strokeWidth={1.5}
      className="h-4 w-4 transition-transform duration-300 group-hover/action:translate-x-1"
    />
  );
}

type ActionVariants = VariantProps<typeof action>;

export function Action({
  href,
  external,
  variant,
  size,
  arrow,
  className,
  children,
  ...rest
}: ActionVariants & {
  arrow?: boolean;
  href: string;
  external?: boolean;
  className?: string;
  children: React.ReactNode;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const classes = cn(action({ variant, size }), className);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...rest}
      >
        {children}
        {arrow && <Arrow />}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

export function ActionButton({
  variant,
  size,
  className,
  children,
  ...rest
}: ActionVariants &
  React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(action({ variant, size }), className)} {...rest}>
      {children}
    </button>
  );
}

export { action as actionVariants };
