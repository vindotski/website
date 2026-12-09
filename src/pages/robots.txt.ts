import type { APIRoute } from "astro";
import { cvPath, isProduction } from "@/config/site";

export const GET: APIRoute = ({ site }) => {
  const lines = isProduction
    ? // The CV is a sample for now and a PDF can't say "noindex" itself.
      // Drop its line once the real one is in
      ["User-agent: *", "Allow: /", `Disallow: ${cvPath}`, "", `Sitemap: ${new URL("sitemap.xml", site)}`]
    : ["User-agent: *", "Disallow: /"];
  return new Response(`${lines.join("\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
