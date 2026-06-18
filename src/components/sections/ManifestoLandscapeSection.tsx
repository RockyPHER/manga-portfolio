import { MangaLandscapePanel } from "@/components/manga/MangaLandscapePanel";

export function ManifestoLandscapeSection() {
  return (
    <section id="about" className="px-6 md:px-10">
      <MangaLandscapePanel
        src="/paisagem1.png"
        alt="Paisagem panorâmica em preto e branco com figura contemplativa olhando para ilhas e montanhas."
        className="min-h-[360px] md:min-h-[460px]"
      />
    </section>
  );
}
