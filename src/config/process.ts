// How the work goes: five steps on a loop. The step names are fixed; the
// rest is kept general, so it holds for a digital product and a physical
// one alike. The home page shows each step's line; the About page
// (processPath) shows all of it, and case studies and service pages walk
// through the same steps.
export interface Step {
  name: string;
  description: string;
  // The question the step is there to answer
  question: string;
  // What gets done, and what there is to show for it at the end
  activities: string[];
  outputs: string[];
}

/** A rule the work is held to, whatever the step. */
export interface Principle {
  title: string;
  text: string;
}

const activities = [
  "Something that gets done at this step",
  "Another thing that gets done",
  "A third thing",
];
const outputs = ["Something there is to show for it", "Another thing"];

export const steps: Step[] = [
  {
    name: "Discover",
    description:
      "Find a problem worth solving, by listening, watching and using the thing myself.",
    question: "What's actually wrong, and for whom?",
    activities,
    outputs,
  },
  {
    name: "Define",
    description:
      "Pick one problem, say what should change, and decide how to tell if it did.",
    question: "Which one problem, and how will we know it's solved?",
    activities,
    outputs,
  },
  {
    name: "Build",
    description: "Make the smallest version that can test the idea.",
    question: "What's the least that can be made to find out?",
    activities,
    outputs,
  },
  {
    name: "Measure",
    description:
      "Look at what happened, in the numbers and in what people say.",
    question: "Did it change what it was meant to?",
    activities,
    outputs,
  },
  {
    name: "Learn",
    description:
      "Keep it, change it or drop it. What's learned starts the next round.",
    question: "Keep, change or drop, and what's next?",
    activities,
    outputs,
  },
];

/** The steps' names, in order. */
export const processSteps = steps.map((step) => step.name);

/** A step's id: on the About page its sheet, and with "step-" before it
 * its row in a case study. */
export const stepAnchor = (name: string) => name.toLowerCase();

/** Where a step is explained: its sheet on the About page. */
export const stepPath = (name: string) => `/about#${stepAnchor(name)}`;

/** Where the process is told in full: its run of sheets on the About
 * page. It has no page of its own. */
export const processPath = "/about#process";

const text = "A sentence on what this rule means in practice and what it rules out.";

export const principles: Principle[] = [
  { title: "Principle one", text },
  { title: "Principle two", text },
  { title: "Principle three", text },
  { title: "Principle four", text },
];
