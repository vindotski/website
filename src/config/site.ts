// Only the live site gets indexed. The build that goes live sets
// SITE_ENV=production; every other build stays out of search results
export const isProduction = process.env.SITE_ENV === "production";
