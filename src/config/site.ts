// The one address search engines should know; vin.ski redirects here
export const siteUrl = "https://www.vin.ski";

// Only the live site gets indexed. The build that goes live sets
// SITE_ENV=production; every other build stays out of search results
export const isProduction = process.env.SITE_ENV === "production";

// Where enquiries go
export const email = "ivan@vin.ski";

// The CV, a PDF in public/. A sample with placeholder entries until the
// real one replaces it under the same name
export const cvPath = "/ivan-vinski-cv.pdf";
