"use client";

import type { ReactNode, RefObject } from "react";
import { useRef } from "react";

import {
  motion,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

import { heroPaperTextureStyle } from "./hero.constants";
import { heroLayout } from "./hero.layout";
import { HeroCharacter } from "./HeroCharacter";
import { HeroHeader } from "./HeroHeader";
import { HeroInkLayer } from "./HeroInkLayer";
import { HeroMaskedWordmark } from "./HeroMaskedWordmark";
import { HeroNextPanelPeek } from "./HeroNextPanelPeek";
import { HeroWordmark } from "./HeroWordmark";
import { HeroTextColumn } from "./HeroTextColumn";

type HeroAtmosphereProps = {
  offsetY?: MotionValue<string>;
};

type HeroViewportProps = {
  children: ReactNode;
  containerRef: RefObject<HTMLElement | null>;
};

type HeroFrameProps = {
  children: ReactNode;
};

function HeroViewport({ children, containerRef }: HeroViewportProps) {
  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative h-[100svh] w-screen overflow-hidden text-[var(--color-ink)]"
      style={{ background: heroLayout.frame.background }}
    >
      {children}
    </section>
  );
}

function HeroFrame({ children }: HeroFrameProps) {
  return (
    <div
      className="absolute top-0 left-1/2 -translate-x-1/2 overflow-hidden [container-type:inline-size]"
      style={{
        width: heroLayout.frame.width,
        aspectRatio: heroLayout.frame.aspectRatio,
        background: heroLayout.frame.background,
      }}
    >
      {children}
    </div>
  );
}

function HeroPaper() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 z-0" style={{ background: heroLayout.frame.background }} />
      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-80"
        style={heroPaperTextureStyle}
      />
    </>
  );
}

function HeroAtmosphere({ offsetY }: HeroAtmosphereProps) {
  return (
    <motion.div
      style={offsetY ? { y: offsetY } : undefined}
      className="pointer-events-none absolute inset-0 z-[5] overflow-hidden mix-blend-multiply"
    >
      <div className="absolute inset-0 bg-[linear-gradient(102deg,rgba(0,0,0,0.018)_0%,transparent_34%,rgba(0,0,0,0.026)_74%,transparent_100%)] opacity-80" />
    </motion.div>
  );
}

function HeroWordmarkLayer() {
  return (
    <div
      className="absolute"
      style={{
        left: heroLayout.wordmark.left,
        top: heroLayout.wordmark.top,
        zIndex: heroLayout.wordmark.zIndex,
      }}
    >
      <HeroWordmark tone="back" />
    </div>
  );
}

export function HeroScene() {
  const containerRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const compositionY = useTransform(scrollYProgress, [0, 1], ["0cqw", heroLayout.motion.compositionY]);
  const atmosphereY = useTransform(scrollYProgress, [0, 1], ["0cqw", heroLayout.motion.atmosphereY]);
  const peekY = useTransform(scrollYProgress, [0, 1], ["0cqw", heroLayout.motion.peekY]);

  return (
    <HeroViewport containerRef={containerRef}>
      <HeroFrame>
        <HeroPaper />
        <HeroAtmosphere offsetY={shouldReduceMotion ? undefined : atmosphereY} />
        <HeroHeader />

        <motion.div
          style={shouldReduceMotion ? undefined : { y: compositionY }}
          className="absolute inset-0"
        >
          <HeroWordmarkLayer />
          <HeroInkLayer variant="back" />
          <HeroInkLayer variant="left" />
          <HeroCharacter />
          <HeroInkLayer variant="front" />
          <HeroInkLayer variant="frontDetail" />
          <HeroInkLayer variant="frontAccent" />
          <HeroMaskedWordmark />
          <HeroTextColumn />
        </motion.div>

        <HeroNextPanelPeek offsetY={shouldReduceMotion ? undefined : peekY} />
      </HeroFrame>
    </HeroViewport>
  );
}
