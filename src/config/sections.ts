import { twoDigits } from "@/lib/format";

// The home page's sections, in order. Each one also gets a page of its own
// at /<id> (a file or folder in src/pages), which the nav links to, and takes
// its label and its sheet number from here, so they can't drift apart.
// One with `within` has no page: its long form is part of that section's
// page, so it's a section of the home page only.
export const sections = [
  { id: "projects", name: "Projects" },
  { id: "about", name: "About" },
  { id: "services", name: "Services" },
  { id: "process", name: "Process", within: "about" },
  { id: "blog", name: "Blog" },
  { id: "contact", name: "Contact" },
] as const;

/** The sections with a page of their own: what the nav and the footer
 * list. */
export const pages = sections.filter((section) => !("within" in section));

export type SectionId = (typeof sections)[number]["id"];

/** A section's label, by its id, numbered like a sheet in a set of
 * drawings: "01 / Projects". The number is its place on the page. */
export function sectionLabel(id: SectionId): string {
  const index = sections.findIndex((section) => section.id === id);
  return `${twoDigits(index + 1)} / ${sections[index]!.name}`;
}
