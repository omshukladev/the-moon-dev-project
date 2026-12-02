"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FolderOpen, Upload } from "lucide-react";

interface Props {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  kind: "images" | "audio";
  placeholder?: string;
}

export function LocalFileField({ id, label, value, onChange, kind, placeholder }: Props) {
  const [options, setOptions] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let live = true;
    fetch("/api/uploads", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (!live) return;
        setOptions(kind === "audio" ? d.audio ?? [] : d.images ?? []);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [kind]);

  async function upload(file: File) {
    setBusy(true);
    try {
      const form = new FormData();
      form.set("file", file);
      form.set("kind", kind);
      const res = await fetch("/api/uploads", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) return;
      onChange(data.url);
      setOptions((p) => (p.includes(data.url) ? p : [data.url, ...p]));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? "https://... or /images/..."}
        className="bg-[#09090B] border-white/10 text-white"
      />
      <div className="flex flex-wrap items-center gap-2">
        <Select value={options.includes(value) ? value : ""} onValueChange={(v) => v && onChange(v)}>
          <SelectTrigger className="flex-1 min-w-40 bg-[#18181B] border-white/10 text-white" aria-label={`Pick local ${kind}`}>
            <FolderOpen data-icon="inline-start" className="size-4" />
            <SelectValue placeholder={options.length ? "Pick from folder" : "No local files yet"} />
          </SelectTrigger>
          <SelectContent className="bg-[#111113] text-white border-white/10 max-h-56">
            {options.map((o) => (
              <SelectItem key={o} value={o}>
                {o}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={busy}
          className="bg-[#18181B] border-white/10 text-white"
          onClick={() => document.getElementById(`${id}-file`)?.click()}
        >
          <Upload data-icon="inline-start" className="size-4" />
          {busy ? "Uploading" : "Upload"}
        </Button>
        <input
          id={`${id}-file`}
          type="file"
          accept={kind === "audio" ? "audio/*" : "image/*"}
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) upload(f);
            e.target.value = "";
          }}
        />
      </div>
    </div>
  );
}
