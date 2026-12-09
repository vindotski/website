import { categoryName } from "@/config/categories";
import { projectPath, projects, type Project } from "@/config/projects";
import { servicePath, services, type Service } from "@/config/services";

// How the things on the site point at each other. Each relation is
// written down once, on one side (a service names its projects), and read
// from the other side here (a project's services). Pages ask this module,
// never each other's lists.
//
// A link to something that doesn't exist stops the build: a typo in a
// slug would otherwise just leave the item out, and nobody would notice.

/** Looks a slug up in a list, or stops the build saying who asked. */
function find<Item extends { slug: string }>(
  list: readonly Item[],
  slug: string,
  from: string,
): Item {
  const item = list.find((candidate) => candidate.slug === slug);
  if (!item) throw new Error(`${from} points at "${slug}", which doesn't exist.`);
  return item;
}

// Every link is looked up once here, when the site is built, so a broken
// one fails even on a page that happens not to show it
const projectsByService = new Map(
  services.map((service) => [
    service.slug,
    service.related.map((slug) =>
      find(projects, slug, `Service "${service.slug}" (related)`),
    ),
  ]),
);

/** The projects where a service was done, in the order it names them. */
export const projectsFor = (service: Service): Project[] =>
  projectsByService.get(service.slug) ?? [];

/** The services a project was done under, in the order they're shown. */
export const servicesFor = (project: Project): Service[] =>
  services.filter((service) => projectsFor(service).includes(project));

// What the Related sheet (related.astro) draws: one cell of it
export interface RelatedItem {
  // The small line above the title: a category, a date
  kind: string;
  title: string;
  summary: string;
  href: string;
}

export const projectItem = (project: Project): RelatedItem => ({
  kind: categoryName(project.category),
  title: project.title,
  summary: project.summary,
  href: projectPath(project),
});

export const serviceItem = (service: Service): RelatedItem => ({
  kind: categoryName(service.category),
  title: service.title,
  summary: service.summary,
  href: servicePath(service),
});
