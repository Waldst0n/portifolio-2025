import type { Metadata } from "next";
import {
  Award,
  Briefcase,
  Check,
  Code2,
  GraduationCap,
  Server,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";

const description =
  "Experiência e formação de Waldston Santana: Analista de Desenvolvimento de Sistemas na GROWBIT, com Node.js (NestJS, AdonisJS), TypeScript, React, Next.js e React Native. Antes da tecnologia, 7 anos como professor.";

export const metadata: Metadata = {
  title: "Experiência",
  description,
  alternates: { canonical: "/experience" },
  openGraph: {
    title: "Experiência · Waldston Santana",
    description,
    url: "/experience",
    // Ao sobrescrever openGraph, a imagem padrão do layout não é herdada
    images: ["/opengraph-image"],
  },
  twitter: {
    title: "Experiência · Waldston Santana",
    description,
    images: ["/opengraph-image"],
  },
};

type Role = {
  title: string;
  period: string;
  current?: boolean;
  summary?: string;
  highlights?: { project?: string; items: string[] }[];
  tech?: string[];
};

type Company = {
  name: string;
  meta: string;
  roles: Role[];
};

// Fonte: perfil do LinkedIn (dezembro de 2026)
const companies: Company[] = [
  {
    name: "GROWBIT",
    meta: "Aracaju, SE · 2 anos",
    roles: [
      {
        title: "Analista de Desenvolvimento de Sistemas",
        period: "Dez 2026 — Atual",
        current: true,
        summary:
          "Ciclo completo de desenvolvimento: do entendimento da necessidade do cliente até a entrega e a sustentação em produção.",
        highlights: [
          {
            items: [
              "Levantamento e análise de requisitos com clientes e usuários",
              "Modelagem de soluções, regras de negócio e banco de dados",
              "Aplicações web e mobile, APIs e integrações",
              "Testes, homologação, implantação, suporte e documentação",
            ],
          },
        ],
        tech: ["Node.js", "React", "React Native", "TypeScript"],
      },
      {
        title: "Desenvolvedor Full Stack Jr",
        period: "Jan 2025 — Dez 2026",
        summary:
          "Projetos de alto impacto nos setores de vendas e educação socioemocional, resolvendo problemas complexos e entregando funcionalidades com valor real.",
        highlights: [
          {
            project: "Playnee · Ecossistema de vendas",
            items: [
              "Reativei a mala direta, parada havia 6 meses, e devolvi ao time um canal de vendas que hoje dispara e-mails toda semana",
              "Entreguei Metas e Supermetas, demanda pendente havia 6 meses, hoje usada pelos vendedores para acompanhar o desempenho em tempo real",
              "Criei o onboarding automatizado de vendedores, eliminando 100% do trabalho manual",
              "Construí do zero o relatório consolidado de metas para a gestão",
            ],
          },
          {
            project: "Tinbolt · App educacional",
            items: [
              "Liderei a reescrita completa do app mobile, que estava parado: nova arquitetura e novos fluxos, hoje em uso pelos alunos",
            ],
          },
        ],
        tech: [
          "React",
          "Next.js",
          "React Native",
          "Node.js",
          "AdonisJS",
          "PostgreSQL",
          "TypeScript",
        ],
      },
      {
        title: "Desenvolvedor Full Stack",
        period: "Dez 2024 — Jan 2025",
      },
    ],
  },
  {
    name: "Transição de carreira",
    meta: "Projetos pessoais · Voluntário · 2 meses",
    roles: [
      {
        title: "Desenvolvedor Full Stack",
        period: "Dez 2024 — Jan 2025",
        summary:
          "Estudo intensivo de JavaScript, TypeScript, React, Node.js e PostgreSQL, com boas práticas de POO, APIs REST e Git. A preparação que abriu a porta para a GROWBIT.",
      },
    ],
  },
  {
    name: "Colégio Bom Jesus",
    meta: "Aracaju, SE · 7 anos",
    roles: [
      {
        title: "Professor",
        period: "2018 — 2025",
        summary:
          "Sete anos em sala de aula: a base para entender pessoas, traduzir problemas e comunicar soluções.",
      },
    ],
  },
  {
    name: "Artline Indústria e Comércio de Móveis",
    meta: "Aracaju, SE · 3 anos e 8 meses",
    roles: [{ title: "Almoxarife", period: "2011 — 2015" }],
  },
];


type EducationStatus = "Em andamento" | "Concluída" | "Contínuo";

const education: {
  title: string;
  type: string;
  school: string;
  period: string;
  status: EducationStatus;
}[] = [
  {
    title: "Data Science",
    type: "Pós-graduação lato sensu",
    school: "Descomplica Faculdade Digital",
    period: "2026",
    status: "Em andamento",
  },
  {
    title: "Análise e Desenvolvimento de Sistemas",
    type: "Graduação tecnológica",
    school: "Descomplica Faculdade Digital",
    period: "2023 — 2025",
    status: "Concluída",
  },
  {
    title: "Pedagogia",
    type: "Licenciatura",
    school: "UNOPAR",
    period: "2020 — 2022",
    status: "Concluída",
  },
  {
    title: "Programação",
    type: "Cursos e formações",
    school: "Alura",
    period: "Desde 2023",
    status: "Contínuo",
  },
];

const statusStyle: Record<EducationStatus, string> = {
  "Em andamento": "border-primary/30 bg-primary/10 text-primary",
  Concluída: "border-green-500/30 bg-green-500/10 text-green-600 dark:text-green-400",
  Contínuo: "border-border bg-muted text-muted-foreground",
};

// Seleção das certificações mais relevantes do LinkedIn para a stack atual
const certifications = [
  { name: "Full Cycle Developer", issuer: "Descomplica", year: "2025" },
  { name: "DevOps Strategist", issuer: "Descomplica", year: "2025" },
  { name: "Advanced Tester", issuer: "Descomplica" },
  { name: "BackEnd Developer", issuer: "Descomplica", year: "2024" },
  { name: "FrontEnd Developer", issuer: "Descomplica" },
  {
    name: "Formação Front-end: HTML, CSS, JavaScript e React",
    issuer: "Udemy",
    year: "2024",
  },
  {
    name: "Java completo: POO e projetos com Spring Boot",
    issuer: "Udemy",
    year: "2024",
  },
  { name: "Modelagem de Banco de Dados", issuer: "Alura", year: "2023" },
];

const skillGroups = [
  {
    title: "Back-end",
    Icon: Server,
    items: ["Node.js", "NestJS", "AdonisJS", "TypeScript", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Front-end e Mobile",
    Icon: Code2,
    items: ["React", "Next.js", "React Native", "Expo", "Tailwind CSS"],
  },
  {
    title: "Infra e Automação",
    Icon: Wrench,
    items: ["Docker", "Deploy em VPS", "n8n", "Git e GitHub"],
  },
  {
    title: "Engenharia e Competências",
    Icon: Users,
    items: [
      "Análise de requisitos",
      "Modelagem de dados",
      "Scrum e Kanban",
      "Comunicação",
      "Resolução de problemas",
    ],
  },
  {
    title: "Estudando agora",
    Icon: Sparkles,
    items: ["Java e Spring Boot", "Data Science"],
  },
];

function CompanyCard({ company }: { company: Company }) {
  return (
    <article className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <h3 className="text-lg font-bold">{company.name}</h3>
      <p className="text-sm text-muted-foreground">{company.meta}</p>

      <ol className="mt-5 space-y-6">
        {company.roles.map((role, index) => {
          const isLast = index === company.roles.length - 1;
          return (
            <li key={role.title + role.period} className="relative flex gap-4">
              {/* Linha do tempo entre os cargos da mesma empresa */}
              <div className="flex flex-col items-center">
                <span
                  className={`mt-1.5 h-3 w-3 shrink-0 rounded-full ring-4 ring-card ${
                    role.current ? "bg-primary" : "bg-muted-foreground/40"
                  }`}
                />
                {!isLast && <span className="-mb-6 mt-1 w-px flex-1 bg-border" />}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <h4 className="font-semibold leading-snug">{role.title}</h4>
                  {role.current && (
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">
                      Atual
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                  {role.period}
                </p>

                {role.summary && (
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {role.summary}
                  </p>
                )}

                {role.highlights?.map((group) => (
                  <div key={group.project ?? "itens"} className="mt-3">
                    {group.project && (
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                        {group.project}
                      </p>
                    )}
                    <ul className="mt-2 space-y-1.5">
                      {group.items.map((item) => (
                        <li key={item} className="flex gap-2.5 text-sm leading-relaxed">
                          <Check
                            size={15}
                            aria-hidden
                            className="mt-0.5 shrink-0 text-primary"
                          />
                          <span className="text-foreground/90">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                {role.tech && (
                  <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tecnologias">
                    {role.tech.map((t) => (
                      <li
                        key={t}
                        className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </article>
  );
}

const Experience = () => {
  return (
    <div className="w-full px-4 py-12 sm:px-6 sm:py-16">
      <main className="fade-up mx-auto max-w-6xl">
        {/* Cabeçalho */}
        <header className="mb-10 text-center md:text-left">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            Trajetória
          </p>
          <h1 className="mt-2 text-4xl font-extrabold leading-none md:text-5xl">
            MEU <span className="text-muted-foreground">PERCURSO</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-muted-foreground md:mx-0">
            Analista de Desenvolvimento de Sistemas que constrói produtos de ponta a ponta, da
            regra de negócio ao deploy. Antes da tecnologia, fui professor por 7
            anos, e trago dessa experiência a facilidade de entender pessoas e
            comunicar soluções.
          </p>
        </header>


        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Experiência */}
          <section className="lg:col-span-2" aria-labelledby="exp-title">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Briefcase size={20} aria-hidden />
              </span>
              <h2 id="exp-title" className="text-xl font-bold">
                Experiência
              </h2>
            </div>
            <div className="space-y-4">
              {companies.map((company) => (
                <CompanyCard key={company.name} company={company} />
              ))}
            </div>
          </section>

          {/* Formação e certificações */}
          {/* Mesmo padrão da coluna "Experiência" (título fora do card) para
              que títulos e cards das duas colunas fiquem alinhados */}
          <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
            <section aria-labelledby="edu-title">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <GraduationCap size={20} aria-hidden />
                </span>
                <h2 id="edu-title" className="text-xl font-bold">
                  Formação
                </h2>
              </div>
              <ol className="divide-y divide-border rounded-2xl border border-border bg-card px-5 py-1.5 sm:px-6">
                {education.map((item) => (
                  <li key={item.title} className="py-4">
                    {/* Status à direita do título: deixa claro o que está em curso */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                          {item.type}
                        </p>
                        <h3 className="mt-0.5 text-sm font-semibold leading-snug">
                          {item.title}
                        </h3>
                      </div>
                      <span
                        className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${statusStyle[item.status]}`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {item.school} · {item.period}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="cert-title">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Award size={20} aria-hidden />
                </span>
                <h2 id="cert-title" className="text-xl font-bold">
                  Certificações
                </h2>
              </div>
              <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                <ul className="space-y-3">
                  {certifications.map((cert) => (
                    <li key={cert.name} className="flex gap-2.5">
                      <Check size={15} aria-hidden className="mt-0.5 shrink-0 text-primary" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium leading-snug">{cert.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {cert.issuer}
                          {cert.year && ` · ${cert.year}`}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
                <a
                  href="https://www.linkedin.com/in/waldston-santana/details/certifications/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex text-sm font-medium text-primary hover:underline"
                >
                  Ver todas no LinkedIn →
                </a>
              </div>
            </section>
          </aside>
        </div>

        {/* Habilidades */}
        <h2 className="mb-5 mt-14 text-2xl font-bold">Habilidades</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map(({ title, Icon, items }) => (
            <div
              key={title}
              className="rounded-2xl border border-border bg-card p-5"
            >
              <div className="mb-3 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon size={18} aria-hidden />
                </span>
                <h3 className="font-semibold">{title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-muted px-3 py-1 text-sm text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Experience;
