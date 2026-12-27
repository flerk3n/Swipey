import react from "@astrojs/react";
import { defineConfig } from "astro/config";

// The public address, used for social preview images. Set SITE_URL to host a copy elsewhere.
export default defineConfig({
  site: process.env.SITE_URL ?? "https://tryswipey.pages.dev",
  integrations: [react()],
  devToolbar: { enabled: false },
});
