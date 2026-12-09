import { tagsIn, type CategoryId, type Tag } from "@/config/categories";

// The posts, newest first. The Blog page (/blog) lists them all, the home
// page shows the latest few, and each has a page at /blog/<slug>. Placeholders until the posts are written.
export interface Post {
  slug: string;
  // The day it was published, as YYYY-MM-DD
  date: string;
  title: string;
  summary: string;
  // The line of work it files under, and the tools and techniques it
  // touches (src/config/categories.ts)
  category: CategoryId;
  tags: Tag[];
  // Slugs of the projects it's about, if any. Read through
  // src/config/links.ts, which also reads it backwards
  projects: string[];
  // The name of the process step it's about, if it's about one
  // (src/config/process.ts). Read through src/config/links.ts
  step?: string;
  // How long it takes to read, in minutes
  minutes: number;
}

const stub = (
  number: string,
  date: string,
  category: CategoryId,
  projects: string[] = [],
  step?: string,
): Post => ({
  slug: `post-${number}`,
  date,
  title: `Post ${number}`,
  summary: "Two lines on the question the post asks and what it found.",
  category,
  tags: tagsIn(category).slice(0, 2),
  projects,
  step,
  minutes: 5,
});

export const posts: Post[] = [
  stub("one", "2026-12-01", "product", ["plant-sensor"], "Discover"),
  stub("two", "2026-11-24", "frontend", ["bakery-website"], "Build"),
  stub("three", "2026-11-17", "electrical", ["kettle-repair"], "Measure"),
  stub("four", "2026-11-10", "workshop", ["plant-sensor"], "Build"),
  stub("five", "2026-11-03", "product", [], "Define"),
  stub("six", "2026-10-27", "fullstack", ["workshop-booking-app", "project-six"], "Learn"),
  stub("seven", "2026-09-15", "electrical", ["project-five"], "Discover"),
  stub("eight", "2026-06-02", "workshop"),
  stub("nine", "2026-02-10", "product", ["project-ten"], "Measure"),
  stub("ten", "2025-11-18", "frontend", ["project-eight"]),
  stub("eleven", "2025-08-05", "electrical", ["kettle-repair"]),
  stub("twelve", "2025-03-11", "workshop"),
];

/** How many the home page shows, from the top of the list. */
export const latestCount = 6;

// Dates are days, not moments: shown in UTC so the day never shifts with
// the time zone the site is built in
const dayFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** A post's date as it's shown: "1 Dec 2026". */
export const shownDate = (post: Post) => dayFormat.format(new Date(post.date));

/** Where a post's own page is. */
export const postPath = (post: Post) => `/blog/${post.slug}`;

/** The year a post was published, for grouping. */
export const yearOf = (post: Post) => post.date.slice(0, 4);
