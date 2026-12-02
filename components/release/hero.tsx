"use client";

import { useEffect, useState } from "react";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { Button } from "@/components/ui/button";
import { Headphones, Play } from "lucide-react";
import type { Release } from "@/lib/types";

interface Props {
  release: Release;
  onPrimary: () => void;
}

export function Hero({ release, onPrimary }: Props) {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setFailed(false);
  }, [release.coverUrl, release.slug]);
  const imgSrc = failed ? "/images/fallback-cover.svg" : release.coverUrl;
  const isFilm = release.type === "film";

  return (
    <section aria-labelledby="release-title" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      <div className="lg:col-span-5 flex justify-center lg:justify-start">
        <CardContainer className="py-0" containerClassName="py-0">
          <CardBody className="h-auto w-full max-w-sm rounded-lg bg-[#111113] border border-white/10 p-2.5 overflow-hidden">
            <CardItem translateZ={40} className={`relative w-full overflow-hidden rounded-md bg-[#18181B] ${isFilm ? "aspect-[3/4]" : "aspect-square"}`}>
              <img
                key={imgSrc}
                src={imgSrc}
                alt={`${release.title} cover art`}
                className="size-full object-cover"
                onError={() => setFailed(true)}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#09090B]/50 via-transparent to-[#E0E0FF]/10" aria-hidden="true" />
              <button
                type="button"
                onClick={onPrimary}
                aria-label="Play featured release"
                className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#09090B]/85 backdrop-blur-md border border-white/10 text-[#FAFAFA] font-mono text-xs hover:border-[#818CF8]/60"
              >
                <Play className="size-4 text-[#FBBF24]" fill="currentColor" />
                PREVIEW
              </button>
            </CardItem>
          </CardBody>
        </CardContainer>
      </div>

      <div className="lg:col-span-7 flex flex-col gap-6">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#A1A1AA] uppercase">
          <span className="px-2.5 py-1 rounded-sm bg-[#111113] border border-white/10 text-[#E0E0FF]">
            {release.type === "film" ? "AI SHORT FILM & OST" : "ELECTRONIC SINGLE"}
          </span>
          <span aria-hidden="true">·</span>
          <span>{release.date}</span>
          <span aria-hidden="true">·</span>
          <span>{release.duration}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#FBBF24]">{release.formatSpec}</span>
        </div>

        <h1 id="release-title" className="font-display text-5xl md:text-7xl text-[#FAFAFA] leading-none tracking-tight">
          <TextGenerateEffect words={release.title} className="font-display" />
        </h1>

        <p className="text-base text-[#A1A1AA] max-w-prose leading-relaxed">
          {release.logline}
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <HoverBorderGradient
            containerClassName="rounded-lg"
            as="button"
            onClick={onPrimary}
            className="bg-[#E0E0FF] text-[#09090B] font-medium px-6 py-3 flex items-center gap-2"
          >
            <Play className="size-4" fill="currentColor" />
            {isFilm ? "Watch Trailer" : "Play Track"}
          </HoverBorderGradient>

          <a
            href="#platforms"
            className="inline-flex items-center justify-center gap-2 px-5 h-11 rounded-lg bg-[#111113]/85 border border-white/10 text-[#FAFAFA] hover:bg-[#18181B] text-sm font-medium"
          >
            <Headphones data-icon="inline-start" className="size-4" />
            {isFilm ? "Listen on Spotify" : "Press Kit"}
          </a>
        </div>
      </div>
    </section>
  );
}
