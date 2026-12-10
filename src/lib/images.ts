import type { ImageMetadata } from "astro";

// The pictures of the things on the site (docs/images.md), found by where
// they are: src/assets/images/<kind>/<slug>.<ext>, and beside each one its
// twin for the light theme, <slug>.light.<ext>. Dropping a file in is all
// it takes; nothing lists them by hand.
const files = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/images/*/*.{jpg,jpeg,png,webp}",
  { eager: true },
);

function find(kind: string, name: string): ImageMetadata | undefined {
  const found = Object.entries(files).find(([path]) =>
    new RegExp(`/images/${kind}/${name}\\.[a-z]+$`).test(path),
  );
  return found?.[1].default;
}

/** The picture of an item, if there's a file for it. */
export function imageFor(kind: string, slug: string): ImageMetadata | undefined {
  return find(kind, slug);
}

/** Its twin on a light backdrop, shown in the light theme, if there is one. */
export function lightImageFor(kind: string, slug: string): ImageMetadata | undefined {
  return find(kind, `${slug}\\.light`);
}
