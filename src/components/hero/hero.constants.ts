import type { CSSProperties } from "react";

import type { HeroInkLayerAsset, HeroInkLayerVariant } from "./hero.types";

export const heroPaperTextureStyle: CSSProperties = {
  background: `radial-gradient(circle at 12% 16%, rgba(0,0,0,0.026), transparent 18%),
    radial-gradient(circle at 88% 14%, rgba(0,0,0,0.022), transparent 15%),
    repeating-linear-gradient(
      0deg,
      rgba(0,0,0,0.006) 0,
      rgba(0,0,0,0.006) 1px,
      transparent 1px,
      transparent 5px
    ),
    repeating-linear-gradient(
      90deg,
      rgba(0,0,0,0.004) 0,
      rgba(0,0,0,0.004) 1px,
      transparent 1px,
      transparent 7px
    )`,
};

export const heroInkLayerAssets: Record<HeroInkLayerVariant, HeroInkLayerAsset> = {
  back: {
    src: "/splash_01_transparente.png",
    aspectRatio: "1443 / 1086",
    sizes: "650px",
    imageClassName: "object-contain object-right-top",
  },
  left: {
    src: "/splash_02_transparente.png",
    aspectRatio: "1399 / 946",
    sizes: "450px",
    imageClassName: "object-contain object-left-bottom",
  },
  front: {
    src: "/splash_03_transparente.png",
    aspectRatio: "1442 / 1045",
    sizes: "760px",
    imageClassName: "object-contain object-right-bottom brightness-[0.9] contrast-[1.35]",
  },
  frontDetail: {
    src: "/splash_04_transparente.png",
    aspectRatio: "1428 / 1086",
    sizes: "820px",
    imageClassName: "object-contain object-right-bottom brightness-[0.9] contrast-[1.35]",
  },
  frontAccent: {
    src: "/splash_02_transparente.png",
    aspectRatio: "1399 / 946",
    sizes: "720px",
    imageClassName: "object-contain object-left-bottom brightness-[0.96] contrast-[1.22]",
  },
};
