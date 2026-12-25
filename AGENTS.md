<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Committee photos

When a photo is added or replaced in `public/images/members/`, or a member gets a `photo` in `src/lib/committee.ts`, make the matching portrait without being asked. `npm test` fails while one is missing.

1. Leave the original as it is. Look at it and measure, in pixels of the upright photo: the top of the hair, the bottom of the chin, the middle of the face from the left. Zoom into the head to be exact.
2. Run `scripts/portrait.py` (setup and arguments are at its top). It removes the background on this computer and writes `public/images/portraits/<slug>.webp`: 640x800, transparent, hair at 45px, chin at 545px, face centred. `<slug>` is the member's slug from `committee.ts`, which can differ from the photo's file name.
3. Look at the result on pale blue (`#dbe7fa`) beside another portrait: heads level, clean edges around hair, ears and glasses, nothing of the background left. Correct the measurements and run it again if needed. If it prints a warning, tell the user and suggest another photo.
4. Check `/en/about/committee` and the biography popup. Show the user the result before committing.

Only cut out, scale and place. Never retouch, regenerate or recolour the face, skin, hair or clothes, and never send the photos to an online service.
