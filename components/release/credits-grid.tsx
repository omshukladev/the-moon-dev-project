"use client";

import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import type { Release } from "@/lib/types";

export function CreditsGrid({ release }: { release: Release }) {
  return (
    <section aria-labelledby="bento-heading" className="flex flex-col gap-4">
      <h2 id="bento-heading" className="font-mono text-xs text-[#A1A1AA] uppercase tracking-wider">
        Credits and production
      </h2>
      <BentoGrid className="max-w-none md:auto-rows-auto md:grid-cols-3">
        <BentoGridItem
          className="md:col-span-2 bg-[#111113]/90 border-white/10"
          title={<span className="text-white text-base">Release Credits</span>}
          description={
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 mt-4">
              {release.credits.map((c) => (
                <div key={c.id} className="flex items-center gap-3">
                  <Avatar className="size-9 bg-[#18181B] border border-white/10">
                    <AvatarFallback className={`font-mono text-[11px] ${c.accent === "secondary" ? "text-[#FBBF24]" : "text-[#E0E0FF]"} bg-transparent`}>
                      {c.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <dt className="font-mono text-[11px] text-[#A1A1AA] uppercase">{c.role}</dt>
                    <dd className="text-sm text-white">
                      {c.url ? (
                        <a
                          href={c.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-[#E0E0FF] underline decoration-white/20 underline-offset-4"
                        >
                          {c.name}
                          <ExternalLink className="size-3 text-[#A1A1AA]" />
                        </a>
                      ) : (
                        c.name
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          }
        />
        <BentoGridItem
          className="bg-[#111113]/90 border-white/10"
          title={<span className="text-white text-base">Production and AI Stack</span>}
          description={
            <div className="flex flex-col gap-4 mt-4">
              <div className="flex flex-wrap gap-2">
                {release.tools.map((t) => (
                  <Badge key={t} variant="secondary" className="bg-[#18181B] border border-white/10 text-white font-mono text-[11px]">
                    {t}
                  </Badge>
                ))}
              </div>
              <div className="pt-4 border-t border-white/10 flex items-center justify-between font-mono text-[11px] text-[#A1A1AA]">
                <span>COLOR: {release.specs.colorSpace ?? "ACEScct"}</span>
                <span>LUFS: {release.specs.lufs ?? "-14.0"}</span>
              </div>
              <div className="flex items-center justify-between font-mono text-[11px] text-[#A1A1AA]">
                <span>ASPECT: {release.specs.aspectRatio ?? "2.39:1"}</span>
                <span>{release.specs.audioMaster ?? "ATMOS"}</span>
              </div>
            </div>
          }
        />
        <BentoGridItem
          className="md:col-span-3 bg-[#111113]/90 border-white/10"
          title={<span className="font-mono text-[11px] text-[#FBBF24] uppercase tracking-wider">Behind the release · Director note</span>}
          description={
            <div className="mt-2">
              <blockquote className="font-display text-xl md:text-2xl text-white max-w-4xl">
                “{release.directorNote}”
              </blockquote>
            </div>
          }
        />
      </BentoGrid>
    </section>
  );
}
