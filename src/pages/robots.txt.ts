import type { APIRoute } from "astro";
import { isProduction } from "@/config/site";

export const GET: APIRoute = ({ site }) => {
  const lines = isProduction
    ? ["User-agent: *", "Allow: /", "", `Sitemap: ${new URL("sitemap.xml", site)}`]
    : ["User-agent: *", "Disallow: /"];
  return new Response(`${lines.join("\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
