// The page's sections, in order. The nav links to them, and each section
// takes its label and its sheet number from here, so they can't drift
// apart.
export const sections = [
  { id: "work", name: "Work" },
  { id: "services", name: "Services" },
  { id: "experience", name: "Experience" },
  { id: "credentials", name: "Credentials" },
  { id: "process", name: "Process" },
  { id: "blog", name: "Blog" },
  { id: "contact", name: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

/** A section's label, by its id, numbered like a sheet in a set of
 * drawings: "01 / Work". The number is its place on the page. */
export function sectionLabel(id: SectionId): string {
  const index = sections.findIndex((section) => section.id === id);
  return `${String(index + 1).padStart(2, "0")} / ${sections[index]!.name}`;
}
