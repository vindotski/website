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

// The business behind the site: a sole trade (obrt) in Croatia, taxed at a
// flat rate (paušalni obrt). A site that offers services has to say who
// runs it: the registered name, the seat, the tax number (OIB) and the
// number in the trades register (MBO). The bank account (IBAN) is extra. Placeholders until the trade is
// registered; the footer shows them under the name
export const business = {
  // As registered: the trade's name, what it does, the owner, the seat
  name: "Trade name, obrt za usluge, vl. Ivan Vinski",
  address: "Street 1, 10000 City, Croatia",
  details: [
    { label: "OIB", value: "00000000000" },
    { label: "MBO", value: "00000000" },
    // Not required on a site, but it saves a client asking for it
    { label: "IBAN", value: "HR0000000000000000000" },
  ],
  // A flat-rate trade under the threshold charges no VAT
  vat: "Not in the VAT system",
};
