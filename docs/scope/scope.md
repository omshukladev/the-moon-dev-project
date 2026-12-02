# Scope: The Moon Devs Studio Release Page

A studio release page for film and music drops. It serves fans who want to watch, listen and follow, plus studio staff who want to edit and share releases.

**Build approach:** Tracer Bullet (each slice works end to end through data plus API plus UI).
**Workflow:** Beta (after build you run verify then tests). The project default level of rigor.

_These are recommendations to keep your build orderly, not requirements. Skip anything that does not fit. You decide when a feature is done._

## At a glance

| # | Feature | Phase | Status |
|---|---------|-------|--------|
| 1 | Stack and architecture | Foundation | done |
| 2 | Coding standards and tooling | Foundation | done |
| 3 | Data model | Foundation | done |
| 4 | Design system and UI foundation | Foundation | done |
| 5 | Release viewing hero plus media player | Slice 1 | done |
| 6 | Platform links plus credits bento | Slice 2 | done |
| 7 | Edit and create release sheet plus API CRUD | Slice 3 | done |
| 8 | Release switcher plus share | Slice 4 | done |

## Foundations

### 1. Stack and architecture
Pick the app stack and scaffold a runnable page so later slices have a base.
Done when: the stack choice is noted and the page boots and builds clean.
- [ ] Decide the stack (spec): `/architect stack and architecture`

### 2. Coding standards and tooling
Capture style rules plus lint plus format plus type checks from the real scaffold.
Done when: root AGENTS.md reflects the real setup and checks run clean.
- [ ] Capture conventions plus tooling choices: `/audit`

### 3. Data model · needs a decision
Core release record with credits plus links, platform links, media URLs, specs.
Done when: releases support film and single types with no breaking reshapes later.
- [ ] Design it (spec): `/architect data model`

### 4. Design system and UI foundation · needs a decision
Dark Zinc theme plus fonts plus background layer plus base primitives.
Done when: theme tokens plus fonts plus background plus base components render as in the screenshot.
- [ ] Design it (spec): `/architect design system and UI foundation`

## Slice 1: Core release view

### 5. Release viewing hero plus media player
Cover art plus title plus logline plus trailer plus audio with real playback.
Done when: you can open a release and play trailer and track with live time and scrub.
- [ ] Build it: `/develop release viewing hero plus media player`

## Slice 2: Proof and context

### 6. Platform links plus credits bento
External follow links plus credits with link support plus stack specs plus note.
Done when: links open safely in new tabs and credits show link state cleanly.
- [ ] Build it: `/develop platform links plus credits bento`

## Slice 3: Studio editing

### 7. Edit and create release sheet plus API CRUD · needs a decision
Sheet form for all release fields with save to API plus validation plus toasts.
Done when: you can create and edit a release including thumbnail and credit links and see it persist.
- [ ] Design it (spec): `/architect edit and create release sheet plus API CRUD`

## Slice 4: Multiple releases

### 8. Release switcher plus share
Film and single switch plus release picker plus share link copy.
Done when: you can switch releases and copy a share URL that opens the same release.
- [ ] Build it: `/develop release switcher plus share`

## Deferred
Out of scope for the current pass, kept so the plan stays honest.
- **Library page**: browsable catalog view
- **Login accounts**: staff sign in for edits
- **File uploads**: direct media upload with storage
- **Analytics**: views plus plays tracking

## Legend

**The decision box.** Every feature carries exactly one, the subtask whose label ends with `(spec)`. Every other box is an execution box.

- **Next step** = the first unticked box (always a command or tracked milestone).
- **needs a decision** = run `/architect` first, else straight to `/develop` (or `/audit` for standards).
- **Atomic build tasks live in the specs `## Build plan`, not here**.
- **Status** `planned` to `in-progress` to `done`, plus `existing` (pre workflow) and `dropped` (de scoped, kept for history).
- **Pointer line** (`spec N · code in path`): added by `/architect` and `/develop`.
- **Workflow** header is the project default, what runs after `/develop`: **Beta** = `/check verify` then `/test`.
