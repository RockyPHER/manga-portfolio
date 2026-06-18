import { MangaLandscapePanel } from "@/components/manga/MangaLandscapePanel";

export function SecondLandscapeSection() {
  return (
    <section className="px-6 py-8 md:px-10">
      <MangaLandscapePanel
        src="/paisagem2.png"
        alt="Paisagem montanhosa em preto e branco com figura distante e atmosfera contemplativa."
        className="min-h-[220px] md:min-h-[300px]"
        imageClassName="object-cover"
      />
    </section>
  );
}
