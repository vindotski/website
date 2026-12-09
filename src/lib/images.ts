import type { ImageMetadata } from "astro";

// The pictures of the things on the site (docs/images.md), found by where
// they are: src/assets/images/<kind>/<slug>.<ext>. Dropping a file in is
// all it takes; nothing lists them by hand.
const files = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/images/*/*.{jpg,jpeg,png,webp}",
  { eager: true },
);

/** The picture of an item, if there's a file for it. */
export function imageFor(kind: string, slug: string): ImageMetadata | undefined {
  const found = Object.entries(files).find(([path]) =>
    new RegExp(`/images/${kind}/${slug}\\.[a-z]+$`).test(path),
  );
  return found?.[1].default;
}
