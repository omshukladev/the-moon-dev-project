"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast, Toaster } from "sonner";
import { BackgroundLayer } from "@/components/release/background-layer";
import { TopBar } from "@/components/release/top-bar";
import { Hero } from "@/components/release/hero";
import { MediaPlayer } from "@/components/release/media-player";
import { PlatformStrip } from "@/components/release/platform-strip";
import { CreditsGrid } from "@/components/release/credits-grid";
import { EditSheet } from "@/components/release/edit-sheet";
import { Button } from "@/components/ui/button";
import { Link2 } from "lucide-react";
import type { Release } from "@/lib/types";

export default function ReleasePage() {
  const [releases, setReleases] = useState<Release[]>([]);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [mode, setMode] = useState<"film" | "single">("film");
  const [tab, setTab] = useState<"trailer" | "audio">("trailer");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetMode, setSheetMode] = useState<"edit" | "create">("edit");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async (keepSlug?: string | null) => {
    try {
      const params = new URLSearchParams(window.location.search);
      const wanted = keepSlug ?? params.get("release") ?? localStorage.getItem("moon:active-release");
      const res = await fetch("/api/releases", { cache: "no-store" });
      const data = await res.json();
      const list: Release[] = data.releases ?? [];
      setReleases(list);
      const first =
        list.find((r) => r.slug === wanted) ??
        (keepSlug ? list.find((r) => r.slug === keepSlug) : undefined) ??
        (wanted ? list.find((r) => r.slug === wanted) : undefined) ??
        list.find((r) => r.type === "film") ??
        list[0];
      if (first) {
        setActiveSlug(first.slug);
        setMode(first.type);
        setTab(first.type === "film" ? "trailer" : "audio");
        localStorage.setItem("moon:active-release", first.slug);
      }
    } catch {
      toast.error("Could not load releases");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const active = useMemo(
    () => releases.find((r) => r.slug === activeSlug) ?? releases[0] ?? null,
    [releases, activeSlug]
  );

  const pickMode = (m: "film" | "single") => {
    setMode(m);
    setTab(m === "film" ? "trailer" : "audio");
    const next = releases.find((r) => r.type === m);
    if (next) {
      setActiveSlug(next.slug);
      const url = new URL(window.location.href);
      url.searchParams.set("release", next.slug);
      window.history.replaceState(null, "", url.toString());
    }
  };

  const pickRelease = (slug: string | null) => {
    if (!slug) return;
    const r = releases.find((x) => x.slug === slug);
    if (!r) return;
    setActiveSlug(slug);
    setMode(r.type);
    setTab(r.type === "film" ? "trailer" : "audio");
    localStorage.setItem("moon:active-release", slug);
    const url = new URL(window.location.href);
    url.searchParams.set("release", slug);
    window.history.replaceState(null, "", url.toString());
  };

  const share = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // clipboard may be blocked, toast still shows URL
    }
    toast.success("Release link copied to clipboard");
  };

  const scrollToPlayer = () => {
    document.getElementById("media-player-section")?.scrollIntoView({ behavior: "smooth", block: "center" });
    if (active) setTab(active.type === "film" ? "trailer" : "audio");
  };

  if (loading) {
    return (
      <div className="relative z-10 min-h-screen flex items-center justify-center text-[#A1A1AA] font-mono text-sm">
        Loading studio releases...
      </div>
    );
  }

  if (!active) {
    return (
      <div className="relative z-10 min-h-screen flex items-center justify-center text-[#A1A1AA]">
        No releases found.
      </div>
    );
  }

  return (
    <>
      <BackgroundLayer />
      <div className="relative z-10 min-h-screen flex flex-col">
        <TopBar
          releases={releases}
          active={active}
          mode={mode}
          onMode={pickMode}
          onPick={pickRelease}
          onShare={share}
          onEdit={() => {
            setSheetMode("edit");
            setSheetOpen(true);
          }}
          onCreate={() => {
            setSheetMode("create");
            setSheetOpen(true);
          }}
        />

        <main id="top" className="flex-1 w-full max-w-6xl mx-auto px-6 py-16 flex flex-col gap-16">
          <Hero release={active} onPrimary={scrollToPlayer} />

          <div id="media-player-section">
            <MediaPlayer release={active} tab={tab} onTab={setTab} />
          </div>

          <PlatformStrip release={active} />
          <CreditsGrid release={active} />
        </main>

        <footer className="relative border-t border-white/10 bg-[#111113]/60 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 font-mono text-[11px] text-[#A1A1AA]">
              <span className="text-white">Built for The Moon Devs Studio</span>
              <span aria-hidden="true">·</span>
              <span>© 2026 THE MOON DEVS STUDIO. ALL RIGHTS RESERVED.</span>
            </div>
            <Button variant="outline" size="sm" onClick={share} className="bg-[#18181B] border-white/10 text-white font-mono text-[11px]">
              <Link2 data-icon="inline-start" />
              Copy Embed / Share Link
            </Button>
          </div>
        </footer>
      </div>

      <EditSheet
        open={sheetOpen}
        onOpen={setSheetOpen}
        initial={active}
        mode={sheetMode}
        onSaved={(r) => {
          setReleases((prev) => {
            const exists = prev.some((x) => x.slug === r.slug);
            if (exists) return prev.map((x) => (x.slug === r.slug ? r : x));
            return [...prev, r];
          });
          setActiveSlug(r.slug);
          setMode(r.type);
          setTab(r.type === "film" ? "trailer" : "audio");
          localStorage.setItem("moon:active-release", r.slug);
          const url = new URL(window.location.href);
          url.searchParams.set("release", r.slug);
          window.history.replaceState(null, "", url.toString());
          load(r.slug);
        }}
      />
      <Toaster richColors position="bottom-right" />
    </>
  );
}
