"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Clapperboard, Disc3, Pencil, Share2 } from "lucide-react";
import type { Release } from "@/lib/types";

interface Props {
  releases: Release[];
  active: Release;
  mode: "film" | "single";
  onMode: (m: "film" | "single") => void;
  onPick: (slug: string | null) => void;
  onShare: () => void;
  onEdit: () => void;
  onCreate: () => void;
}

export function TopBar({ releases, active, mode, onMode, onPick, onShare, onEdit, onCreate }: Props) {
  return (
    <header className="sticky top-0 z-40 px-4 pt-4">
      <div className="mx-auto max-w-6xl rounded-full border border-white/10 bg-[#111113]/85 px-4 py-2.5 backdrop-blur-md flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <a href="#top" className="flex items-center gap-2 text-[#FAFAFA] hover:text-[#E0E0FF]">
            <span className="size-2.5 shrink-0 rounded-full bg-[#E0E0FF]" aria-hidden="true" />
            <span className="font-mono text-xs tracking-wider uppercase whitespace-nowrap">
              THE MOON DEVS · RELEASES
            </span>
          </a>
          <Badge variant="secondary" className="hidden sm:inline-flex bg-[#18181B] border border-white/10 text-[#FBBF24] font-mono text-[11px]">
            <span className="mr-1.5 inline-block size-1.5 rounded-full bg-[#FBBF24] animate-pulse" aria-hidden="true" />
            NOW STREAMING
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <div role="tablist" aria-label="Release mode" className="inline-flex items-center p-1 rounded-full bg-[#09090B] border border-white/10">
            <button
              role="tab"
              aria-selected={mode === "film"}
              onClick={() => onMode("film")}
              className={`px-3 py-1 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors ${mode === "film" ? "bg-[#18181B] text-[#FAFAFA]" : "text-[#A1A1AA] hover:text-[#FAFAFA]"}`}
            >
              <span className="inline-flex items-center gap-1.5">
                <Clapperboard data-icon="inline-start" className="size-4" />
                Short Film
              </span>
            </button>
            <button
              role="tab"
              aria-selected={mode === "single"}
              onClick={() => onMode("single")}
              className={`px-3 py-1 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors ${mode === "single" ? "bg-[#18181B] text-[#FAFAFA]" : "text-[#A1A1AA] hover:text-[#FAFAFA]"}`}
            >
              <span className="inline-flex items-center gap-1.5">
                <Disc3 data-icon="inline-start" className="size-4" />
                Music Single
              </span>
            </button>
          </div>

          <Select value={active.slug} onValueChange={onPick}>
            <SelectTrigger className="w-auto max-w-48 gap-2 rounded-full bg-[#18181B] border-white/10 text-[#FAFAFA] px-4" aria-label="Select release">
              <SelectValue placeholder="Release" />
            </SelectTrigger>
            <SelectContent className="min-w-64 rounded-xl bg-[#111113]/95 border-white/10 text-[#FAFAFA] backdrop-blur-md p-1.5">
              {releases.map((r) => (
                <SelectItem key={r.slug} value={r.slug} className="rounded-lg px-3 py-2.5 focus:bg-[#18181B]">
                  <span className="flex flex-col gap-0.5 text-left">
                    <span className="truncate text-[13px] font-medium">{r.title}</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">{r.type === "film" ? "Short film" : "Music single"} · {r.date}</span>
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button variant="outline" size="sm" onClick={onShare} className="rounded-full bg-[#18181B] border-white/10 text-[#FAFAFA] hover:bg-[#232326]">
            <Share2 data-icon="inline-start" />
            <span className="hidden md:inline">Share</span>
          </Button>

          <Button variant="outline" size="sm" onClick={onEdit} className="rounded-full bg-[#18181B] border-white/10 text-[#FAFAFA] hover:bg-[#232326]">
            <Pencil data-icon="inline-start" />
            <span className="hidden md:inline">Edit Release</span>
          </Button>

          <Button variant="secondary" size="sm" onClick={onCreate} className="rounded-full hidden lg:inline-flex">
            New
          </Button>
        </div>
      </div>
    </header>
  );
}
