// The two labels that cut across the site: a category (the line of work)
// and tags (the tools and techniques). A project, a post and a service
// each have one category; a project and a post have any number of tags.
// The About page's toolbox is this list too: a tray a category, holding
// its tags. Placeholders until the real ones are chosen.
export const categories = [
  { id: "frontend", name: "Frontend" },
  { id: "fullstack", name: "Fullstack" },
  { id: "product", name: "Product" },
  { id: "electrical", name: "Electrical" },
  { id: "workshop", name: "Workshop" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

/** A category's name as it's shown, by its id. */
export const categoryName = (id: CategoryId) =>
  categories.find((category) => category.id === id)!.name;

// Every tag, once, under the category whose tray it sits in. A tag that
// isn't here can't be put on a project or a post: the type check fails,
// so "React" is only ever spelled one way.
export const tags = [
  { name: "React", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "Astro", category: "frontend" },
  { name: "CSS", category: "frontend" },
  { name: "Node.js", category: "fullstack" },
  { name: "PostgreSQL", category: "fullstack" },
  { name: "Docker", category: "fullstack" },
  { name: "REST", category: "fullstack" },
  { name: "Interviews", category: "product" },
  { name: "Prototyping", category: "product" },
  { name: "Analytics", category: "product" },
  { name: "Roadmaps", category: "product" },
  { name: "Wiring", category: "electrical" },
  { name: "Switchgear", category: "electrical" },
  { name: "Multimeter", category: "electrical" },
  { name: "Schematics", category: "electrical" },
  { name: "Pillar drill", category: "workshop" },
  { name: "3D printing", category: "workshop" },
  { name: "Soldering", category: "workshop" },
  { name: "CAD", category: "workshop" },
] as const satisfies readonly { name: string; category: CategoryId }[];

export type Tag = (typeof tags)[number]["name"];

/** The tags in a category's tray, in the order they're listed. */
export const tagsIn = (id: CategoryId): Tag[] =>
  tags.filter((tag) => tag.category === id).map((tag) => tag.name);
