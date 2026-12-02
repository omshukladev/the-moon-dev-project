# Technical design for Release Page

## Stack

You use Next.js App Router with TypeScript. You use Tailwind CSS v4 with CSS first theme. You use shadcn/ui for base primitives. You use Aceternity UI for background and motion. You use Zod for API validation. You use lucide react for icons. You store data in data/releases.json with seed fallback.

## App shape

You keep a single page at app/page.tsx that loads releases from the API. You keep API routes under app/api/releases. You keep UI pieces under components/release. You keep validation under lib/validators. You keep data access under lib/store.

## Theme

Background is #09090B. Cards use #111113. Borders are subtle white at low opacity. Primary text is #FAFAFA. Muted text is #A1A1AA. Accents are lunar indigo #818CF8 plus pale #E0E0FF plus amber #FBBF24.

Fonts are Instrument Serif for display, Inter for body, JetBrains Mono for meta. You load them with next/font/google and expose CSS vars.

## Background layer rules

You render one fixed layer with pointer events none and z index 0 and overflow hidden. Inside you place dot plus grid with radial mask, plus Aceternity Spotlight, plus Aceternity Background Beams. All content sits in relative z 10 so clicks pass through.

## Data rules

The server owns releases.json. If the file is missing, you fall back to built in seeds so the page still works. POST creates a slug from title plus short id. PATCH updates only supplied fields. DELETE removes by slug but protects seed items with a clean message unless forced.

URL rules: coverUrl and trailerPosterUrl accept http or https URLs or paths starting with /images/. trailerEmbedUrl must normalize YouTube watch or youtu.be or Vimeo links into embed form. audioUrl must be a playable http or https file or local path.

## Error behavior

API returns JSON with error message and status code. GET missing slug returns 404. Bad body returns 400 with field detail. UI shows Sonner toast on save or copy or error. Images have fallback art on error. Trailer shows poster until play, then mounts iframe. Audio shows empty state if src missing.

## Layering and safety

Client components that use state or browser APIs carry use client. Server routes never trust client input and always run Zod. External links always use target blank plus rel noopener noreferrer. No secrets in client code.
