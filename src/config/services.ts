import type { CategoryId } from "@/config/categories";

// What can be hired, in the order it's shown. The home page and the
// Services page (/services) show each service's short form; its own page
// (/services/<slug>) shows all of it.
// Placeholders until the real ones are written.
export interface Service {
  slug: string;
  title: string;
  summary: string;
  // The line of work it falls under (src/config/categories.ts)
  category: CategoryId;
  // The situation it's for, in the client's terms
  problem: string;
  // What the work covers, in a few short lines, and what it leaves out
  includes: string[];
  outside: string;
  // What's handed over at the end
  deliverables: string[];
  // When it's the right thing to ask for, and when it isn't
  fit: string[];
  notFit: string[];
  // What happens at each step of the process, in its order
  process: string[];
  // The client's side of the work: access, people, decisions
  needs: string[];
  // Slugs of the projects where this was done
  related: string[];
  // How it's engaged and how long it tends to take
  engagement: string;
  duration: string;
  startsWith: string;
}

const stub = (number: string, category: CategoryId, related: string[]): Service => ({
  slug: `service-${number}`,
  title: `Service ${number}`,
  summary: "One sentence on what this is and who it's for.",
  category,
  problem:
    "The situation this is for, as the person in it would describe it. A few sentences on what's going wrong or missing, and what it costs to leave it.",
  includes: ["Something it includes", "Another thing", "A third thing"],
  outside: "One line on what this doesn't cover, and where that goes instead.",
  deliverables: [
    "Something handed over at the end",
    "Another thing that's yours to keep",
    "A third thing",
  ],
  fit: [
    "A situation where this is the right thing to ask for",
    "Another sign that it fits",
  ],
  notFit: [
    "A situation where something else would serve better",
    "Another sign that it's the wrong thing to ask for",
  ],
  process: [
    "What gets looked at first, and with whom.",
    "What's agreed before anything is made.",
    "What gets made, and how often it's shown.",
    "What's checked once it's in use.",
    "What's handed over, and what the next round would start from.",
  ],
  needs: [
    "Access to something the work depends on",
    "Someone who can answer questions and decide",
    "A decision that has to be made before the start",
  ],
  related,
  engagement: "Engagement",
  duration: "Duration",
  startsWith: "First step",
});

export const services: Service[] = [
  stub("one", "fullstack", ["project-one", "project-four", "project-six"]),
  stub("two", "electrical", ["project-two", "project-five", "project-nine"]),
  stub("three", "workshop", ["project-three", "project-seven", "project-ten"]),
  stub("four", "frontend", ["project-eight", "project-one", "project-two"]),
];

/** The services a project was done under, in the order they're shown. */
export const servicesFor = (projectSlug: string) =>
  services.filter((service) => service.related.includes(projectSlug));

/** Where a service's own page is. */
export const servicePath = (service: Service) => `/services/${service.slug}`;
