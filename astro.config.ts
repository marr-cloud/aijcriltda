import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import UnoCSS from "unocss/astro";

export default defineConfig({
  site: "https://aijcriltda.netlify.app",
  trailingSlash: "always",
  build: { format: "directory" },
  integrations: [UnoCSS({ injectReset: false }), sitemap()],
});
