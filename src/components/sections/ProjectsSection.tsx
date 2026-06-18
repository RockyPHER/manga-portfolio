import type { ReactNode } from "react";

import Image from "next/image";

import { MangaPanel } from "@/components/manga/MangaPanel";
import { MangaSectionLabel } from "@/components/manga/MangaSectionLabel";
import { projects, projectsSection } from "@/content/projects";

type ProjectPreviewKind = (typeof projects)[number]["preview"];

function WorkspacePreview() {
  return (
    <div className="absolute inset-[8px] top-[18px] rounded-[10px] bg-[#f4f4f4]">
      <div className="absolute inset-x-0 top-0 h-6 rounded-t-[10px] border-b border-black/8 bg-white/90" />
      <div className="absolute top-6 bottom-0 left-0 w-[18%] border-r border-black/8 bg-[#e3e3e3]" />
      <div className="absolute inset-x-[22%] top-10 h-3 rounded-full bg-black/8" />
      <div className="absolute top-16 right-[7%] left-[22%] grid grid-cols-[1.35fr_0.9fr] gap-3">
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            <div className="h-12 rounded-[6px] border border-black/8 bg-white" />
            <div className="h-12 rounded-[6px] border border-black/8 bg-white" />
            <div className="h-12 rounded-[6px] border border-black/8 bg-white" />
          </div>
          <div className="h-24 rounded-[8px] border border-black/8 bg-white" />
          <div className="grid grid-cols-2 gap-2">
            <div className="h-20 rounded-[6px] border border-black/8 bg-white/90" />
            <div className="h-20 rounded-[6px] border border-black/8 bg-white/90" />
          </div>
        </div>

        <div className="space-y-3">
          <div className="h-16 rounded-[6px] border border-black/8 bg-white" />
          <div className="h-12 rounded-[6px] border border-black/8 bg-white" />
          <div className="h-12 rounded-[6px] border border-black/8 bg-white" />
          <div className="h-20 rounded-[6px] border border-black/8 bg-[#dcdcdc]" />
        </div>
      </div>
    </div>
  );
}

function SystemPreview() {
  return (
    <div className="absolute inset-[8px] top-[18px] overflow-hidden rounded-[10px] bg-[#111111]">
      <div className="absolute inset-x-0 top-0 h-6 rounded-t-[10px] bg-[#161616]" />
      <div className="absolute inset-4 top-10">
        <div className="absolute top-[8%] left-[12%] h-10 w-20 rounded-[8px] border border-white/8 bg-white/5" />
        <div className="absolute top-[14%] left-[40%] h-10 w-20 rounded-[8px] border border-white/8 bg-white/5" />
        <div className="absolute top-[10%] left-[68%] h-10 w-20 rounded-[8px] border border-white/8 bg-white/5" />
        <div className="absolute top-[38%] left-[24%] h-10 w-[5.5rem] rounded-[8px] border border-white/8 bg-white/6" />
        <div className="absolute top-[42%] left-[56%] h-10 w-20 rounded-[8px] border border-white/8 bg-white/6" />
        <div className="absolute top-[70%] left-[42%] h-10 w-20 rounded-[8px] border border-white/8 bg-white/7" />

        <div className="absolute top-[19%] left-[22%] h-px w-[20%] bg-white/20" />
        <div className="absolute top-[19%] left-[50%] h-px w-[18%] bg-white/20" />
        <div className="absolute top-[48%] left-[34%] h-px w-[24%] bg-white/20" />
        <div className="absolute top-[76%] left-[50%] h-[20%] w-px bg-white/20" />
        <div className="absolute top-[52%] left-[63%] h-[22%] w-px bg-white/20" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_62%)]" />
      </div>
    </div>
  );
}

function EssayPreview() {
  return (
    <div className="absolute inset-[8px] top-[18px] rounded-[10px] bg-[#f8f8f8]">
      <div className="absolute inset-x-0 top-0 h-6 rounded-t-[10px] border-b border-black/8 bg-white/92" />
      <div className="absolute top-10 right-5 bottom-5 left-5 rounded-[8px] border border-black/8 bg-white">
        <div className="absolute inset-x-0 top-0 h-20 overflow-hidden rounded-t-[8px] border-b border-black/8 bg-[#e4e4e4]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_40%,rgba(0,0,0,0.18),transparent_18%),linear-gradient(180deg,rgba(255,255,255,0.2),transparent)]" />
        </div>
        <div className="absolute top-[6.5rem] right-4 left-4 space-y-2">
          <div className="h-2 rounded-full bg-black/12" />
          <div className="h-2 w-5/6 rounded-full bg-black/10" />
          <div className="h-2 w-4/6 rounded-full bg-black/10" />
        </div>
        <div className="absolute top-40 right-4 left-4 space-y-2">
          <div className="h-2 rounded-full bg-black/10" />
          <div className="h-2 rounded-full bg-black/10" />
          <div className="h-2 w-5/6 rounded-full bg-black/10" />
          <div className="h-2 w-4/6 rounded-full bg-black/10" />
        </div>
        <div className="absolute right-4 bottom-4 left-4 h-12 rounded-[6px] bg-[#ececec]" />
      </div>
    </div>
  );
}

function ProjectPreview({ label, kind }: { label: string; kind: ProjectPreviewKind }) {
  const previewByKind: Record<ProjectPreviewKind, ReactNode> = {
    workspace: <WorkspacePreview />,
    system: <SystemPreview />,
    essay: <EssayPreview />,
  };

  return (
    <div className="relative mt-auto pt-7">
      <div className="relative aspect-[1.12/0.98] overflow-hidden">
        <div className="absolute inset-x-[5%] top-[2%] bottom-[6%] rounded-t-[18px] border border-black/20 bg-[#111111] shadow-[0_22px_34px_rgba(0,0,0,0.14)]" />
        <div className="absolute inset-x-[1%] bottom-0 h-[7.5%] rounded-[4px] bg-black shadow-[0_10px_24px_rgba(0,0,0,0.14)]" />
        <div className="absolute inset-x-[18%] bottom-[-1.4%] h-[2%] rounded-full bg-black/20 blur-[1px]" />
        {previewByKind[kind]}
      </div>

      <div className="mt-4 bg-black px-4 py-2.5 font-mono text-[0.63rem] tracking-[0.18em] text-white uppercase">
        {label}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="px-6 py-12 md:px-10 md:py-14">
      <div className="grid gap-8 xl:grid-cols-[0.85fr_2.35fr_0.58fr] xl:items-end">
        <div className="px-1 pt-3 md:px-2 md:pt-10">
          <MangaSectionLabel chapter={projectsSection.chapter} title={projectsSection.title} />

          <p className="mt-8 max-w-sm text-sm leading-relaxed md:text-[0.95rem]">
            {projectsSection.description}
          </p>

          <a
            href={projectsSection.ctaHref}
            className="mt-10 inline-block border-b border-black pb-1 font-mono text-[0.7rem] tracking-[0.18em] uppercase"
          >
            {projectsSection.ctaLabel}
          </a>
        </div>

        <div className="grid gap-4 md:grid-cols-3 md:items-end">
          {projects.map((project, index) => (
            <MangaPanel
              key={project.title}
              frame="card"
              className={[
                "h-full",
                index === 0
                  ? "md:translate-y-3 md:rotate-[-2deg]"
                  : index === 1
                    ? "md:rotate-[-0.8deg]"
                    : "md:translate-y-2 md:rotate-[1.2deg]",
              ].join(" ")}
              innerClassName="flex h-full min-h-[38rem] flex-col p-5 md:min-h-[41rem] md:p-6"
            >
              <p className="font-mono text-[0.64rem] tracking-[0.2em] text-black/65 uppercase">
                {project.category}
              </p>
              <h3 className="font-display mt-4 text-[2.5rem] leading-none tracking-[-0.06em] md:text-[3rem]">
                {project.title}
              </h3>
              <p className="mt-4 max-w-[18rem] text-sm leading-relaxed text-black/78">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-black/15 px-2.5 py-1 font-mono text-[0.62rem] tracking-[0.16em] text-black/62 uppercase"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <ProjectPreview label={project.footerLabel} kind={project.preview} />
            </MangaPanel>
          ))}
        </div>

        <MangaPanel
          frame="verticalSide"
          className="hidden min-h-[41rem] xl:block"
          innerClassName="relative h-full min-h-[41rem]"
        >
          <Image
            src="/paisagem1.png"
            alt=""
            fill
            sizes="20vw"
            className="object-cover object-[84%_center] grayscale"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent_24%,rgba(0,0,0,0.12)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-[24%] bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.18))]" />
        </MangaPanel>
      </div>
    </section>
  );
}
