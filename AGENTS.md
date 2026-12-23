<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md

**infinitelives.io**: the studio's static Next.js site, exported to Firebase Hosting (`sil008` prod, `sil008-dev` for review). Art comes from `cdn.infinitelives.io`.

Product legal pages live on each product's own site and are linked from here, never copied.

Comment examples for this repo are in [docs/COMMENTS.md](docs/COMMENTS.md). Hard constraints in comments are CAPITALISED.

## Gotchas

- CDN files are cached immutably for a year: new art is a new filename.
- Contracts with `../sil006` and `../sil_common` are commented at the use site, including which side is the source of truth.
- `make deploy-cdn` first pulls listed files, so a deploy can't drop published art. Commit `cdn.manifest` after.
- Commit to dev. `/prod sil008` writes release notes (`src/content/release_notes.json`, voice in `docs/VOICE.md`) and bumps the patch version before shipping.
- Keep every page Prettier-clean: run `bash tool/test.sh sil008 format <paths>` after editing, sub agents included. `make test` fails on unformatted files.
- Privacy and terms are public HTML, never markdown or behind a login.
