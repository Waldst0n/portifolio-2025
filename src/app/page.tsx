"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Download } from "lucide-react";
import { FaGithub, FaLinkedin, FaNodeJs, FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import {
  SiAdonisjs,
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
  SiReact,
  SiTypescript,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";

import ProjectCard from "./components/projectCard";
import { projetos } from "./utils/projectsData";

const whatsappHref =
  "https://wa.me/5579988232693?text=Olá%2C+vim+pelo+seu+portfólio%21";
const linkedinHref = "https://www.linkedin.com/in/waldston-santana/";

const socialLinks = [
  { href: whatsappHref, label: "WhatsApp", Icon: FaWhatsapp },
  { href: linkedinHref, label: "LinkedIn", Icon: FaLinkedin },
  { href: "https://github.com/Waldst0n", label: "GitHub", Icon: FaGithub },
  {
    href: "https://instagram.com/waldstonsantana",
    label: "Instagram",
    Icon: FaInstagram,
  },
];

const techStack = [
  { label: "React Native", Icon: TbBrandReactNative },
  { label: "React", Icon: SiReact },
  { label: "Next.js", Icon: SiNextdotjs },
  { label: "Node.js", Icon: FaNodeJs },
  { label: "NestJS", Icon: SiNestjs },
  { label: "AdonisJS", Icon: SiAdonisjs },
  { label: "TypeScript", Icon: SiTypescript },
  { label: "PostgreSQL", Icon: SiPostgresql },
];

const stats = [
  { value: "2+ anos", label: "como desenvolvedor", href: "/experience" },
  {
    value: String(projetos.length),
    label: "produtos em produção",
    href: "/projects",
  },
  {
    value: "40+",
    label: "repositórios no GitHub",
    href: "https://github.com/Waldst0n",
  },
];

export default function Home() {
  return (
    <div className="relative w-full overflow-x-clip px-4 sm:px-6">
      {/* Brilho decorativo de fundo */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]"
      />

      <main className="fade-up">
        {/* HERO: ocupa a altura da tela */}
        <section className="mx-auto flex min-h-[calc(100svh-7rem)] max-w-3xl flex-col">
          <div className="flex flex-1 flex-col items-center justify-center pt-8 text-center">
            <span className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-4 py-1.5 text-sm font-medium text-muted-foreground">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
              </span>
              Aberto a oportunidades remotas
            </span>

            <div className="mb-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-800 p-1 shadow-lg">
              <Image
                src="https://avatars.githubusercontent.com/u/123845800?v=4"
                alt="Foto de Waldston Santana"
                width={140}
                height={140}
                className="rounded-full border-4 border-background"
                priority
              />
            </div>

            <p className="text-lg text-muted-foreground">Olá, eu sou</p>
            <h1 className="mt-1 text-5xl font-extrabold tracking-tight sm:text-6xl">
              Waldston Santana
            </h1>
            <h2 className="mt-3 bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-2xl font-bold text-transparent sm:text-3xl">
              Analista de Desenvolvimento de Sistemas
            </h2>

            <p className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg">
              Construo produtos de ponta a ponta, da regra de negócio ao deploy,
              com <strong className="text-foreground">Node.js</strong>,{" "}
              <strong className="text-foreground">React</strong>,{" "}
              <strong className="text-foreground">React Native</strong> e{" "}
              <strong className="text-foreground">TypeScript</strong>. Hoje
              desenvolvo sistemas usados diariamente em produção.
            </p>

            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
              <Link
                href="/projects"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-md"
              >
                Ver projetos
                <ArrowRight size={18} aria-hidden />
              </Link>
              <a
                href="https://drive.google.com/file/d/1CEXykGvJAiF1Ljg0LDkTa2AUr0_xyjCk/preview"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-border px-6 font-semibold text-foreground transition-colors hover:bg-muted"
              >
                <Download size={18} aria-hidden />
                Currículo
              </a>
            </div>

            <div className="mt-8 flex items-center gap-3">
              {socialLinks.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-all hover:scale-110 hover:border-primary/40 hover:text-primary"
                >
                  <Icon size={20} aria-hidden />
                </a>
              ))}
            </div>
          </div>

          <a
            href="#mais"
            aria-label="Ver mais conteúdo"
            className="group mb-6 flex flex-col items-center gap-3 self-center"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Role para ver mais
            </span>
            <span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-primary/50 bg-primary/10 text-primary shadow-lg shadow-primary/25 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
              {/* Anel pulsando para chamar atenção */}
              <span
                aria-hidden
                className="absolute inset-0 rounded-full border border-primary/50 motion-safe:animate-ping motion-safe:[animation-duration:2s]"
              />
              <ChevronDown
                size={22}
                aria-hidden
                className="motion-safe:animate-bounce"
              />
            </span>
          </a>
        </section>

        {/* Stack + números */}
        <section id="mais" className="mx-auto max-w-5xl scroll-mt-24 pt-4">
          <div className="text-center">
            <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
              Stack principal
            </p>
            <ul className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              {techStack.map(({ label, Icon }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-medium text-card-foreground"
                >
                  <Icon className="text-primary" size={16} aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <dl className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            {stats.map(({ value, label, href }) => {
              const isExternal = href.startsWith("http");
              const className =
                "flex h-full flex-col items-center rounded-xl border border-border bg-card p-5 text-center transition-all hover:border-primary/40 hover:shadow-md sm:p-6";
              const content = (
                <>
                  <dt className="order-2 mt-1 text-xs text-muted-foreground sm:text-sm">
                    {label}
                  </dt>
                  <dd className="order-1 text-3xl font-extrabold text-foreground sm:text-4xl">
                    {value}
                  </dd>
                </>
              );
              return (
                <div key={label}>
                  {isExternal ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={className}
                    >
                      {content}
                    </a>
                  ) : (
                    <Link href={href} className={className}>
                      {content}
                    </Link>
                  )}
                </div>
              );
            })}
          </dl>
        </section>

        {/* Projetos em destaque: o conteúdo mais forte já na home */}
        <section className="mx-auto mt-20 max-w-7xl" aria-labelledby="home-projetos">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-wider text-primary">
                Portfólio
              </p>
              <h2 id="home-projetos" className="mt-1 text-3xl font-extrabold tracking-tight">
                Projetos em destaque
              </h2>
            </div>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary"
            >
              Ver todos os projetos
              <ArrowRight
                size={16}
                aria-hidden
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {projetos.map((projeto) => (
              <li key={projeto.id}>
                <ProjectCard projeto={projeto} />
              </li>
            ))}
          </ul>
        </section>

        {/* Chamada final */}
        <section className="mx-auto mb-20 mt-20 max-w-5xl rounded-3xl border border-border bg-card/60 px-6 py-12 text-center sm:px-10">
          <h2 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">
            Vamos construir algo juntos?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-balance text-muted-foreground">
            Estou aberto a oportunidades remotas e a novos projetos web e mobile.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <FaWhatsapp size={18} aria-hidden />
              Conversar no WhatsApp
            </a>
            <a
              href={linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-border px-6 font-semibold text-foreground transition-colors hover:bg-muted"
            >
              <FaLinkedin size={18} aria-hidden />
              Ver LinkedIn
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
