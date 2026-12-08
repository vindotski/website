// The background: who, the work history, formal education and what's in
// the toolbox. The home page's About section shows the history and the
// education in short; the About page (/about) shows all of it.
// Placeholders until the real ones are written.

/** A job. The home page shows its summary; the About page adds what was
 * done there. */
export interface Job {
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

/** A group of tools and skills. */
export interface ToolGroup {
  name: string;
  items: string[];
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
  { years: "2024 – Present", role: "Role one", company: "Company, City", summary, highlights },
  { years: "2021 – 2024", role: "Role two", company: "Company, City", summary, highlights },
  { years: "2018 – 2021", role: "Role three", company: "Company, City", summary, highlights },
  { years: "2015 – 2018", role: "Role four", company: "Company, City", summary, highlights },
  { years: "2011 – 2015", role: "Role five", company: "Company, City", summary, highlights },
];

export const credentials: Credential[] = [
  { year: "2024", title: "Certificate one", issuer: "Issuer", type: "Certificate" },
  { year: "2021", title: "Certificate two", issuer: "Issuer", type: "Certificate" },
  { year: "2015", title: "Programme or degree", issuer: "School, City", type: "Education" },
  { year: "2011", title: "Trade qualification", issuer: "Issuing body, City", type: "Trade" },
  { year: "2010", title: "School programme", issuer: "School, City", type: "Education" },
];

const items = ["Tool or skill", "Tool or skill", "Tool or skill", "Tool or skill"];

export const toolbox: ToolGroup[] = [
  { name: "Software", items },
  { name: "Product", items },
  { name: "Electrical", items },
  { name: "Workshop", items },
];
