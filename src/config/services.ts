// What can be hired, in the order it's shown. The home page shows each
// service's short form; the Services page (/services) shows all of it.
// Placeholders until the real ones are written.
export interface Service {
  // Its anchor on the Services page: /services#<slug>
  slug: string;
  title: string;
  summary: string;
  // What the work covers, in a few short lines
  includes: string[];
  // What's handed over at the end
  deliverables: string[];
  // When it's the right thing to ask for
  fit: string[];
  // How it's engaged and how long it tends to take
  engagement: string;
  duration: string;
  startsWith: string;
}

const stub = (number: string): Service => ({
  slug: `service-${number}`,
  title: `Service ${number}`,
  summary: "One sentence on what this is and who it's for.",
  includes: ["Something it includes", "Another thing", "A third thing"],
  deliverables: [
    "Something handed over at the end",
    "Another thing that's yours to keep",
    "A third thing",
  ],
  fit: [
    "A situation where this is the right thing to ask for",
    "Another sign that it fits",
  ],
  engagement: "Engagement",
  duration: "Duration",
  startsWith: "First step",
});

export const services: Service[] = [
  stub("one"),
  stub("two"),
  stub("three"),
  stub("four"),
];

/** Where a service is on the Services page. */
export const servicePath = (service: Service) => `/services#${service.slug}`;
