import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  site: "https://www.allamericansoftwashllc.com",
  trailingSlash: "never",
  build: {
    format: "file",
    inlineStylesheets: "always",
  },
  // /survey and /links are noindex, so keep them out of the sitemap too.
  integrations: [
    mdx(),
    sitemap({ filter: (page) => !/\/(survey|links|thank-you)\/?$/.test(page) }),
    icon(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
