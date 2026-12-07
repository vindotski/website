// The page's sections, in order. The nav links to them, and each section
// takes its label from here, so the two can't drift apart.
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

/** A section's label, by its id. */
export function sectionLabel(id: SectionId): string {
  return sections.find((section) => section.id === id)!.name;
}
