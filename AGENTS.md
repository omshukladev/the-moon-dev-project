# AGENTS.md

This file is for coding agents working in this repo. The full working guide lives in AGENT.md. Read that file before changing code.

## Quick rules

1. Next.js App Router plus TypeScript plus Tailwind v4 plus shadcn plus Aceternity.
2. Dark Zinc theme only. Background layer stays pointer events none at z 0. Content at z 10.
3. Server routes must validate with Zod. Keep seed fallback working.
4. Credits with url are external links. Credits without url are plain text.
5. Run npx tsc --noEmit plus npm run build before push.
6. Update docs/users/session-log.md. Log errors in docs/users/major-error.md.
7. extra/ is git ignored reference only.
