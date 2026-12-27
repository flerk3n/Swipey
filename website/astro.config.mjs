import react from "@astrojs/react";
import { defineConfig } from "astro/config";

// SITE_URL is the public address. Social preview images need it; everything else works without.
export default defineConfig({
  site: process.env.SITE_URL,
  integrations: [react()],
  devToolbar: { enabled: false },
});
