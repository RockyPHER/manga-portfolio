import type { CSSProperties } from "react";

export const HERO_CANVAS = {
  width: 1672,
  height: 940,
} as const;

const toPercent = (value: number, total: number) =>
  `${Number(((value / total) * 100).toFixed(4))}%`;

const toCqw = (value: number) =>
  `${Number(((value / HERO_CANVAS.width) * 100).toFixed(4))}cqw`;

export const heroLayout = {
  frame: {
    width: `min(100vw, calc(100svh * ${HERO_CANVAS.width} / ${HERO_CANVAS.height}))`,
    aspectRatio: `${HERO_CANVAS.width} / ${HERO_CANVAS.height}`,
    background: "#faf8f3",
  },
  motion: {
    compositionY: toCqw(42),
    atmosphereY: toCqw(18),
    peekY: `-${toCqw(20)}`,
  },
  header: {
    left: toPercent(68, HERO_CANVAS.width),
    top: toPercent(44, HERO_CANVAS.height),
    zIndex: 50,
    brandFontSize: toCqw(28),
    brandLetterSpacing: "-0.03em",
  },
  nav: {
    left: toPercent(516, HERO_CANVAS.width),
    top: toPercent(51, HERO_CANVAS.height),
    fontSize: toCqw(14),
    gap: toCqw(72),
    letterSpacing: "0.08em",
  },
  toggle: {
    left: toPercent(1548, HERO_CANVAS.width),
    top: toPercent(43, HERO_CANVAS.height),
    width: toPercent(55, HERO_CANVAS.width),
    height: toPercent(27, HERO_CANVAS.height),
    borderWidth: toCqw(1.25),
    radius: toCqw(16),
    paddingX: toCqw(5),
    dotSize: toCqw(9),
  },
  wordmark: {
    left: toPercent(106, HERO_CANVAS.width),
    top: toPercent(192, HERO_CANVAS.height),
    zIndex: 10,
    fontSize: toCqw(205),
    lineHeight: 0.695,
    letterSpacing: "-0.05em",
    frontGlowBlur: toCqw(18),
  },
  manifesto: {
    left: toPercent(106, HERO_CANVAS.width),
    top: toPercent(540, HERO_CANVAS.height),
    zIndex: 40,
    gap: toCqw(6.5),
    fontSize: toCqw(22),
    paddingX: toCqw(8),
    paddingY: toCqw(4.5),
    letterSpacing: "0.33em",
  },
  keywords: {
    left: toPercent(106, HERO_CANVAS.width),
    top: toPercent(703, HERO_CANVAS.height),
    zIndex: 40,
    borderWidth: toCqw(1.7),
    paddingLeft: toCqw(21),
    fontSize: toCqw(14),
    lineHeight: 1.05,
    letterSpacing: "0.11em",
    secondLineMarginTop: toCqw(10),
    underlinePaddingBottom: toCqw(8),
  },
  scroll: {
    left: toPercent(104, HERO_CANVAS.width),
    top: toPercent(815, HERO_CANVAS.height),
    zIndex: 40,
    paddingLeft: toCqw(24),
    fontSize: toCqw(18),
    arrowTop: toCqw(25),
    arrowWidth: toCqw(22),
    arrowHeight: toCqw(58),
  },
  character: {
    left: toPercent(482, HERO_CANVAS.width),
    top: toPercent(78, HERO_CANVAS.height),
    width: toPercent(850, HERO_CANVAS.width),
    maskLeft: toCqw(482),
    maskTop: toCqw(78),
    maskWidth: toCqw(850),
    zIndex: 20,
  },
  splashBack: {
    left: toPercent(1114, HERO_CANVAS.width),
    top: toPercent(86, HERO_CANVAS.height),
    width: toPercent(650, HERO_CANVAS.width),
    opacity: 0.78,
    zIndex: 15,
  },
  splashLeft: {
    left: toPercent(456, HERO_CANVAS.width),
    top: toPercent(694, HERO_CANVAS.height),
    width: toPercent(610, HERO_CANVAS.width),
    opacity: 0.8,
    rotate: -9,
    zIndex: 15,
  },
  splashFront: {
    left: toPercent(616, HERO_CANVAS.width),
    top: toPercent(376, HERO_CANVAS.height),
    width: toPercent(1150, HERO_CANVAS.width),
    opacity: 0.9,
    rotate: -11,
    zIndex: 25,
  },
  splashFrontDetail: {
    left: toPercent(562, HERO_CANVAS.width),
    top: toPercent(344, HERO_CANVAS.height),
    width: toPercent(1220, HERO_CANVAS.width),
    opacity: 0.9,
    zIndex: 26,
  },
  splashFrontAccent: {
    left: toPercent(392, HERO_CANVAS.width),
    top: toPercent(620, HERO_CANVAS.height),
    width: toPercent(780, HERO_CANVAS.width),
    opacity: 0.5,
    rotate: -9,
    zIndex: 27,
  },
  nextPanelPeek: {
    left: toPercent(196, HERO_CANVAS.width),
    top: toPercent(940, HERO_CANVAS.height),
    width: toPercent(1580, HERO_CANVAS.width),
    height: toPercent(200, HERO_CANVAS.height),
    rotate: -2.35,
    borderWidth: toCqw(1.8),
    zIndex: 38,
  },
} as const;

export function getHeroCharacterMaskStyle(): CSSProperties {
  return {
    WebkitMaskImage: "url('/homem_02_transparente.png')",
    WebkitMaskRepeat: "no-repeat",
    WebkitMaskSize: `${heroLayout.character.maskWidth} auto`,
    WebkitMaskPosition: `${heroLayout.character.maskLeft} ${heroLayout.character.maskTop}`,
    maskImage: "url('/homem_02_transparente.png')",
    maskRepeat: "no-repeat",
    maskSize: `${heroLayout.character.maskWidth} auto`,
    maskPosition: `${heroLayout.character.maskLeft} ${heroLayout.character.maskTop}`,
  };
}
