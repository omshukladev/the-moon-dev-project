# UI flows

## Open and switch releases

1. You land on the page. The app fetches /api/releases and picks film first, then single.
2. You use Short Film and Music Single tabs in the top bar to change mode. The hero and player update. Film defaults to trailer tab. Single defaults to audio tab.
3. You use the release selector to pick any saved release. The URL updates with ?release=slug so Share copies the right view.

## Play trailer

1. You see poster art with a play button.
2. You press play. The app mounts a responsive iframe from trailerEmbedUrl and autoplays.
3. If embed is missing, you see a clean empty state with poster and text.

## Play track

1. You open Original Track tab.
2. You press play on the real audio element from audioUrl.
3. You scrub with Slider. You change volume with Slider. Time labels update. Equalizer bars animate while playing.
4. If audio is missing, you see a clean empty state.

## Edit and create

1. You press Edit Release to edit current. You press New or Create in the sheet to start blank.
2. The sheet shows sections for identity, cover and media URLs, track, platform links, credits with optional url, tools, specs, note.
3. You save. The app sends POST for new or PATCH for edit. On success you see a toast and the page refreshes from the API.
4. On validation error you see field messages and a toast with the first issue.

## Share

1. You press Share in the top bar or Copy in the footer.
2. The app copies location.href with current release slug.
3. You see a Sonner toast that says copied. If clipboard fails, the app still shows the URL in a toast.

## Fallbacks

1. Cover image error swaps to /images/fallback-cover.svg.
2. Poster image error hides poster and shows gradient plus play.
3. API down shows seed content with a notice that edits may not persist.
