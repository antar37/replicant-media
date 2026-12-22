# CLAUDE.md

This file provides guidance to Claude Code when working with code in this repository.

## Commands

- `pnpm dev` - local dev server
- `pnpm build` - static export to `out/`
- `pnpm lint` - ESLint (`eslint-config-next`, flat config). Must pass: CI runs it before deploy.
- `pnpm test` - Node test runner over `tests/*.test.mjs`
- `pnpm build:worker` / `pnpm deploy:worker` - rebuild the OG image, export, and deploy the Cloudflare Worker
- Use `corepack pnpm ...` if `pnpm` is not on PATH. The package manager is pinned in `package.json`; `pnpm-lock.yaml` is committed.

## What this site is

Static Next.js (Pages Router, `output: "export"`) marketing site for Replicant Media, served by a Cloudflare Worker. It should make the business concrete: websites, SEO, Google Ads, reporting, and practical automations for owner-led service businesses. Avoid vague "digital solutions" language.

Pages: `/` (`pages/index.js`), five service pages rendered by `components/ServiceLanding.js` from `lib/seo-pages.js`, `/work` (`lib/portfolio.mjs`), `/starthere` (contact form), and `404`.

## Design system

Dark CRT terminal look. Keep the strong grid, big condensed type, black/cream/green palette, and sharp 2px borders.

- Palette (names are historical, see `tailwind.config.js`): `bone` = near-black background (#030303), `ink` = cream text (#F2F2E8), `acid` = green accent (#7CFF9B).
- Type: `font-display` = Big Shoulders for uppercase headlines; `font-mono` / `font-sans` = Space Mono. Both are self-hosted through `next/font` in `pages/_app.js`; in CSS use `var(--font-mono)` / `var(--font-display)`, never the literal family name.
- Scanlines, noise, vignette and the rounded screen frame live in `styles/globals.css`.
- Buttons: `.btn-ink`, `.btn-acid`. Links: `.brutal-link`, `.card-link`. Form: `.field`, `.chip` (checkbox chips styled with `:has(:checked)`).
- Hover: hard colour flips on `.flip-card`.

## Copy rules

- The hero headline names the offer. One short paragraph under it.
- One name per action: links to the form say "Start a brief"; the submit button says "Send brief".
- No decorative numbering (01/02, §, roman numerals), no invented stats, no status badges.
- Keep tooling out of visitor copy: do not mention Jotform, Cloudflare or the Worker in the UI or in error pages.
- Never invent outcomes, timings or proof. Project descriptions in `lib/portfolio.mjs` describe the public sites only.

## Interactive pieces

- `components/Cursor.js` mounts once in `Container.js`. It adds `has-custom-cursor` to `<html>`; the native cursor is hidden only while that class is set. It stays off on touch devices and with reduced motion.
- `components/AsciiField.js` renders the passive hero/404 ASCII text field. Decorative and non-blocking; it pauses while offscreen.
- `components/Magnetic.js` wraps primary CTA buttons.
- `spotlight(e)` in `pages/index.js` drives the hover glow on cards.
- Do not reintroduce the playable ASCII/Joust game. It was removed because it is not usable enough on mobile.

## Architecture notes

- Layout shell: `components/Container.js` owns SEO/OG meta (canonical `https://replicant.media${path}`), header, footer, and cursor. Use `next/link` for internal links.
- Structured data: organisation and site schema in `pages/_document.js`; service, FAQ and breadcrumb schema from `lib/seo-pages.js`.
- Worker: `src/worker.js` wraps `src/site.js` with AgentLens analytics. `src/site.js` handles the www/http redirect, `POST /api/contact`, and static assets from `out/`.
- Contact flow: `components/Subscribe.js` is a plain HTML form posting to `/api/contact`; the Worker forwards it to Jotform using `JOTFORM_FORM_ID` and the optional `JOTFORM_FIELD_*` names (see `.env.example`). It works without JavaScript.
- Response headers and caching for static files: `public/_headers`.
- Deploy: `.github/workflows/deploy.yml` runs on every push to `main` (lint, tests, build, deploy, smoke test).
- `public/sitemap.xml` is maintained by hand; update `lastmod` when a page changes.
- Absolute imports use `jsconfig.json` baseUrl `.`. Tailwind scans `pages/**/*.js` and `components/**/*.js` only.
