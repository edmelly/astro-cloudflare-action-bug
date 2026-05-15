import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";

// Minimal reproduction of Astro 6.3.2 + Cloudflare adapter bug:
// Actions return HTTP 500 in dev mode (astro dev) but work correctly
// after build + preview (astro build && astro preview).
export default defineConfig({
  adapter: cloudflare({
    prerenderEnvironment: "node",
  }),
  output: "server",
});
