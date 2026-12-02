import { z } from "zod";

const httpUrl = z
  .string()
  .min(1, "URL is required")
  .refine(
    (v) => v.startsWith("http://") || v.startsWith("https://"),
    "Use a full http or https URL"
  );

const imageUrl = z
  .string()
  .min(1, "Cover URL is required")
  .refine(
    (v) =>
      v.startsWith("http://") ||
      v.startsWith("https://") ||
      v.startsWith("/images/") ||
      v.startsWith("data:image/") ||
      v.startsWith("blob:"),
    "Use http, https, /images/ path, or uploaded file"
  );

const trailerUrl = z
  .string()
  .min(1, "Trailer URL is required")
  .refine(
    (v) =>
      v.startsWith("http://") ||
      v.startsWith("https://") ||
      v.startsWith("/videos/"),
    "Use a YouTube, Vimeo, or /videos/ URL"
  );

const audioUrlSchema = z
  .string()
  .min(1, "Audio URL is required")
  .refine(
    (v) =>
      v.startsWith("http://") ||
      v.startsWith("https://") ||
      v.startsWith("/audio/") ||
      v.startsWith("data:audio/") ||
      v.startsWith("blob:"),
    "Use http, https, /audio/ path, or uploaded file"
  );

const optionalHttpUrl = z
  .string()
  .trim()
  .optional()
  .refine(
    (v) => !v || v.startsWith("http://") || v.startsWith("https://"),
    "Credit link must start with http or https"
  );

const platformLinkSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1, "Label is required"),
  url: httpUrl,
  icon: z.string().min(1).default("link"),
});

const creditSchema = z.object({
  id: z.string().min(1),
  role: z.string().min(1, "Role is required"),
  name: z.string().min(1, "Name is required"),
  initials: z.string().min(1).max(4),
  accent: z.enum(["primary", "secondary"]).optional(),
  url: optionalHttpUrl,
});

const specsSchema = z.object({
  aspectRatio: z.string().optional(),
  audioMaster: z.string().optional(),
  tempoOrKey: z.string().optional(),
  colorSpace: z.string().optional(),
  lufs: z.string().optional(),
});

export const releaseSchema = z.object({
  title: z.string().min(1, "Title is required").max(120),
  type: z.enum(["film", "single"]).default("film"),
  date: z.string().min(1, "Date is required"),
  duration: z.string().min(1, "Duration is required"),
  formatSpec: z.string().min(1, "Format is required"),
  logline: z.string().min(1, "Logline is required").max(500),
  coverUrl: imageUrl,
  trailerPosterUrl: imageUrl,
  trailerEmbedUrl: trailerUrl,
  audioUrl: audioUrlSchema,
  trackTitle: z.string().min(1, "Track title is required"),
  trackMeta: z.string().min(1, "Track meta is required"),
  platformLinks: z.array(platformLinkSchema).min(1).max(12),
  credits: z.array(creditSchema).min(1).max(20),
  tools: z.array(z.string().min(1)).min(1).max(20),
  specs: specsSchema.default({}),
  directorNote: z.string().min(1, "Director note is required").max(1000),
});

export const releasePatchSchema = releaseSchema.partial().refine(
  (v) => Object.keys(v).length > 0,
  "Provide at least one field to update"
);

export type ReleaseInput = z.infer<typeof releaseSchema>;
export type ReleasePatch = z.infer<typeof releasePatchSchema>;

export function normalizeTrailerUrl(input: string): string {
  const v = input.trim();
  try {
    if (v.includes("youtube.com/watch")) {
      const u = new URL(v);
      const id = u.searchParams.get("v");
      if (id) return `https://www.youtube.com/embed/${id}`;
    }
    if (v.includes("youtu.be/")) {
      const id = v.split("youtu.be/")[1]?.split(/[?&#]/)[0];
      if (id) return `https://www.youtube.com/embed/${id}`;
    }
    if (v.includes("vimeo.com/") && !v.includes("/video/")) {
      const id = v.split("vimeo.com/")[1]?.split(/[?&#/]/)[0];
      if (id && /^\d+$/.test(id)) return `https://player.vimeo.com/video/${id}`;
    }
  } catch {
    return v;
  }
  return v;
}
