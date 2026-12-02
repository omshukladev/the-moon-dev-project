# API schema and types

## Core types

```ts
type ReleaseType = "film" | "single";

interface PlatformLink {
  id: string;
  label: string;
  url: string;
  icon: string;
}

interface Credit {
  id: string;
  role: string;
  name: string;
  initials: string;
  accent?: "primary" | "secondary";
  url?: string;
}

interface ReleaseSpecs {
  aspectRatio?: string;
  audioMaster?: string;
  tempoOrKey?: string;
  colorSpace?: string;
  lufs?: string;
}

interface Release {
  id: string;
  slug: string;
  title: string;
  type: ReleaseType;
  date: string;
  duration: string;
  formatSpec: string;
  logline: string;
  coverUrl: string;
  trailerPosterUrl: string;
  trailerEmbedUrl: string;
  audioUrl: string;
  trackTitle: string;
  trackMeta: string;
  platformLinks: PlatformLink[];
  credits: Credit[];
  tools: string[];
  specs: ReleaseSpecs;
  directorNote: string;
  createdAt: string;
  updatedAt: string;
  seed?: boolean;
}
```

## Validation rules

You validate with Zod on the server. Title and logline and coverUrl are required on create. Type defaults to film. URLs for cover and poster allow http, https, or /images/ paths. Trailer embed allows YouTube embed, YouTube watch, youtu.be, Vimeo player, Vimeo watch, or /videos/ path, and you normalize to embed form. Audio allows http, https, or /audio/ path. Credit url is optional and when present must be http or https. Platform url must be http or https.

PATCH accepts a partial of the create schema with at least one field.

## Endpoints

1. GET /api/releases?type=film|single
   Returns { releases: Release[] }. Filters by type when supplied.

2. POST /api/releases
   Body is full release minus id, slug, timestamps. Returns 201 with { release }.

3. GET /api/releases/[slug]
   Returns { release }. Returns 404 with { error: "Release not found" } when missing.

4. PATCH /api/releases/[slug]
   Body is partial release. Returns { release }. Returns 404 when missing, 400 when invalid.

5. DELETE /api/releases/[slug]
   Removes by slug. Seed items return 403 with { error } unless force=true query is set. Returns { ok: true } on success.
