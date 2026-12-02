# Testing plan

## API checks

1. GET /api/releases returns seeds when store is empty.
2. GET with ?type=film returns only film items.
3. POST with valid body returns 201 and new slug.
4. POST with bad URL returns 400 with field error.
5. GET missing slug returns 404 JSON.
6. PATCH updates title and keeps other fields.
7. DELETE seed without force returns 403. DELETE with force or non seed returns ok.

You verify with curl or a small script after dev server boots.

## UI checks

1. Hero shows cover, title, logline, meta row.
2. Mode switch changes hero and default player tab.
3. Trailer play mounts iframe. Audio play advances time and scrub works.
4. Platform links open in new tabs with safe rel.
5. Credits with url render as links with icon. Credits without url render as plain text.
6. Edit sheet saves and toast appears. Create sheet creates and selector updates.
7. Share copies URL and toast appears.
8. Background layer has pointer events none and does not block clicks.

## Build checks

1. Run npx tsc --noEmit and fix all type errors.
2. Run npm run build and ensure success.
3. Open page at 390px and 1280px and confirm no horizontal scroll.
4. Check console for errors during trailer and audio play.

## Manual sign off

You pass when API checks plus UI checks plus build checks all pass, and docs/session-log.md notes the run.
