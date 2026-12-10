import { jobs, type Job } from "@/config/about";
import { categoryName, type CategoryId, type Tag } from "@/config/categories";
import { postPath, posts, shownDate, type Post } from "@/config/posts";
import { stepPath, steps, type Step } from "@/config/process";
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

const projectsByPost = new Map(
  posts.map((post) => [
    post.slug,
    post.projects.map((slug) => find(projects, slug, `Post "${post.slug}" (projects)`)),
  ]),
);

/** The projects a post is about, in the order it names them. */
export const projectsOf = (post: Post): Project[] => projectsByPost.get(post.slug) ?? [];

/** The posts written about a project, newest first. */
export const postsFor = (project: Project): Post[] =>
  posts.filter((post) => projectsOf(post).includes(project));

/** The posts about any of a service's projects, newest first, each once. */
export const postsAbout = (service: Service): Post[] =>
  posts.filter((post) =>
    projectsOf(post).some((project) => projectsFor(service).includes(project)),
  );

/** The services behind the projects a post is about, each once. */
export const servicesOf = (post: Post): Service[] =>
  services.filter((service) =>
    projectsOf(post).some((project) => projectsFor(service).includes(project)),
  );

/** The projects that have writing behind them, the latest written about
 * first. */
export const writtenAbout = (): Project[] => [
  ...new Set(posts.flatMap((post) => projectsOf(post))),
];

const jobByProject = new Map(
  projects.map((project) => {
    const job = jobs.find((candidate) => candidate.id === project.job);
    if (project.job && !job) {
      throw new Error(
        `Project "${project.slug}" (job) points at "${project.job}", which doesn't exist.`,
      );
    }
    return [project.slug, job];
  }),
);

/** The job a project was done in, if it was done in one. */
export const jobOf = (project: Project): Job | undefined => jobByProject.get(project.slug);

/** The projects done in a job, in the order they're shown. */
export const projectsAt = (job: Job): Project[] =>
  projects.filter((project) => jobOf(project) === job);

/** Where a job is: its row in the About page's work history. */
export const jobPath = (job: Job) => `/about#${job.id}`;

const stepByPost = new Map(
  posts.map((post) => {
    const step = steps.find((candidate) => candidate.name === post.step);
    if (post.step && !step) {
      throw new Error(
        `Post "${post.slug}" (step) points at "${post.step}", which doesn't exist.`,
      );
    }
    return [post.slug, step];
  }),
);

/** The process step a post is about, if it's about one. */
export const stepOf = (post: Post): Step | undefined => stepByPost.get(post.slug);

/** The posts about a process step, newest first. */
export const postsOn = (step: Step): Post[] => posts.filter((post) => stepOf(post) === step);

// Category and tags aren't links from one thing to another: they're labels
// a thing carries. These say what carries a given one. There's no page per
// category or tag yet, so for now they're only counted.

/** The projects and posts filed under a category. */
export const inCategory = (id: CategoryId) => ({
  projects: projects.filter((project) => project.category === id),
  posts: posts.filter((post) => post.category === id),
});

/** The projects and posts that carry a tag. */
export const taggedWith = (tag: Tag) => ({
  projects: projects.filter((project) => project.tags.includes(tag)),
  posts: posts.filter((post) => post.tags.includes(tag)),
});

/** "1 post", "3 posts": a count with its noun. */
export const counted = (count: number, noun: string) =>
  `${count} ${noun}${count === 1 ? "" : "s"}`;

// What the Related sheet (related.astro) draws: one cell of it
export interface RelatedItem {
  // The small line above the title: a category, a date
  kind: string;
  title: string;
  summary: string;
  href: string;
  // Where its picture is, for a group shown with images: the folder under
  // src/assets/images and the file's name (src/lib/images.ts)
  image?: { kind: string; slug: string };
}

export const projectItem = (project: Project): RelatedItem => ({
  kind: categoryName(project.category),
  title: project.title,
  summary: project.summary,
  href: projectPath(project),
  image: { kind: "projects", slug: project.slug },
});

export const serviceItem = (service: Service): RelatedItem => ({
  kind: categoryName(service.category),
  title: service.title,
  summary: service.summary,
  href: servicePath(service),
  image: { kind: "services", slug: service.slug },
});

export const postItem = (post: Post): RelatedItem => ({
  kind: shownDate(post),
  title: post.title,
  summary: post.summary,
  href: postPath(post),
});

export const jobItem = (job: Job): RelatedItem => ({
  kind: job.years,
  title: job.role,
  summary: job.company,
  href: jobPath(job),
});

export const stepItem = (step: Step): RelatedItem => ({
  kind: `Step ${steps.indexOf(step) + 1} of ${steps.length}`,
  title: step.name,
  summary: step.description,
  href: stepPath(step.name),
});
