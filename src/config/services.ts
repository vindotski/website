import type { CategoryId } from "@/config/categories";

// What can be hired, in the order it's shown. The home page and the
// Services page (/services) show each service's short form; its own page
// (/services/<slug>) shows all of it.
// The four services and their short forms are real. The long form of each
// is still a placeholder.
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
  // Slugs of the projects where this was done. Read through
  // src/config/links.ts, which also reads it backwards
  related: string[];
  // How it's engaged and how long it tends to take
  engagement: string;
  duration: string;
  startsWith: string;
}

// What's written so far for each service: its name, its line, what it
// covers and the projects it was done in. The rest of a service's page
// (the problem, the fit, the deliverables, the terms) is the same
// placeholder for all four until it's written
type Written = Pick<
  Service,
  "slug" | "title" | "summary" | "category" | "includes" | "related"
>;

const service = (written: Written): Service => ({
  ...written,
  problem:
    "The situation this is for, as the person in it would describe it. A few sentences on what's going wrong or missing, and what it costs to leave it.",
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
  engagement: "Engagement",
  duration: "Duration",
  startsWith: "First step",
});

export const services: Service[] = [
  service({
    slug: "websites",
    title: "Websites",
    summary: "A site that says what you do and loads fast for everyone.",
    category: "frontend",
    includes: [
      "From a design, or from nothing, to working pages",
      "Fast on a phone and on a slow connection",
      "Usable with a keyboard and a screen reader",
    ],
    related: ["bakery-website", "project-eight", "workshop-booking-app"],
  }),
  service({
    slug: "apps",
    title: "Apps",
    summary: "The tool your customers or your staff sign in to and use.",
    category: "fullstack",
    includes: [
      "The screens people work in",
      "The server and the data behind them",
      "Sign-in, roles and hosting",
    ],
    related: ["workshop-booking-app", "project-six", "bakery-website"],
  }),
  service({
    slug: "products",
    title: "Products",
    summary: "From an idea or a problem to a first version people can try.",
    category: "product",
    includes: [
      "Finding the one problem worth solving",
      "A first version, built to be tried",
      "Measuring whether it changed anything",
    ],
    related: ["plant-sensor", "project-ten", "project-seven"],
  }),
  service({
    slug: "repairs",
    title: "Repairs",
    summary: "Small fixes for the everyday electrical things in a home.",
    category: "electrical",
    includes: [
      "Lamps, cables, plugs and switches",
      "Small appliances that stopped working",
      "A straight answer when it isn't worth fixing",
    ],
    related: ["kettle-repair", "project-five", "project-nine"],
  }),
];

/** Where a service's own page is. */
export const servicePath = (service: Service) => `/services/${service.slug}`;
