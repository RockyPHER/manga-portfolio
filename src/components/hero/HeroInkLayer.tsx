import Image from "next/image";

import { heroInkLayerAssets } from "./hero.constants";
import { heroLayout } from "./hero.layout";
import type { HeroInkLayerVariant } from "./hero.types";

type HeroInkLayerProps = {
  variant: HeroInkLayerVariant;
};

const heroInkLayerLayoutMap = {
  back: heroLayout.splashBack,
  left: heroLayout.splashLeft,
  front: heroLayout.splashFront,
  frontDetail: heroLayout.splashFrontDetail,
  frontAccent: heroLayout.splashFrontAccent,
} as const;

export function HeroInkLayer({ variant }: HeroInkLayerProps) {
  const asset = heroInkLayerAssets[variant];
  const layout = heroInkLayerLayoutMap[variant];

  return (
    <div
      className="pointer-events-none absolute mix-blend-multiply"
      style={{
        left: layout.left,
        top: layout.top,
        width: layout.width,
        opacity: layout.opacity,
        aspectRatio: asset.aspectRatio,
        rotate: "rotate" in layout ? `${layout.rotate}deg` : undefined,
        zIndex: layout.zIndex,
      }}
    >
      <Image
        src={asset.src}
        alt=""
        fill
        priority
        sizes={asset.sizes}
        className={asset.imageClassName}
      />
    </div>
  );
}
