# Major error log

I update this file whenever a real build or runtime error appears. Each entry lists what broke, why, and how I fixed it.

## Template

### Date plus area
What you saw:
Why it happened:
How I fixed it:
Files touched:
Check: tsc clean yes or no, build clean yes or no

## 2026 12 02 Typecheck round 1

What you saw: 11 type errors across edit sheet, hero, media player, platform strip, top bar, moving border, store.
Why it happened: shadcn base UI uses new Select and Slider value types, Button has no asChild, lucide-react 1.86 has no Youtube export, store used bare fs path without node types, Aceternity moving border used untyped ref.
How I fixed it: typed Select onPick as string or null, replaced Button asChild with styled anchor, mapped YouTube to Play icon, typed Slider handlers as number or readonly number array, cast specs to ReleaseSpecs, changed store imports to node:fs and node:path, typed moving border ref as SVGRectElement.
Files touched: components/release/edit-sheet.tsx, hero.tsx, media-player.tsx, platform-strip.tsx, top-bar.tsx, release-page.tsx, components/ui/moving-border.tsx, lib/store.ts
Check: tsc clean yes after round 2, build clean yes

## 2026 12 02 Node types missing

What you saw: Cannot find module node:fs, node:path, process, even after npm install -D @types/node.
Why it happened: NODE_ENV=production in shell caused npm to skip dev deps install.
How I fixed it: ran NODE_ENV=development npm install --include=dev, verified node_modules/@types/node exists, then tsc passed.
Files touched: package.json, package-lock.json
Check: tsc clean yes, build clean yes

## 2026 12 02 Lucide icon gap

What you saw: Module lucide-react has no exported member Youtube.
Why it happened: installed lucide-react 1.86 uses new naming, no Youtube brand export.
How I fixed it: use Play icon for YouTube, Music2 for audio, Cloud for SoundCloud, Clapperboard for film, AtSign for social, Link2 fallback.
Files touched: components/release/platform-strip.tsx
Check: tsc clean yes, build clean yes
