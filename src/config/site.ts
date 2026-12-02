// Only the live site gets indexed. Vercel previews and local builds stay out
// of search results. Read once, while the site is built
export const isProduction = process.env.VERCEL_ENV === "production";
