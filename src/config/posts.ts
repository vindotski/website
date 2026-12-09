// The posts, newest first. The Blog page (/blog) lists them all, the home
// page shows the latest few, and each has a page at /blog/<slug>. Placeholders until the posts are written.
export interface Post {
  slug: string;
  // The day it was published, as YYYY-MM-DD
  date: string;
  title: string;
  summary: string;
  // The one subject it files under, and looser tags
  topic: string;
  tags: string[];
  // How long it takes to read, in minutes
  minutes: number;
}

const stub = (number: string, date: string, topic: string): Post => ({
  slug: `post-${number}`,
  date,
  title: `Post ${number}`,
  summary: "Two lines on the question the post asks and what it found.",
  topic,
  tags: ["Tag", "Tag"],
  minutes: 5,
});

export const posts: Post[] = [
  stub("one", "2026-12-01", "Product"),
  stub("two", "2026-11-24", "Software"),
  stub("three", "2026-11-17", "Electrical"),
  stub("four", "2026-11-10", "Workshop"),
  stub("five", "2026-11-03", "Product"),
  stub("six", "2026-10-27", "Software"),
  stub("seven", "2026-09-15", "Electrical"),
  stub("eight", "2026-06-02", "Workshop"),
  stub("nine", "2026-02-10", "Product"),
  stub("ten", "2025-11-18", "Software"),
  stub("eleven", "2025-08-05", "Electrical"),
  stub("twelve", "2025-03-11", "Workshop"),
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
