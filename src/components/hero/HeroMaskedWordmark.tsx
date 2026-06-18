import { getHeroCharacterMaskStyle, heroLayout } from "./hero.layout";
import { HeroWordmark } from "./HeroWordmark";

export function HeroMaskedWordmark() {
  return (
    <div
      className="pointer-events-none absolute inset-0 opacity-95"
      style={{
        ...getHeroCharacterMaskStyle(),
        zIndex: 30,
      }}
      aria-hidden="true"
    >
      <div
        className="absolute mix-blend-screen"
        style={{
          left: heroLayout.wordmark.left,
          top: heroLayout.wordmark.top,
        }}
      >
        <HeroWordmark tone="front" />
      </div>
    </div>
  );
}
