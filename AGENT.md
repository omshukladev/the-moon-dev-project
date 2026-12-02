# AGENT notes for Moon Devs Release Page

You work in a Next.js App Router plus TypeScript plus Tailwind v4 repo. Dark Zinc theme only. Always keep background layer non interactive.

## Stack truth

1. App code lives in app/page.tsx plus components/release plus app/api/releases plus lib.
2. Data persists to data/releases.json with seed fallback in lib/seeds.ts. Never break seed fallback.
3. Validation lives in lib/validators.ts with Zod. Server routes must run Zod on POST and PATCH.
4. UI uses shadcn primitives from components/ui plus Aceternity wrappers. Never hand roll replicas.
5. Icons use lucide react only. No Material Symbols in new code.

## Theme rules

1. Page bg #09090B, cards #111113, borders white at 10 percent opacity.
2. Primary text #FAFAFA, muted #A1A1AA, accents #818CF8 plus #E0E0FF plus #FBBF24.
3. Fonts are Instrument Serif display, Inter body, JetBrains Mono meta, loaded in app/layout.tsx.
4. BackgroundLayer is fixed inset 0 z 0 pointer events none. Content is relative z 10.
5. Keep mobile clean at 390px with no horizontal scroll.

## Data rules

1. coverUrl and trailerPosterUrl allow https or /images/ paths.
2. trailerEmbedUrl normalizes YouTube watch, youtu.be, Vimeo into embed form in lib/validators.ts.
3. audioUrl allows https or /audio/ paths, wired to real HTMLAudioElement.
4. Credits with url render as external links with target blank plus rel noopener noreferrer plus link icon. Credits without url render plain.
5. DELETE protects seed items unless ?force=true.

## Workflow

1. Run npx tsc --noEmit before every commit.
2. Run npm run build before every push.
3. Update docs/users/session-log.md after each phase.
4. Log real errors in docs/users/major-error.md with cause plus fix plus files.
5. extra/ is ignored reference only. Never import from it.
6. NODE_ENV must be development or unset when installing dev deps, else @types/node skips install.
