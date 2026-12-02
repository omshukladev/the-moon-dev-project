"use client";

import { ArrowUpRight, Music2, Cloud, Clapperboard, AtSign, Link2, Play } from "lucide-react";
import type { Release } from "@/lib/types";

function iconFor(name: string) {
  const n = name.toLowerCase();
  if (n.includes("youtube")) return Play;
  if (n.includes("spotify") || n.includes("apple") || n.includes("music")) return Music2;
  if (n.includes("sound") || n.includes("cloud")) return Cloud;
  if (n.includes("letter") || n.includes("film")) return Clapperboard;
  if (n.includes("x") || n.includes("social") || n.includes("at")) return AtSign;
  return Link2;
}

export function PlatformStrip({ release }: { release: Release }) {
  return (
    <section id="platforms" aria-labelledby="platforms-heading" className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 id="platforms-heading" className="font-mono text-xs text-[#A1A1AA] uppercase tracking-wider">
          Stream and follow
        </h2>
        <span className="font-mono text-[11px] text-[#A1A1AA]">AVAILABLE WORLDWIDE</span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
        {release.platformLinks.map((p) => {
          const Icon = iconFor(p.icon);
          return (
            <a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-md bg-[#111113]/85 border border-white/10 p-4 flex items-center justify-between hover:bg-[#18181B] hover:border-[#818CF8]/50 transition-colors"
            >
              <span className="flex items-center gap-2">
                <Icon className="size-4 text-white shrink-0" />
                <span className="text-[13px] font-medium text-white whitespace-nowrap">{p.label}</span>
              </span>
              <ArrowUpRight className="size-4 text-[#A1A1AA] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          );
        })}
      </div>
    </section>
  );
}
