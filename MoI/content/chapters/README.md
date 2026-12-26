# Master of Imagination — chapter source

This folder holds the public text of new chapters for
*Master of Imagination: The App*. Reading is free.

## Publishing a new chapter (no app update needed)

1. Save the approved chapter text here as `chapter-<number>.txt`
   (for example `chapter-23.txt`).
2. Append an entry to `../manifest.json` in the `chapters` array:
   - `number`: the chapter number
   - `title`: the chapter title
   - `textResource`: `null`
   - `textURL`: `https://daveytodd.app/MoI/content/chapters/chapter-<number>.txt`
   - `audioURL`: `null` (narration is a paid unlock — never put
     chapter audio on this public site)
   - `durationSeconds`: narration length in seconds, or `null`
   - `freeAudio`: `false` unless David says otherwise
   - `mature`: `true`/`false`
   - `videoURL`: `null`
3. Update the manifest `updated` date.
4. Commit and push. GitHub Pages publishes automatically, and the
   app picks the new chapter up on next launch, badged NEW.

Only publish a chapter after David has approved the final text.
