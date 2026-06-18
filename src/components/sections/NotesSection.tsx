import Image from "next/image";

import { MangaPanel } from "@/components/manga/MangaPanel";
import { MangaSectionLabel } from "@/components/manga/MangaSectionLabel";
import { notes, notesSection } from "@/content/notes";

export function NotesSection() {
  return (
    <section id="notes" className="px-6 py-10 md:px-10 md:py-12">
      <div className="grid gap-6 lg:grid-cols-[0.82fr_2.18fr]">
        <MangaPanel frame="softIrregular" innerClassName="p-8 md:p-10">
          <MangaSectionLabel chapter={notesSection.chapter} title={notesSection.title} />

          <p className="mt-8 max-w-sm text-sm leading-relaxed md:text-[0.95rem]">
            {notesSection.description}
          </p>

          <a
            href={notesSection.ctaHref}
            className="mt-8 inline-block border-b border-black pb-1 font-mono text-[0.7rem] tracking-[0.16em] uppercase"
          >
            {notesSection.ctaLabel}
          </a>
        </MangaPanel>

        <MangaPanel frame="tiltedRight" innerClassName="divide-y divide-black/20">
          {notes.map((note, index) => (
            <a
              key={note.title}
              href={note.href}
              className="grid gap-5 px-5 py-5 transition-colors hover:bg-black/[0.03] md:grid-cols-[160px_1fr] md:px-6"
            >
              <div className="relative aspect-[1.5/1] overflow-hidden border border-black/12 bg-[#ebebeb]">
                <Image
                  src={note.image}
                  alt=""
                  fill
                  sizes="160px"
                  className={
                    index === 2
                      ? "object-cover object-[50%_18%] grayscale"
                      : "object-cover grayscale"
                  }
                />
              </div>

              <div className="space-y-3">
                <p className="font-mono text-[0.66rem] tracking-[0.18em] text-black/64 uppercase">
                  {note.date}
                </p>
                <h3 className="font-display max-w-[26rem] text-3xl leading-[1.02] tracking-[-0.05em] md:text-[2.45rem]">
                  {note.title}
                </h3>
              </div>
            </a>
          ))}
        </MangaPanel>
      </div>
    </section>
  );
}
