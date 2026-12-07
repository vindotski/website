// The projects, in the order they're shown. The Work page (/work) lists
// them all; the home page shows the first few. Placeholders until the
// projects are written.
export interface Project {
  title: string;
  kind: string;
  year: string;
  summary: string;
}

const summary = "A line about what it is and why it mattered.";

export const projects: Project[] = [
  { title: "Project one", kind: "Featured", year: "Year", summary },
  { title: "Project two", kind: "Kind", year: "Year", summary },
  { title: "Project three", kind: "Kind", year: "Year", summary },
  { title: "Project four", kind: "Kind", year: "Year", summary },
  { title: "Project five", kind: "Kind", year: "Year", summary },
  { title: "Project six", kind: "Kind", year: "Year", summary },
  { title: "Project seven", kind: "Kind", year: "Year", summary },
  { title: "Project eight", kind: "Kind", year: "Year", summary },
  { title: "Project nine", kind: "Kind", year: "Year", summary },
  { title: "Project ten", kind: "Kind", year: "Year", summary },
];

/** How many the home page shows, from the top of the list. */
export const featuredCount = 4;
