"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Plus, Trash2 } from "lucide-react";
import type { Release, ReleaseType, PlatformLink, Credit, ReleaseSpecs } from "@/lib/types";

interface Props {
  open: boolean;
  onOpen: (v: boolean) => void;
  initial: Release | null;
  mode: "edit" | "create";
  onSaved: (r: Release) => void;
}

function uid(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

const emptyForm = (type: ReleaseType) => ({
  title: "",
  type,
  date: "DEC 2026",
  duration: "04:18",
  formatSpec: type === "film" ? "4K · DOLBY ATMOS" : "24-BIT · 118 BPM",
  logline: "",
  coverUrl: "/images/film-poster.svg",
  trailerPosterUrl: "/images/trailer-poster.svg",
  trailerEmbedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  trackTitle: "",
  trackMeta: "",
  platformLinks: [
    { id: uid("pl"), label: "YouTube", url: "https://youtube.com", icon: "youtube" },
    { id: uid("pl"), label: "Spotify", url: "https://open.spotify.com", icon: "spotify" },
  ] as PlatformLink[],
  credits: [
    { id: uid("c"), role: "Director", name: "", initials: "MD", accent: "primary" as const },
  ] as Credit[],
  tools: ["Runway Gen-3", "Ableton Live 12"],
  specs: { aspectRatio: "2.39:1", audioMaster: "DOLBY ATMOS", lufs: "-14.0" } as ReleaseSpecs,
  directorNote: "",
});

export function EditSheet({ open, onOpen, initial, mode, onSaved }: Props) {
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(() => emptyForm("film"));

  useEffect(() => {
    if (open && initial && mode === "edit") {
      setForm({
        title: initial.title,
        type: initial.type,
        date: initial.date,
        duration: initial.duration,
        formatSpec: initial.formatSpec,
        logline: initial.logline,
        coverUrl: initial.coverUrl,
        trailerPosterUrl: initial.trailerPosterUrl,
        trailerEmbedUrl: initial.trailerEmbedUrl,
        audioUrl: initial.audioUrl,
        trackTitle: initial.trackTitle,
        trackMeta: initial.trackMeta,
        platformLinks: initial.platformLinks,
        credits: initial.credits,
        tools: initial.tools,
        specs: initial.specs ?? {},
        directorNote: initial.directorNote,
      });
    }
    if (open && mode === "create") {
      setForm(emptyForm(initial?.type ?? "film"));
    }
  }, [open, initial, mode]);

  const set = (k: string, v: unknown) => setForm((f) => ({ ...f, [k]: v }));

  async function save() {
    setSaving(true);
    try {
      const url =
        mode === "edit" && initial
          ? `/api/releases/${initial.slug}`
          : "/api/releases";
      const res = await fetch(url, {
        method: mode === "edit" ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        const first =
          data?.issues?.fieldErrors
            ? Object.values(data.issues.fieldErrors).flat()[0]
            : data?.error;
        toast.error(typeof first === "string" ? first : "Save failed. Check fields.");
        return;
      }
      toast.success(mode === "edit" ? "Release updated" : "Release created");
      onSaved(data.release);
      onOpen(false);
    } catch {
      toast.error("Network error while saving");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpen}>
      <SheetContent side="right" className="bg-[#111113] border-white/10 text-white w-full sm:max-w-md overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="text-white">{mode === "edit" ? "Edit Release" : "Create Release"}</SheetTitle>
          <SheetDescription className="text-[#A1A1AA] font-mono text-[11px]">LIVE STUDIO PREVIEW</SheetDescription>
        </SheetHeader>

        <div className="flex flex-col gap-4 p-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="f-title">Release title</Label>
            <Input id="f-title" value={form.title} onChange={(e) => set("title", e.target.value)} className="bg-[#09090B] border-white/10 text-white" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-2">
              <Label>Type</Label>
              <Select value={form.type} onValueChange={(v) => set("type", v)}>
                <SelectTrigger className="bg-[#09090B] border-white/10 text-white"><SelectValue /></SelectTrigger>
                <SelectContent className="bg-[#111113] text-white border-white/10">
                  <SelectItem value="film">Short Film</SelectItem>
                  <SelectItem value="single">Music Single</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="f-date">Date</Label>
              <Input id="f-date" value={form.date} onChange={(e) => set("date", e.target.value)} className="bg-[#09090B] border-white/10 text-white font-mono" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-2">
              <Label htmlFor="f-dur">Duration</Label>
              <Input id="f-dur" value={form.duration} onChange={(e) => set("duration", e.target.value)} className="bg-[#09090B] border-white/10 text-white font-mono" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="f-fmt">Format</Label>
              <Input id="f-fmt" value={form.formatSpec} onChange={(e) => set("formatSpec", e.target.value)} className="bg-[#09090B] border-white/10 text-white font-mono" />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="f-log">Logline</Label>
            <Textarea id="f-log" rows={3} value={form.logline} onChange={(e) => set("logline", e.target.value)} className="bg-[#09090B] border-white/10 text-white" />
          </div>

          <Separator className="bg-white/10" />

          <div className="flex flex-col gap-2">
            <Label htmlFor="f-cover">Thumbnail / Cover URL</Label>
            <Input id="f-cover" value={form.coverUrl} onChange={(e) => set("coverUrl", e.target.value)} placeholder="https://... or /images/..." className="bg-[#09090B] border-white/10 text-white" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="f-poster">Trailer poster URL</Label>
            <Input id="f-poster" value={form.trailerPosterUrl} onChange={(e) => set("trailerPosterUrl", e.target.value)} className="bg-[#09090B] border-white/10 text-white" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="f-trailer">Trailer URL (YouTube / Vimeo)</Label>
            <Input id="f-trailer" value={form.trailerEmbedUrl} onChange={(e) => set("trailerEmbedUrl", e.target.value)} className="bg-[#09090B] border-white/10 text-white" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="f-audio">Audio URL</Label>
            <Input id="f-audio" value={form.audioUrl} onChange={(e) => set("audioUrl", e.target.value)} className="bg-[#09090B] border-white/10 text-white" />
          </div>

          <div className="grid grid-cols-1 gap-3">
            <div className="flex flex-col gap-2">
              <Label htmlFor="f-track">Track title</Label>
              <Input id="f-track" value={form.trackTitle} onChange={(e) => set("trackTitle", e.target.value)} className="bg-[#09090B] border-white/10 text-white" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="f-meta">Track meta</Label>
              <Input id="f-meta" value={form.trackMeta} onChange={(e) => set("trackMeta", e.target.value)} className="bg-[#09090B] border-white/10 text-white font-mono" />
            </div>
          </div>

          <Separator className="bg-white/10" />

          <div className="flex items-center justify-between">
            <Label>Platform links</Label>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="bg-[#18181B] border-white/10 text-white"
              onClick={() => set("platformLinks", [...form.platformLinks, { id: uid("pl"), label: "New link", url: "https://", icon: "link" }])}
            >
              <Plus data-icon="inline-start" /> Add
            </Button>
          </div>
          {form.platformLinks.map((p, i) => (
            <div key={p.id} className="grid grid-cols-[1fr_1fr_auto] gap-2 items-end">
              <div className="flex flex-col gap-1">
                <Label>Label</Label>
                <Input value={p.label} onChange={(e) => { const next = [...form.platformLinks]; next[i] = { ...p, label: e.target.value }; set("platformLinks", next); }} className="bg-[#09090B] border-white/10 text-white" />
              </div>
              <div className="flex flex-col gap-1">
                <Label>URL</Label>
                <Input value={p.url} onChange={(e) => { const next = [...form.platformLinks]; next[i] = { ...p, url: e.target.value }; set("platformLinks", next); }} className="bg-[#09090B] border-white/10 text-white" />
              </div>
              <Button type="button" variant="ghost" size="icon" className="text-[#A1A1AA]" onClick={() => set("platformLinks", form.platformLinks.filter((x) => x.id !== p.id))}>
                <Trash2 data-icon="inline-start" />
              </Button>
            </div>
          ))}

          <Separator className="bg-white/10" />

          <div className="flex items-center justify-between">
            <Label>Credits (name, role, link)</Label>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="bg-[#18181B] border-white/10 text-white"
              onClick={() => set("credits", [...form.credits, { id: uid("c"), role: "Role", name: "", initials: "XX", accent: "primary" as const }])}
            >
              <Plus data-icon="inline-start" /> Add
            </Button>
          </div>
          {form.credits.map((c, i) => (
            <div key={c.id} className="flex flex-col gap-2 rounded-md border border-white/10 p-3">
              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col gap-1">
                  <Label>Role</Label>
                  <Input value={c.role} onChange={(e) => { const next = [...form.credits]; next[i] = { ...c, role: e.target.value }; set("credits", next); }} className="bg-[#09090B] border-white/10 text-white" />
                </div>
                <div className="flex flex-col gap-1">
                  <Label>Name</Label>
                  <Input value={c.name} onChange={(e) => { const next = [...form.credits]; next[i] = { ...c, name: e.target.value }; set("credits", next); }} className="bg-[#09090B] border-white/10 text-white" />
                </div>
              </div>
              <div className="grid grid-cols-[1fr_1fr_auto] gap-2 items-end">
                <div className="flex flex-col gap-1">
                  <Label>Initials</Label>
                  <Input value={c.initials} onChange={(e) => { const next = [...form.credits]; next[i] = { ...c, initials: e.target.value }; set("credits", next); }} className="bg-[#09090B] border-white/10 text-white font-mono" />
                </div>
                <div className="flex flex-col gap-1">
                  <Label>Credit URL (optional)</Label>
                  <Input value={c.url ?? ""} placeholder="https://..." onChange={(e) => { const next = [...form.credits]; next[i] = { ...c, url: e.target.value }; set("credits", next); }} className="bg-[#09090B] border-white/10 text-white" />
                </div>
                <Button type="button" variant="ghost" size="icon" className="text-[#A1A1AA]" onClick={() => set("credits", form.credits.filter((x) => x.id !== c.id))}>
                  <Trash2 data-icon="inline-start" />
                </Button>
              </div>
            </div>
          ))}

          <div className="flex flex-col gap-2">
            <Label htmlFor="f-tools">Tools (comma separated)</Label>
            <Input id="f-tools" value={form.tools.join(", ")} onChange={(e) => set("tools", e.target.value.split(",").map((s) => s.trim()).filter(Boolean))} className="bg-[#09090B] border-white/10 text-white" />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="f-note">Director note</Label>
            <Textarea id="f-note" rows={4} value={form.directorNote} onChange={(e) => set("directorNote", e.target.value)} className="bg-[#09090B] border-white/10 text-white" />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <Button type="button" variant="outline" className="bg-[#18181B] border-white/10 text-[#A1A1AA]" onClick={() => onOpen(false)}>
              Cancel
            </Button>
            <Button type="button" disabled={saving} onClick={save} className="bg-[#E0E0FF] text-[#09090B] hover:bg-white">
              {saving ? "Saving..." : mode === "edit" ? "Apply Changes" : "Create Release"}
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
