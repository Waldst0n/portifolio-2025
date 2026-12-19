export type Plataforma = "Mobile" | "Web" | "API";

export type Projeto = {
  /** Slug usado na URL: /projectDetails/[id] */
  id: string;
  /** IDs antigos (numéricos) redirecionados para o slug em next.config.ts */
  legacyId?: string;
  title: string;
  category: string;
  role: string;
  status: string;
  /** Frase curta exibida no card da listagem */
  summary: string;
  description: string;
  detailDescription: string;
  highlights: string[];
  platforms: { type: Plataforma; label: string }[];
  /** Logo do projeto */
  thumbnail: string;
  /** Screenshot principal exibido no card e usado como imagem de Open Graph */
  cover: string;
  /** Vídeo de apresentação (YouTube), exibido como primeiro item da galeria */
  video?: { youtubeId: string; title: string; poster: string };
  /** Link público do projeto (site, loja de apps etc.) */
  link?: { label: string; href: string };
  /** Tela do app mobile (opcional), exibida em um frame de celular */
  mobileShot?: string;
  /** Cor de destaque da marca do projeto (hex de 6 dígitos) */
  accent: string;
  technology: string[];
  images: string[];
};

export const projetos: Projeto[] = [
  {
    id: "simpledu",
    title: "Simpledu",
    category: "Edtech · Gestão escolar",
    role: "Produto próprio · Fullstack",
    status: "Em produção",
    summary:
      "Gestão escolar completa, com app em React Native para professores e famílias.",
    description:
      "Produto próprio: sistema de gestão escolar para escolas particulares, com financeiro, secretaria, pedagógico e app em React Native para professores e famílias.",
    detailDescription:
      "O Simpledu é um sistema de gestão escolar para escolas particulares, da educação infantil ao ensino médio, pensado para equipes pequenas. Financeiro, secretaria, pedagógico e o app das famílias funcionam no mesmo sistema: o contrato da matrícula gera as faturas do ano, as notas lançadas viram boletim e o cadastro do aluno vira acesso no app. Ninguém digita a mesma coisa duas vezes.\n\nNo app, feito em React Native com Expo, o professor faz a chamada pelo celular e acessa diário, plano de aula, avaliações e pareceres. As famílias acompanham boletim, frequência, mensalidades e recados sem precisar ligar para a secretaria. O SimpleEstúdio usa inteligência artificial para montar folhas de atividades e provas alinhadas à BNCC, com a identidade visual da escola.",
    highlights: [
      "Em uso por escolas clientes: mais de 680 alunos com matrícula ativa e 6.700 faturas geradas",
      "Financeiro completo: o contrato da matrícula gera as faturas do ano, com multa, juros e carnê",
      "App em React Native (Expo) para professores e famílias: chamada, boletim, agenda e mensagens",
      "SimpleEstúdio: folhas e provas geradas com IA, alinhadas à BNCC",
    ],
    platforms: [
      { type: "Mobile", label: "App React Native" },
      { type: "Web", label: "Sistema web Next.js" },
      { type: "Web", label: "Portal das famílias" },
    ],
    thumbnail: "/projects/simpledu/logo.webp",
    cover: "/projects/simpledu/web-dashboard.webp",
    mobileShot: "/projects/simpledu/app-pedagogico.webp",
    video: {
      youtubeId: "lQDdXjaOwDQ",
      title: "Simpledu: apresentação do sistema de gestão escolar",
      poster: "/projects/simpledu/capa.webp",
    },
    link: { label: "Visitar simpledu.com.br", href: "https://simpledu.com.br" },
    accent: "#0a7a52",
    technology: ["React Native", "Expo", "Next.js", "React"],
    images: [
      "/projects/simpledu/app-showcase.webp",
      "/projects/simpledu/web-dashboard.webp",
      "/projects/simpledu/web-estudio.webp",
      "/projects/simpledu/app-familias.webp",
    ],
  },
  {
    id: "smart-minimercado",
    legacyId: "1",
    title: "Smart Minimercado",
    category: "Varejo · Autoatendimento",
    role: "Fullstack · Criado do zero",
    status: "Em produção",
    summary:
      "App em React Native, painel em Next.js e API em Express, tudo criado do zero.",
    description:
      "Minimercado inteligente criado do zero: app do cliente em React Native, painel administrativo em Next.js e API em Express.",
    detailDescription:
      "O Smart Minimercado é um minimercado inteligente pensado para facilitar a vida do cliente e modernizar a gestão de pequenos comércios. O cliente pode se cadastrar pelo aplicativo e, a partir desse acesso, navegar pelo catálogo de produtos atualizado, adicionar itens ao carrinho e realizar suas compras de forma totalmente automática, rápida e segura.\n\nA proposta é tornar o processo de compra prático, sem filas e sem complicações, enquanto o gestor do minimercado acompanha tudo em tempo real por meio de um painel administrativo intuitivo. O sistema também permite um controle eficiente de estoque, acompanhamento de vendas e histórico de compras, promovendo uma experiência digital completa para todos os envolvidos.",
    highlights: [
      "App do cliente em React Native com cadastro, catálogo, carrinho e compra",
      "Painel administrativo em Next.js com vendas e estoque em tempo real",
      "API em Express com PostgreSQL, do modelo de dados ao deploy",
    ],
    platforms: [
      { type: "Mobile", label: "App React Native" },
      { type: "Web", label: "Painel Next.js" },
      { type: "API", label: "API Express" },
    ],
    thumbnail:
      "https://res.cloudinary.com/dkutgs8py/image/upload/v1751227934/smart-mini-mercado_aviaq3.png",
    cover: "/projects/smart-minimercado/web-dashboard.webp",
    mobileShot: "/projects/smart-minimercado/app-inicio.webp",
    accent: "#00a63e",
    technology: [
      "React Native",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Tailwind",
    ],
    images: [
      "/projects/smart-minimercado/app-showcase.webp",
      "/projects/smart-minimercado/web-dashboard.webp",
      "/projects/smart-minimercado/web-analytics.webp",
      "/projects/smart-minimercado/web-estoques.webp",
      "/projects/smart-minimercado/web-produtos.webp",
    ],
  },
  {
    id: "playnee-ecossistema",
    legacyId: "2",
    title: "Playnee Ecossistema",
    category: "Ecossistema de vendas",
    role: "Fullstack · Evolução contínua",
    status: "Em produção",
    summary:
      "Ecossistema de vendas com CRM, conversas e automação, e app em React Native.",
    description:
      "Manutenção e evolução de um ecossistema de vendas com CRM, conversas e automação: desenvolvo diariamente novas features no sistema web e no app em React Native.",
    detailDescription:
      "Atuo no desenvolvimento full stack do Playnee Ecossistema, uma plataforma de vendas que reúne CRM, conversas omnichannel, automação, integração com WhatsApp e inteligência comercial. Sou responsável pela manutenção, evolução e implementação de novas funcionalidades tanto no backend quanto no frontend da solução.",
    highlights: [
      "Novas features entregues diariamente no app React Native e no sistema web",
      "Plataforma com automação comercial e integração com WhatsApp",
      "Atuação de ponta a ponta: back-end em AdonisJS e front-end em React",
    ],
    platforms: [
      { type: "Mobile", label: "App React Native" },
      { type: "Web", label: "Sistema web" },
      { type: "API", label: "API AdonisJS" },
    ],
    thumbnail:
      "https://res.cloudinary.com/dkutgs8py/image/upload/v1751227931/playnee_hruplb.png",
    cover: "/projects/playnee/web-kanban.webp",
    mobileShot: "/projects/playnee/app-painel.webp",
    link: { label: "Visitar playnee.com", href: "https://playnee.com/" },
    accent: "#0b4fd6",
    technology: [
      "React Native",
      "React",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "AdonisJs",
      "PostgreSQL",
      "Bootstrap",
    ],
    images: [
      "/projects/playnee/app-showcase.webp",
      "/projects/playnee/web-hub.webp",
      "/projects/playnee/web-kanban.webp",
    ],
  },
  {
    id: "tinbolt",
    legacyId: "3",
    title: "Tinbolt",
    category: "Edtech · Plataforma educacional",
    role: "Fullstack · App criado do zero",
    status: "Em produção",
    summary:
      "Plataforma educacional com app em React Native criado do zero e portal web.",
    description:
      "Plataforma educacional: criei do zero o app em React Native, entrego novas features na aplicação web e mantenho o back-end em AdonisJS.",
    detailDescription:
      "O Tinbolt é uma plataforma educacional inovadora que visa transformar a experiência de aprendizado. Desenvolvi do zero o aplicativo móvel em React Native, entrego novas funcionalidades na aplicação web para mentores e mantenho o back-end em AdonisJS. A plataforma permite que os usuários acessem cursos, interajam com conteúdos multimídia e participem de avaliações, tudo em um ambiente intuitivo e responsivo.",
    highlights: [
      "App mobile criado do zero em React Native",
      "Novas features contínuas na aplicação web para mentores",
      "Manutenção e evolução do back-end em AdonisJS",
    ],
    platforms: [
      { type: "Mobile", label: "App React Native" },
      { type: "Web", label: "Portal web" },
      { type: "API", label: "API AdonisJS" },
    ],
    thumbnail:
      "https://res.cloudinary.com/dkutgs8py/image/upload/v1751227937/tinbolt_xh8vvy.png",
    cover:
      "https://res.cloudinary.com/dkutgs8py/image/upload/v1751227939/tinbolt2_cjrfzq.png",
    mobileShot: "/projects/tinbolt/app-missoes.webp",
    link: { label: "Visitar tinbolt.com", href: "https://tinbolt.com/" },
    accent: "#14b8a6",
    technology: [
      "React Native",
      "React",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "AdonisJs",
      "PostgreSQL",
      "Bootstrap",
    ],
    images: [
      "/projects/tinbolt/app-showcase.webp",
      "https://res.cloudinary.com/dkutgs8py/image/upload/v1751227938/tinbolt1_fbwn38.png",
      "https://res.cloudinary.com/dkutgs8py/image/upload/v1751227939/tinbolt2_cjrfzq.png",
    ],
  },
];

export const getProjeto = (id: string) => projetos.find((p) => p.id === id);
