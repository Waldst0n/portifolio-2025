"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { Maximize2, Play, X } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { isGif, isVideo } from "@/app/utils/common";
import type { Projeto } from "@/app/utils/projectsData";

type ProjectGalleryProps = {
  title: string;
  images: string[];
  video?: Projeto["video"];
};

type Media =
  | { kind: "youtube"; id: string; title: string; poster: string }
  | { kind: "file"; src: string };

/** Capa leve: o player do YouTube só é carregado quando a pessoa clica. */
function YouTubeSlide({ id, title, poster }: { id: string; title: string; poster: string }) {
  const [playing, setPlaying] = useState(false);

  // O player do YouTube não se redesenha quando a escala de pixels muda
  // (zoom do navegador ou modo dispositivo do DevTools) e fica encolhido
  // num canto. Nesse caso voltamos para a capa; um novo clique recarrega.
  useEffect(() => {
    if (!playing) return;
    const initialRatio = window.devicePixelRatio;
    const onResize = () => {
      if (window.devicePixelRatio !== initialRatio) setPlaying(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [playing]);

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 h-full w-full"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group absolute inset-0"
      aria-label={`Assistir ao vídeo: ${title}`}
    >
      <Image
        src={poster}
        alt=""
        fill
        sizes="(max-width: 1024px) 100vw, 1000px"
        priority
        className="object-cover"
      />
      <span className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/30" />
      <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-black shadow-2xl transition-transform group-hover:scale-110 sm:h-20 sm:w-20">
        <Play size={28} aria-hidden className="ml-1 fill-current" />
      </span>
    </button>
  );
}

export default function ProjectGallery({ title, images, video }: ProjectGalleryProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState<string | null>(null);

  const media: Media[] = [
    ...(video
      ? [{ kind: "youtube" as const, id: video.youtubeId, title: video.title, poster: video.poster }]
      : []),
    ...images.map((src) => ({ kind: "file" as const, src })),
  ];

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  // Fecha o lightbox com Esc e trava a rolagem enquanto aberto
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [lightbox, closeLightbox]);

  if (media.length === 0) {
    return (
      <div className="flex h-[220px] w-full items-center justify-center rounded-2xl border border-border bg-muted text-muted-foreground">
        Sem imagens disponíveis para este projeto.
      </div>
    );
  }

  return (
    <>
      <div className="rounded-2xl border border-border bg-card/60 p-2 shadow-2xl shadow-black/10 sm:p-3 dark:shadow-black/40">
        <Carousel setApi={setApi} className="w-full">
          <CarouselContent>
            {media.map((item, index) => (
              <CarouselItem key={item.kind === "youtube" ? item.id : item.src}>
                <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-muted">
                  {item.kind === "youtube" ? (
                    <YouTubeSlide id={item.id} title={item.title} poster={item.poster} />
                  ) : isVideo(item.src) ? (
                    <video
                      src={item.src}
                      controls
                      playsInline
                      preload="metadata"
                      className="absolute inset-0 h-full w-full object-contain"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setLightbox(item.src)}
                      className="group absolute inset-0 cursor-zoom-in"
                      aria-label={`Ampliar imagem ${index + 1} de ${media.length}`}
                    >
                      <Image
                        src={item.src}
                        alt={`${title}: tela ${index + 1}`}
                        fill
                        unoptimized={isGif(item.src)}
                        sizes="(max-width: 1024px) 100vw, 1000px"
                        priority={index === 0}
                        className="object-contain"
                      />
                      <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                        <Maximize2 size={16} aria-hidden />
                      </span>
                    </button>
                  )}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-3 hidden sm:inline-flex" />
          <CarouselNext className="right-3 hidden sm:inline-flex" />
        </Carousel>
      </div>

      {/* Miniaturas + contador */}
      <div className="mt-4 flex items-center gap-3">
        <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          {media.map((item, index) => {
            const thumb = item.kind === "youtube" ? item.poster : item.src;
            const showPlay = item.kind === "youtube" || isVideo(item.src);
            return (
              <button
                key={item.kind === "youtube" ? item.id : item.src}
                type="button"
                onClick={() => api?.scrollTo(index)}
                aria-label={`Ir para mídia ${index + 1}`}
                aria-current={current === index}
                className={`relative aspect-video w-20 shrink-0 overflow-hidden rounded-lg border-2 bg-muted transition-all sm:w-28 ${
                  current === index
                    ? "border-primary"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                {item.kind === "file" && isVideo(item.src) ? (
                  <span className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">
                    <Play size={18} aria-hidden />
                  </span>
                ) : (
                  <Image
                    src={thumb}
                    alt=""
                    fill
                    sizes="112px"
                    unoptimized={isGif(thumb)}
                    className="object-cover"
                  />
                )}
                {showPlay && item.kind === "youtube" && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/30 text-white">
                    <Play size={16} aria-hidden className="fill-current" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <span className="shrink-0 font-mono text-sm tabular-nums text-muted-foreground">
          {String(current + 1).padStart(2, "0")} /{" "}
          {String(media.length).padStart(2, "0")}
        </span>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Imagem ampliada"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <div className="relative flex max-h-[90vh] max-w-[92vw] items-center justify-center">
            <Image
              src={lightbox}
              alt={`${title}: imagem ampliada`}
              width={1920}
              height={1080}
              unoptimized={isGif(lightbox)}
              className="h-auto max-h-[90vh] w-auto rounded-lg object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              type="button"
              autoFocus
              className="absolute -right-2 -top-2 flex h-10 w-10 items-center justify-center rounded-full bg-background text-foreground shadow-md transition-colors hover:text-primary sm:-right-4 sm:-top-4"
              onClick={closeLightbox}
              aria-label="Fechar imagem ampliada"
            >
              <X size={18} aria-hidden />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
