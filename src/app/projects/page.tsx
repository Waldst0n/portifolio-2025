import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";

import ProjectCard from "../components/projectCard";
import { projetos } from "../utils/projectsData";

const description =
  "Projetos fullstack de Waldston Santana: apps mobile em React Native, sistemas web em React e Next.js e APIs em Node.js. Conheça o Simpledu, o Smart Minimercado, o Playnee Ecossistema e o Tinbolt.";

export const metadata: Metadata = {
  title: "Projetos",
  description,
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projetos · Waldston Santana",
    description,
    url: "/projects",
    // Ao sobrescrever openGraph, a imagem padrão do layout não é herdada
    images: ["/opengraph-image"],
  },
  twitter: {
    title: "Projetos · Waldston Santana",
    description,
    images: ["/opengraph-image"],
  },
};

export default function Projects() {
  return (
    <div className="w-full px-4 py-12 sm:px-6">
      <main className="fade-up mx-auto max-w-7xl">
        <header className="mb-10 text-center md:text-left">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            Portfólio
          </p>
          <h1 className="mt-2 text-4xl font-extrabold leading-none md:text-5xl">
            PROJETOS EM <span className="text-muted-foreground">DESTAQUE</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-muted-foreground md:mx-0">
            Produtos em produção que desenvolvi de ponta a ponta: apps mobile em
            React Native, sistemas web e APIs.
          </p>
        </header>

        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {projetos.map((projeto, index) => (
            <li key={projeto.id}>
              <ProjectCard projeto={projeto} priority={index < 4} />
            </li>
          ))}
        </ul>

        <div className="mt-10 flex justify-center md:justify-start">
          <a
            href="https://github.com/Waldst0n"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-semibold text-foreground transition-colors hover:text-primary"
          >
            Ver mais projetos no GitHub
            <ArrowRight
              size={18}
              aria-hidden
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>
      </main>
    </div>
  );
}
