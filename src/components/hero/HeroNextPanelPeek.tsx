import { motion, type MotionValue } from "motion/react";

import { heroLayout } from "./hero.layout";

type HeroNextPanelPeekProps = {
  offsetY?: MotionValue<string>;
};

export function HeroNextPanelPeek({ offsetY }: HeroNextPanelPeekProps) {
  return (
    <motion.div
      style={{
        left: heroLayout.nextPanelPeek.left,
        top: heroLayout.nextPanelPeek.top,
        width: heroLayout.nextPanelPeek.width,
        height: heroLayout.nextPanelPeek.height,
        rotate: heroLayout.nextPanelPeek.rotate,
        borderTopWidth: heroLayout.nextPanelPeek.borderWidth,
        zIndex: heroLayout.nextPanelPeek.zIndex,
        background: heroLayout.frame.background,
        ...(offsetY ? { y: offsetY } : {}),
      }}
      className="pointer-events-none absolute origin-top-left overflow-hidden border-black/85"
      aria-hidden="true"
    />
  );
}
