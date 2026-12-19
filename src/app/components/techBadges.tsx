"use client";

// react-icons depende de React Context, por isso este componente é client-only.
import {
  SiAdonisjs,
  SiBootstrap,
  SiExpo,
  SiExpress,
  SiJavascript,
  SiNextdotjs,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { FaNodeJs } from "react-icons/fa";
import { TbBrandReactNative } from "react-icons/tb";
import type { IconType } from "react-icons";

const technologyIcons: Record<string, IconType> = {
  "React Native": TbBrandReactNative,
  Expo: SiExpo,
  React: SiReact,
  "Next.js": SiNextdotjs,
  Tailwind: SiTailwindcss,
  Express: SiExpress,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  "Node.js": FaNodeJs,
  PostgreSQL: SiPostgresql,
  Bootstrap: SiBootstrap,
  AdonisJs: SiAdonisjs,
};

type TechBadgesProps = {
  technology: string[];
  /** Quantidade máxima exibida; o restante vira um contador "+N" */
  max?: number;
  size?: "sm" | "md";
};

export default function TechBadges({
  technology,
  max,
  size = "sm",
}: TechBadgesProps) {
  const visible = max ? technology.slice(0, max) : technology;
  const hidden = technology.length - visible.length;

  const pill =
    size === "sm"
      ? "gap-1.5 px-2.5 py-1 text-xs"
      : "gap-2 px-3 py-1.5 text-sm";
  const iconSize = size === "sm" ? 13 : 15;

  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tecnologias utilizadas">
      {visible.map((tech) => {
        const Icon = technologyIcons[tech];
        const isRN = tech === "React Native";
        return (
          <li
            key={tech}
            className={`inline-flex items-center rounded-full border font-medium ${pill} ${
              isRN
                ? "border-primary/30 bg-primary/10 text-primary"
                : "border-border bg-muted/60 text-muted-foreground"
            }`}
          >
            {Icon && <Icon size={iconSize} aria-hidden />}
            {tech}
          </li>
        );
      })}
      {hidden > 0 && (
        <li
          className={`inline-flex items-center rounded-full border border-dashed border-border font-medium text-muted-foreground ${pill}`}
          title={technology.slice(visible.length).join(", ")}
        >
          +{hidden}
        </li>
      )}
    </ul>
  );
}
