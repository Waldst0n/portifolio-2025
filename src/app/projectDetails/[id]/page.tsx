import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";

import { getProjeto, projetos } from "@/app/utils/projectsData";
import { platformIcons } from "@/app/components/deviceFrames";
import TechBadges from "@/app/components/techBadges";
import ProjectGallery from "./projectGallery";

type PageProps = { params: Promise<{ id: string }> };

// Apenas os projetos cadastrados existem; qualquer outro id gera 404
export const dynamicParams = false;

export function generateStaticParams() {
  return projetos.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const projeto = getProjeto(id);
  if (!projeto) return {};

  const url = `/projectDetails/${projeto.id}`;
  const fullTitle = `${projeto.title} · Waldston Santana`;
  const image = {
    url: projeto.cover,
    width: 1920,
    height: 1080,
    alt: `Tela do ${projeto.title}`,
  };

  return {
    title: projeto.title,
    description: projeto.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: fullTitle,
      description: projeto.description,
      url,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: projeto.description,
      images: [image],
    },
  };
}

const label =
  "text-xs font-semibold uppercase tracking-wider text-muted-foreground";

// Coluna lateral com largura fixa; a galeria ocupa o restante
const twoColumns = "lg:grid-cols-[minmax(0,1fr)_340px]";

export default async function ProjectDetails({ params }: PageProps) {
  const { id } = await params;
  const index = projetos.findIndex((p) => p.id === id);
  if (index === -1) notFound();

  const projeto = projetos[index];
  const next = projetos[(index + 1) % projetos.length];

  return (
    <div className="w-full px-4 py-6 sm:px-6 sm:py-8">
      <main className="fade-up mx-auto max-w-7xl">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft size={16} aria-hidden />
          Voltar para projetos
        </Link>

        {/*
          Layout de página de produto: galeria grande à esquerda e informações
          à direita, tudo enquadrado na primeira tela. No celular a ordem é
          título → galeria → ficha técnica.
        */}
        <div className={`mt-5 grid grid-cols-1 gap-6 lg:grid-rows-[auto_1fr] lg:gap-x-10 ${twoColumns}`}>
          {/* Identidade + ação principal */}
          <header className="lg:col-start-2 lg:row-start-1">
            <div className="flex items-center gap-3">
              <Image
                src={projeto.thumbnail}
                alt=""
                width={52}
                height={52}
                className="h-12 w-12 shrink-0 rounded-xl border border-border object-cover sm:h-[52px] sm:w-[52px]"
                priority
              />
              <div className="min-w-0">
                <h1 className="text-3xl font-extrabold leading-tight tracking-tight [overflow-wrap:anywhere] sm:text-4xl">
                  {projeto.title}
                </h1>
                <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
                  <span>{projeto.category}</span>
                  <span aria-hidden>·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-green-500" />
                    {projeto.status}
                  </span>
                </p>
              </div>
            </div>

            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              {projeto.description}
            </p>

            {projeto.link && (
              <a
                href={projeto.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                {projeto.link.label}
                <ArrowUpRight
                  size={16}
                  aria-hidden
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            )}
          </header>

          {/* Galeria */}
          {/* Largura limitada pela altura da janela: a galeria inteira (com as
              miniaturas) sempre cabe na primeira tela, mesmo em telas baixas */}
          <section
            aria-label="Galeria do projeto"
            className="min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:w-full lg:max-w-[calc((100svh-18.5rem)*16/9)] lg:self-start lg:justify-self-center"
          >
            <ProjectGallery
              title={projeto.title}
              images={projeto.images}
              video={projeto.video}
            />
          </section>

          {/* Ficha técnica */}
          <aside className="h-fit rounded-2xl border border-border bg-card p-5 lg:col-start-2 lg:row-start-2">
            <dl className="space-y-4">
              <div>
                <dt className={label}>Papel</dt>
                <dd className="mt-1 text-sm font-semibold">{projeto.role}</dd>
              </div>
              <div>
                <dt className={label}>Plataformas</dt>
                <dd className="mt-1.5 space-y-1">
                  {projeto.platforms.map(({ type, label: name }) => {
                    const Icon = platformIcons[type];
                    return (
                      <span
                        key={name}
                        className="flex items-center gap-2 text-sm font-medium"
                      >
                        <Icon size={15} aria-hidden className="text-primary" />
                        {name}
                      </span>
                    );
                  })}
                </dd>
              </div>
              <div>
                <dt className={label}>Tecnologias</dt>
                <dd className="mt-2">
                  <TechBadges technology={projeto.technology} />
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        {/* Conteúdo, alinhado à mesma grade da galeria */}
        <div className={`mt-14 grid grid-cols-1 gap-10 lg:gap-x-10 ${twoColumns}`}>
          <section>
            <h2 className="text-xl font-bold sm:text-2xl">Sobre o projeto</h2>
            <div className="mt-4 max-w-3xl space-y-4 leading-relaxed text-muted-foreground">
              {projeto.detailDescription.split("\n\n").map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold sm:text-2xl">O que eu fiz</h2>
            <ul className="mt-4 space-y-3">
              {projeto.highlights.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check size={12} aria-hidden />
                  </span>
                  <span className="text-foreground/90">{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Próximo projeto */}
        {next.id !== projeto.id && (
          <Link
            href={`/projectDetails/${next.id}`}
            className="group mt-14 flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40 sm:gap-6 sm:p-5"
          >
            <div className="relative aspect-video w-24 shrink-0 overflow-hidden rounded-lg border border-border bg-muted sm:w-40">
              <Image
                src={next.cover}
                alt=""
                fill
                sizes="160px"
                className="object-cover object-left-top"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Próximo projeto
              </p>
              <p className="mt-1 truncate text-lg font-bold sm:text-xl">
                {next.title}
              </p>
              <p className="truncate text-sm text-muted-foreground">
                {next.category}
              </p>
            </div>
            <ArrowRight
              size={20}
              aria-hidden
              className="shrink-0 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-primary"
            />
          </Link>
        )}
      </main>
    </div>
  );
}
