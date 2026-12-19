import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ProjectNotFound() {
  return (
    <div className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="text-3xl font-extrabold">Projeto não encontrado</h1>
      <p className="text-muted-foreground">
        O projeto que você procura não existe ou foi removido.
      </p>
      <Link
        href="/projects"
        className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
      >
        <ArrowLeft size={18} aria-hidden />
        Ver todos os projetos
      </Link>
    </div>
  );
}
