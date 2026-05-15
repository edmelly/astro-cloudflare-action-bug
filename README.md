# Astro Cloudflare Action Bug — Minimal Reproduction

Minimal repro for a regression introduced in **Astro 6.3.2**: Astro action
calls return HTTP 500 in Vite dev mode when using the `@astrojs/cloudflare`
adapter. The same action works correctly after a production build and preview.

## Versions

| Package | Version |
|---|---|
| `astro` | `6.3.2` |
| `@astrojs/cloudflare` | `^13.5.1` |

## Steps to reproduce

```bash
npm install
npm run dev
```

Open <http://localhost:4321>, click **Call Action**.

**Expected:** `{ "message": "Hello, World!" }`

**Actual:** The network request to `/_actions/hello` returns HTTP `500`.

## Workaround

The action works correctly when built and previewed:

```bash
npm run build
npm run preview
```

## Notes

- Removing the Cloudflare adapter (or switching to a Node adapter) makes the
  action work in dev mode, so the regression is adapter-specific.
- The action itself is trivial; the same 500 is reproduced by any action
  handler defined in `src/actions/index.ts`.
