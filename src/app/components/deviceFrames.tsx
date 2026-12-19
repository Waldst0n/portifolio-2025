import Image from "next/image";
import { Monitor, Server, Smartphone, type LucideIcon } from "lucide-react";
import type { Plataforma } from "../utils/projectsData";

export const platformIcons: Record<Plataforma, LucideIcon> = {
  Mobile: Smartphone,
  Web: Monitor,
  API: Server,
};

type FrameProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/** Frame de smartphone para telas do app mobile (React Native). */
export function PhoneFrame({
  src,
  alt,
  sizes,
  priority,
  className = "",
}: FrameProps) {
  return (
    // Proporção das capturas do app (1080x2275, ~9:19). Cantos em % (relativos
    // ao próprio elemento); a borda é fixa porque padding em % usaria a
    // largura do container pai.
    <div
      className={`aspect-[1080/2275] rounded-[16%/7.6%] bg-neutral-950 p-[3px] shadow-2xl shadow-black/50 ring-1 ring-white/20 ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[13%/6.2%] bg-black">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}
