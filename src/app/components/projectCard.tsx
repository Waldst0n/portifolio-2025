import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";

import type { Projeto } from "../utils/projectsData";
import { PhoneFrame } from "./deviceFrames";

type ProjectCardProps = {
  projeto: Projeto;
  priority?: boolean;
};

export default function ProjectCard({ projeto, priority }: ProjectCardProps) {
  return (
    <Link
      href={`/projectDetails/${projeto.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:hover:shadow-black/30"
    >
      {/* Banner na cor da marca: tela web ao fundo e o app em destaque */}
      <div
        className="relative aspect-[4/3] overflow-hidden"
        style={{
          background: `linear-gradient(140deg, ${projeto.accent} 0%, color-mix(in oklab, ${projeto.accent} 40%, #020617) 100%)`,
        }}
      >
        <div
          aria-hidden
          className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/20 blur-3xl"
        />

        <div className="absolute left-4 top-5 w-[125%] overflow-hidden rounded-lg shadow-2xl shadow-black/30 ring-1 ring-black/10 transition-transform duration-500 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1">
          <div className="relative aspect-video bg-white">
            <Image
              src={projeto.cover}
              alt={`Tela do sistema web do ${projeto.title}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 360px"
              priority={priority}
              className="object-cover object-left-top"
            />
          </div>
        </div>

        {projeto.mobileShot && (
          <PhoneFrame
            src={projeto.mobileShot}
            alt={`App React Native do ${projeto.title}`}
            sizes="(max-width: 640px) 120px, 100px"
            priority={priority}
            className="absolute bottom-3 right-4 w-[31%] transition-transform duration-500 ease-out group-hover:-translate-y-1.5"
          />
        )}

        {projeto.video && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/70 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur">
            <Play size={10} aria-hidden className="fill-current" />
            Vídeo
          </span>
        )}
      </div>

      {/* Texto com estrutura fixa para alinhar todos os cards */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className="truncate text-base font-semibold leading-snug">
              {projeto.title}
            </h2>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              {projeto.category}
            </p>
          </div>
          <ArrowUpRight
            size={18}
            aria-hidden
            className="mt-0.5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
          />
        </div>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {projeto.summary}
        </p>

        <p className="mt-auto truncate pt-4 text-xs font-medium text-muted-foreground">
          {projeto.technology.slice(0, 3).join(" · ")}
        </p>
      </div>
    </Link>
  );
}
