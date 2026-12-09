/** A number as it's shown on a sheet or a row: 1 is "01". */
export const twoDigits = (number: number) => String(number).padStart(2, "0");

/** What a link needs beyond its address: one to another site opens in a
 * new tab; one on this site, or an email, doesn't. */
export const linkTarget = (href: string) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
