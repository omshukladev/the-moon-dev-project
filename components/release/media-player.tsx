"use client";

import { useEffect, useRef, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/moving-border";
import { Clapperboard, Pause, Play, AudioLines, Volume2 } from "lucide-react";
import type { Release } from "@/lib/types";

interface Props {
  release: Release;
  tab: "trailer" | "audio";
  onTab: (t: "trailer" | "audio") => void;
}

function formatTime(sec: number) {
  const m = Math.floor(sec / 60).toString().padStart(2, "0");
  const s = Math.floor(sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export function MediaPlayer({ release, tab, onTab }: Props) {
  const [trailerOn, setTrailerOn] = useState(false);
  const [posterSrc, setPosterSrc] = useState(release.trailerPosterUrl);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [total, setTotal] = useState(0);
  const [volume, setVolume] = useState(80);

  useEffect(() => {
    setTrailerOn(false);
    setPosterSrc(release.trailerPosterUrl);
    setPlaying(false);
    setCurrent(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [release.slug, release.trailerPosterUrl]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume / 100;
  }, [volume]);

  const toggleAudio = async () => {
    const el = audioRef.current;
    if (!el) return;
    if (playing) {
      el.pause();
    } else {
      try {
        await el.play();
      } catch {
        return;
      }
    }
  };

  return (
    <section aria-label="Featured media player" className="w-full max-w-4xl mx-auto">
      <Button
        as="div"
        borderRadius="1rem"
        containerClassName="w-full h-auto p-px"
        className="bg-[#111113]/95 border-0 text-white p-6 flex-col items-stretch h-auto w-full"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 w-full">
          <Tabs value={tab} onValueChange={(v) => onTab(v as "trailer" | "audio")} className="w-auto">
            <TabsList className="bg-[#18181B] border border-white/10">
              <TabsTrigger value="trailer" className="rounded-md data-[state=active]:bg-[#E0E0FF] data-[state=active]:text-[#09090B]">
                <span className="inline-flex items-center gap-1.5">
                  <Clapperboard data-icon="inline-start" />
                  Official Trailer
                </span>
              </TabsTrigger>
              <TabsTrigger value="audio" className="rounded-md data-[state=active]:bg-[#E0E0FF] data-[state=active]:text-[#09090B]">
                <span className="inline-flex items-center gap-1.5">
                  <AudioLines data-icon="inline-start" />
                  Original Track
                </span>
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <span className="font-mono text-[11px] text-[#A1A1AA] uppercase">
            {release.specs.aspectRatio ?? "24 FPS · 2.39:1"}
          </span>
        </div>

        <Tabs value={tab} onValueChange={(v) => onTab(v as "trailer" | "audio")} className="w-full">
          <TabsContent value="trailer" className="w-full">
            <div className="relative aspect-video w-full rounded-md overflow-hidden bg-[#09090B] border border-white/10">
              {!trailerOn ? (
                <>
                  <img
                    key={posterSrc}
                    src={posterSrc}
                    alt="Official trailer still"
                    className="size-full object-cover"
                    onError={() => setPosterSrc("/images/fallback-cover.svg")}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/30 to-transparent flex flex-col justify-between p-4 sm:p-6">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full bg-[#09090B]/80 border border-white/10 font-mono text-[11px] text-white">
                        TEASER REEL
                      </span>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-2 my-auto">
                      <button
                        type="button"
                        onClick={() => setTrailerOn(true)}
                        aria-label="Play official trailer"
                        className="size-16 rounded-full bg-[#E0E0FF] text-[#09090B] flex items-center justify-center hover:scale-105 transition-transform"
                      >
                        <Play className="size-7" fill="currentColor" />
                      </button>
                      <span className="font-mono text-[11px] text-white uppercase tracking-wider">
                        Watch official trailer
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <iframe
                  src={`${release.trailerEmbedUrl}?autoplay=1&rel=0`}
                  title="Official trailer"
                  className="size-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          </TabsContent>

          <TabsContent value="audio" className="w-full">
            <div className="rounded-md bg-[#09090B] border border-white/10 p-6 flex flex-col gap-6">
              <audio
                key={release.audioUrl}
                ref={audioRef}
                src={release.audioUrl}
                preload="metadata"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setTotal(e.currentTarget.duration || 0)}
                onEnded={() => setPlaying(false)}
              />
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={toggleAudio}
                    aria-label={playing ? "Pause track" : "Play track"}
                    className="size-12 rounded-full bg-[#E0E0FF] text-[#09090B] flex items-center justify-center shrink-0 hover:scale-105 transition-transform"
                  >
                    {playing ? <Pause className="size-5" fill="currentColor" /> : <Play className="size-5" fill="currentColor" />}
                  </button>
                  <div className="min-w-0">
                    <h2 className="text-base font-medium text-white truncate">{release.trackTitle}</h2>
                    <p className="font-mono text-[11px] text-[#A1A1AA] uppercase">{release.trackMeta}</p>
                  </div>
                </div>
                <div className={`flex items-end gap-1 h-7 px-3 py-1.5 rounded-sm bg-[#111113] border border-white/10 w-fit ${playing ? "eq-playing" : ""}`} aria-hidden="true">
                  {[0, 180, 320, 120, 260, 90].map((d, i) => (
                    <span key={i} className={`eq-bar w-1 h-full rounded-full ${i % 3 === 0 ? "bg-[#818CF8]" : i % 3 === 1 ? "bg-[#E0E0FF]" : "bg-[#FBBF24]"}`} style={{ animationDelay: `${d}ms` }} />
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Slider
                  value={[current]}
                  max={total || 100}
                  step={1}
                  onValueChange={(v: number | readonly number[]) => {
                    const next = Array.isArray(v) ? v[0] ?? 0 : v;
                    const el = audioRef.current;
                    if (el) {
                      el.currentTime = next;
                      setCurrent(next);
                    }
                  }}
                  aria-label="Track progress"
                />
                <div className="flex items-center justify-between font-mono text-[11px] text-[#A1A1AA]">
                  <span>{formatTime(current)}</span>
                  <span>{formatTime(total)}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <span className="font-mono text-[11px] text-[#A1A1AA] uppercase">24-BIT / 96KHZ LOSSLESS</span>
                <div className="flex items-center gap-2">
                  <Volume2 className="size-4 text-[#A1A1AA]" />
                  <Slider
                    value={[volume]}
                    max={100}
                    step={1}
                    onValueChange={(v: number | readonly number[]) => setVolume(Array.isArray(v) ? v[0] ?? 80 : v)}
                    className="w-24"
                    aria-label="Audio volume"
                  />
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </Button>
    </section>
  );
}
