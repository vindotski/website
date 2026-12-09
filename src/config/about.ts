// The background: who, the work history and formal education. The home
// page's About section shows the history and the education in short; the
// About page (/about) shows all of it, and adds the toolbox, which is the
// list of categories and tags (src/config/categories.ts).
// Placeholders until the real ones are written.

/** A job. The home page shows its summary; the About page adds what was
 * done there. */
export interface Job {
  // What a project names it by, and its anchor on the About page
  // (/about#<id>)
  id: string;
  years: string;
  role: string;
  company: string;
  summary: string;
  highlights: string[];
}

/** Schooling, a trade qualification or a certificate. */
export interface Credential {
  year: string;
  title: string;
  issuer: string;
  type: "Education" | "Trade" | "Certificate";
}

/** One of the three threads in the headline: trade, work, mindset. */
export interface Thread {
  label: string;
  title: string;
  text: string;
}

/** A short fact for the block under the introduction. */
export interface Fact {
  label: string;
  value: string;
}

export const bio = [
  "A first paragraph on who I am and what I do now, in plain words.",
  "A second on how I got here: the trade first, then software, then caring more about what gets built than how.",
];

export const facts: Fact[] = [
  { label: "Based in", value: "City, Country" },
  { label: "Works", value: "Remote or on site" },
  { label: "Languages", value: "Language, language" },
  { label: "Available", value: "Availability" },
];

export const threads: Thread[] = [
  {
    label: "By trade",
    title: "Electrician",
    text: "What the trade taught: working to a standard, on things that have to be safe and keep running.",
  },
  {
    label: "By work",
    title: "Engineer",
    text: "What the software years added: building for the browser, and the systems behind it.",
  },
  {
    label: "By mindset",
    title: "Product",
    text: "What ties them together: starting from the problem and the smallest thing that proves it.",
  },
];

const summary = "One sentence on what the job was and what changed because of it.";
const highlights = [
  "Something built, fixed or changed there.",
  "Something measured, or a result worth naming.",
];

export const jobs: Job[] = [
  { years: "2024 – Present", id: "role-one", role: "Role one", company: "Company, City", summary, highlights },
  { years: "2021 – 2024", id: "role-two", role: "Role two", company: "Company, City", summary, highlights },
  { years: "2018 – 2021", id: "role-three", role: "Role three", company: "Company, City", summary, highlights },
  { years: "2015 – 2018", id: "role-four", role: "Role four", company: "Company, City", summary, highlights },
  { years: "2011 – 2015", id: "role-five", role: "Role five", company: "Company, City", summary, highlights },
];

export const credentials: Credential[] = [
  { year: "2024", title: "Certificate one", issuer: "Issuer", type: "Certificate" },
  { year: "2021", title: "Certificate two", issuer: "Issuer", type: "Certificate" },
  { year: "2015", title: "Programme or degree", issuer: "School, City", type: "Education" },
  { year: "2011", title: "Trade qualification", issuer: "Issuing body, City", type: "Trade" },
  { year: "2010", title: "School programme", issuer: "School, City", type: "Education" },
];
