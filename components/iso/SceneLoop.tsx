"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import type { Content } from "@/data/content";
import { HeroScene, industryScenes, projectScenes } from "@/components/iso/scenes";

/**
 * Plays a scene's chapters on a loop while it is on screen — used where a
 * scene is an illustration (cards, industry heroes) rather than a guided
 * walkthrough. Server components pick the scene by id; the component
 * itself can't cross the server/client boundary.
 */
export function SceneLoop({
  kind,
  id,
  steps,
  iso,
  interval = 3200,
  className,
}: {
  /** "chain" is the 7-stage industrial intelligence chain (no id needed). */
  kind: "project" | "industry" | "chain";
  id: string;
  steps: number;
  iso: Content["ui"]["iso"];
  interval?: number;
  className?: string;
}) {
  const [step, setStep] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const Scene = kind === "chain" ? HeroScene : (kind === "project" ? projectScenes : industryScenes)[id];

  useEffect(() => {
    if (!inView || reduced) return;
    const timer = setTimeout(() => setStep((s) => (s + 1) % steps), interval);
    return () => clearTimeout(timer);
  }, [inView, reduced, step, steps, interval]);

  if (!Scene) return null;
  return (
    <div ref={ref} className={className}>
      <Scene step={reduced ? steps - 1 : step} t={iso} label={iso.sceneLabel} />
    </div>
  );
}
