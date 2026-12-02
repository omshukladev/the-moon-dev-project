# Product scope for The Moon Devs Studio Release Page

You are building a release page for a small studio. You can show a short film or a music single. You can watch a trailer. You can play a track. You can follow links. You can edit and share.

## Who you serve

1. Fans who want to watch and listen and follow.
2. Studio staff who want to update art and text and links and share.

## Modes

1. Short film mode with trailer focus.
2. Music single mode with audio focus.
You may switch modes from the top bar. The player tab follows the mode.

## Core use cases

1. You open a release and see cover art and title and logline.
2. You play the trailer in the media frame.
3. You play the track with scrub and volume and live time.
4. You open platform links in new tabs.
5. You read credits and stack and note.
6. You press Share and copy the link and see a toast.
7. You press Edit or Create and update fields and save through the API.

## Release fields

1. Identity: title, type (film or single), date text, duration text, format text, logline.
2. Cover: coverUrl plus trailerPosterUrl. Both may be remote links starting with http or https, or local paths starting with /images/.
3. Media: trailerEmbedUrl for video embed, audioUrl for audio file.
4. Track: trackTitle, trackMeta.
5. Platform links: list of items with id and label and url and icon name.
6. Credits: list of items with id and role and name and initials and optional accent and optional url.
7. Studio: tools list, specs (aspectRatio, audioMaster, tempoOrKey, colorSpace, lufs), directorNote.

## Credit link rule

1. When a credit has a url, you render it as an external link that opens in a new tab with safe rel. You show a small link icon.
2. When a credit has no url, you render plain text with no link styling.

## Non goals for now

1. No login. Editing is open for studio demo.
2. No file upload. You paste URLs only.
3. No catalog page. You use a switcher on the same page.
4. No analytics. You focus on viewing and editing and sharing.

## Success checks

1. You can switch film and single and media follows.
2. You can play trailer and audio for real with no fake timers.
3. You can save edits and create new releases and see them persist.
4. You can copy a share link and open the same release from it.
5. The page builds clean with type check and production build passing.
