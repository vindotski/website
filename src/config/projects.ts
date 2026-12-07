// The projects, in the order they're shown. The Projects page (/projects) lists
// them all, the home page shows the first few, and each has a case study
// at /projects/<slug>. Placeholders until the projects are written.

/** The three kinds of work the case study has to fit: electrical jobs,
 * software built for an employer or client, and things engineered for
 * myself. */
export type ProjectKind = "Electrical" | "Software" | "Engineering";

/** A number worth showing, with its unit: 230 V, 1.2 s, 40 users. */
export interface Measurement {
  label: string;
  value: string;
  unit: string;
}

/** A line of the bill of materials: a part, a tool or a piece of the
 * stack, and what it's there for. */
export interface Material {
  item: string;
  purpose: string;
  quantity: string;
}

/** The case study: the same parts for every kind of project. */
export interface CaseStudy {
  role: string;
  duration: string;
  status: string;
  // Who it was for: an employer, a client, or "Myself"
  client: string;
  brief: string;
  constraints: string[];
  // Captions of the photos of the finished thing, four of them: the
  // thing itself, or screenshots of it
  photos: string[];
  // Captions of the drawings: a schematic, a plan, a diagram, a photo
  figures: string[];
  // One paragraph for each step of the process, in its order
  process: string[];
  materials: Material[];
  measurements: Measurement[];
  outcome: string;
  lessons: string[];
}

export interface Project {
  slug: string;
  title: string;
  kind: ProjectKind;
  year: string;
  summary: string;
  study: CaseStudy;
}

/** The steps every case study walks through, the same as the Process
 * section's. */
export const processSteps = [
  "Discover",
  "Define",
  "Build",
  "Measure",
  "Learn",
] as const;

const placeholderStudy: CaseStudy = {
  role: "Role",
  duration: "Duration",
  status: "Status",
  client: "Client",
  brief:
    "What was needed and who needed it. A few sentences on the problem as it stood before any work began.",
  constraints: [
    "A limit the work had to stay inside: time, budget, space or a standard.",
    "Something that couldn't change: what was already built or wired.",
    "What it had to keep doing while the work went on.",
  ],
  photos: ["The whole thing", "In use", "A closer look", "A detail"],
  figures: [
    "Schematic, plan or diagram of the whole",
    "A detail worth a closer look",
    "Another detail",
  ],
  process: [
    "How the problem was found and what was seen on site, in the code or in use.",
    "The one problem picked, what should change, and how to tell if it did.",
    "What was made, in what order, and the choices along the way.",
    "What was measured once it ran, and how.",
    "What was kept, changed or dropped, and what the next round starts from.",
  ],
  materials: [
    { item: "Item one", purpose: "What it's there for.", quantity: "0" },
    { item: "Item two", purpose: "What it's there for.", quantity: "0" },
    { item: "Item three", purpose: "What it's there for.", quantity: "0" },
    { item: "Item four", purpose: "What it's there for.", quantity: "0" },
  ],
  measurements: [
    { label: "Measured before", value: "00", unit: "unit" },
    { label: "Measured after", value: "00", unit: "unit" },
    { label: "Target", value: "00", unit: "unit" },
    { label: "Cost or time", value: "00", unit: "unit" },
  ],
  outcome:
    "What changed for the people it was for, in the numbers above and in what they said.",
  lessons: [
    "Something that worked and is worth repeating.",
    "Something that would be done differently next time.",
  ],
};

const stub = (number: string, kind: ProjectKind): Project => ({
  slug: `project-${number}`,
  title: `Project ${number}`,
  kind,
  year: "Year",
  summary: "A line about what it is and why it mattered.",
  study: placeholderStudy,
});

export const projects: Project[] = [
  stub("one", "Software"),
  stub("two", "Electrical"),
  stub("three", "Engineering"),
  stub("four", "Software"),
  stub("five", "Electrical"),
  stub("six", "Software"),
  stub("seven", "Engineering"),
  stub("eight", "Software"),
  stub("nine", "Electrical"),
  stub("ten", "Engineering"),
];

/** How many the home page shows, from the top of the list. */
export const featuredCount = 4;

/** Where a project's case study is. */
export const projectPath = (project: Project) => `/projects/${project.slug}`;
