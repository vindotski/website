import { defineConfig, fontProviders } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // The one address search engines should know; vin.ski redirects here
  site: "https://www.vin.ski",
  // React renders shadcn's components. The teaser ships no JavaScript; a
  // component only runs in the browser when a page gives it a client: directive
  integrations: [react()],
  // Downloaded at build time and served from the site itself, as the CSS
  // variables global.css reads
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Geist",
      cssVariable: "--font-geist",
      weights: ["100 900"],
      styles: ["normal"],
      fallbacks: ["sans-serif"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Geist Mono",
      cssVariable: "--font-geist-mono",
      weights: ["100 900"],
      styles: ["normal"],
      fallbacks: ["monospace"],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
