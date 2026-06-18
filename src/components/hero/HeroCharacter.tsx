import Image from "next/image";
import { heroLayout } from "./hero.layout";

export function HeroCharacter() {
  return (
    <div
      className="pointer-events-none absolute"
      style={{
        left: heroLayout.character.left,
        top: heroLayout.character.top,
        width: heroLayout.character.width,
        aspectRatio: "1048 / 1384",
        zIndex: heroLayout.character.zIndex,
      }}
    >
      <Image
        src="/homem_02_transparente.png"
        alt=""
        fill
        priority
        sizes="760px"
        className="object-contain object-top contrast-[1.08] grayscale"
      />
    </div>
  );
}
