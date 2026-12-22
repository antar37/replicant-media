# Replicant Media

Marketing site for [replicant.media](https://replicant.media): a static Next.js export served by a Cloudflare Worker.

## Develop

```bash
corepack pnpm install
corepack pnpm dev      # http://localhost:3000
corepack pnpm lint
corepack pnpm test
corepack pnpm build    # static export to out/
```

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`: lint, tests, build, `wrangler deploy`, then a smoke test against the live domain. Required GitHub secrets are listed in `.env.example`.

The contact form posts to `/api/contact` on the Worker (`src/site.js`), which forwards the brief to Jotform.

See `CLAUDE.md` for the design system, copy rules and architecture notes.

## AgentLens analytics

`src/worker.js` wraps the site handler (`src/site.js`) with `withAgentLens` from `agentlens-collector`, so every request (people, AI agents, crawlers) is classified at the edge and sent to https://app.asktraffic.ai.

- `AL_DASHBOARD` is a plain var in `wrangler.jsonc`.
- `AL_KEY` is a Worker secret (`wrangler secret put AL_KEY --name replicant-media`). It is not in GitHub; `wrangler deploy` keeps existing secrets. If the key is regenerated in AgentLens (Workspace → Sites), re-run the command above.
- Without both values the collector is a no-op and the site runs normally.
