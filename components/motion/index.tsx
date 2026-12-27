"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, animate, motion, useInView, type Variants } from "motion/react";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

/**
 * Motion primitives. The vocabulary is deliberately small: content rises,
 * headlines lift out of a mask, images uncover, lines draw, numbers count.
 * Everything plays once and honours prefers-reduced-motion via MotionConfig.
 */

/** Ease used across the site: fast start, long settle (matches the CSS token). */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Fade + short rise when the element scrolls into view, once. */
export function Reveal({
  children,
  delay = 0,
  y = 20,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}

const groupVariants: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.08 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

/** Container whose RevealItem children rise in sequence. */
export function RevealGroup({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  /** Render as the list itself, so RevealItem as="li" children stay valid HTML. */
  as?: "div" | "ol" | "ul";
}) {
  const Tag = as === "ol" ? motion.ol : as === "ul" ? motion.ul : motion.div;
  return (
    <Tag
      className={className}
      variants={groupVariants}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      {children}
    </Tag>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
  surface,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  /** Render as a list item when the group is an <ol>/<ul>. */
  as?: "div" | "li";
  /**
   * Background for items sitting on a hairline lattice. It goes on a static
   * wrapper so only the content fades — otherwise the grey lattice shows
   * through while the cell is still transparent.
   */
  surface?: string;
}) {
  const Tag = as === "li" ? motion.li : motion.div;
  if (surface) {
    return (
      <div className={surface}>
        <motion.div className={cn("h-full", className)} variants={itemVariants}>
          {children}
        </motion.div>
      </div>
    );
  }
  return (
    <Tag className={className} style={style} variants={itemVariants}>
      {children}
    </Tag>
  );
}

/**
 * Headline whose words rise out of a mask in sequence, once. CSS only, so it
 * paints before hydration. Changing `text` replays it. Screen readers get
 * the plain sentence.
 */
export function MaskWords({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <span key={text} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, i) => (
          <span key={`${word}-${i}`}>
            {/* The padding keeps descenders inside the mask. */}
            <span className="-mb-[0.18em] inline-block overflow-hidden pb-[0.18em] align-bottom">
              <span className="mask-word inline-block" style={{ animationDelay: `${(delay + i * 0.05).toFixed(2)}s` }}>
                {word}
              </span>
            </span>{" "}
          </span>
        ))}
      </span>
    </span>
  );
}

/**
 * Uncovers its image from the bottom edge up while the image settles from
 * 1.04 to 1, once. The parent sets the aspect ratio through `className`.
 */
export function ImageReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={cn("relative overflow-hidden", className)}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.15 }}
    >
      <motion.div
        className="absolute inset-0 overflow-hidden"
        variants={{
          hidden: { clipPath: "inset(100% 0% 0% 0%)" },
          shown: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.8, ease: EASE_OUT } },
        }}
      >
        <motion.div
          className="absolute inset-0"
          variants={{ hidden: { scale: 1.04 }, shown: { scale: 1, transition: { duration: 1.2, ease: EASE_OUT } } }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/**
 * Number that counts up from zero when it enters the viewport. Non-numeric
 * prefixes/suffixes ("~10", "90") are kept; non-numeric values render as-is.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();
  // Only count plain quantities: "5G" is a name, not a number to animate.
  const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  const target = match && !/^[A-Za-z]/.test(match[3]) ? parseFloat(match[2]) : null;
  // Starts at the real value, so the HTML, no-JS and reduced motion are all correct.
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!inView || target === null || reduced || !match) return;
    const controls = animate(0, target, {
      duration: 1.2,
      ease: EASE_OUT,
      onUpdate: (v) => setShown(`${match[1]}${Math.round(v)}${match[3]}`),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)} aria-label={value}>
      {shown}
    </span>
  );
}

/** A small pulsing status dot for things that are live or in progress. */
export function LiveDot({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("relative inline-flex h-2 w-2", className)}>
      <span className="absolute inline-flex h-full w-full animate-ping bg-current opacity-60 motion-reduce:hidden" />
      <span className="relative inline-flex h-2 w-2 bg-current" />
    </span>
  );
}

/** A hairline that draws itself along its axis when it scrolls into view. */
export function DrawLine({
  axis = "y",
  className,
  delay = 0,
}: {
  axis?: "x" | "y";
  className?: string;
  delay?: number;
}) {
  return (
    <motion.span
      aria-hidden
      className={cn("block", className)}
      style={{ originX: 0, originY: 0 }}
      initial={axis === "y" ? { scaleY: 0 } : { scaleX: 0 }}
      whileInView={axis === "y" ? { scaleY: 1 } : { scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: EASE_OUT, delay }}
    />
  );
}

/**
 * Chapter counter that advances on a timer while `enabled` (and never under
 * reduced motion). Returns [step, setStep].
 */
export function useAutoStep(count: number, ms: number, enabled = true) {
  const [step, setStep] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!enabled || reduced) return;
    const timer = setTimeout(() => setStep((s) => (s + 1) % count), ms);
    return () => clearTimeout(timer);
  }, [enabled, reduced, step, count, ms]);
  return [step, setStep] as const;
}
