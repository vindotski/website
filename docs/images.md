---
title: Images
description: How a picture for the site is made, so every one has the same look whether it's generated or photographed.
---

# Images

How a picture for the site is made. It's a recipe, not a tool: the same brief works as a prompt for an image generator and as instructions for a real photograph. Follow it and every image looks like it belongs to the same set.

The site shows hatched panels where images will go ([`placeholder.astro`](../src/components/placeholder.astro)). This says what replaces them.

## The look in one line

One object, centred, on a plain dark background, lit softly from one side, in black and white. In the light theme, the same object on a plain pale background.

It's the look of a part photographed for a catalogue or a manual, which suits a site laid out as a set of drawings (decision 11), and it matches the portrait.

## The style clause

Use this word for word, every time. Only the subject changes.

```text
Studio photograph of a single object, centred, on a seamless matte dark
grey background. Soft key light from the upper left, gentle falloff, faint
shadow under the object. Black and white, neutral tone, medium contrast,
fine detail. Shot straight on at eye level with a 50mm lens, shallow but
not blurry depth of field. Generous empty space around the object. No
text, no logos, no people, no hands, no borders, no watermark.
```

## The prompt

```text
[subject]. [style clause] Aspect ratio 3:2.
```

For a real photograph, the same brief: one object on a dark cloth or card, one lamp to the upper left, the camera level with the object, and nothing else in the frame. Convert to black and white afterwards.

## What the subject is

One thing that stands for the item. Not a scene, not a collage, not a metaphor that needs explaining.

| Kind | Subject | Example |
|---|---|---|
| Service | One object that stands for what's offered | Websites: a laptop, open, screen dark. Repairs: a desk lamp with its plug beside it |
| Project | The finished thing itself. For software, the device it runs on showing its main screen | A control box with its lid off |
| Post | A close detail of what the post is about | The head of a screwdriver in a terminal screw |
| Process step | The tool of that step | Measure: a multimeter |

The five process steps each have a drawn picture of their tool (`src/assets/images/process/<step>.jpg`, the step's name in lower case): a magnifying glass for Discover, a pencil on a ruler for Define, a screwdriver for Build, a multimeter for Measure and an open notebook for Learn. The home page's process section shows one when its step is picked; its panel is close to square on wide screens, so these lose their sides. The Process page shows each in its step's sheet, under the step's line.

The first six posts have a drawn picture too (`src/assets/images/posts/<slug>.jpg`), a whole object for now rather than a close detail, since the posts aren't written: a potted plant, a code editor, a multimeter, a soldering iron, a clipboard and a stack of servers. The home page shows each above its post's card, and the Blog page beside its row.

The first four projects are mock-ups, one per service, and their pictures are drawn like the services' (`src/assets/images/projects/<slug>.jpg`). A real project is the exception to "generated or photographed": its image should be a real photograph or a real screenshot of the real thing. A generated picture of work that was actually done misleads. Screenshots follow the same framing: the device centred on the dark background, not the bare screen edge to edge.

## The first set: the services

The four subjects for the services. Each goes in front of the style clause, unchanged.

| Service | File | Subject |
|---|---|---|
| Websites | `websites.jpg` | A slim laptop, open at a right angle, its screen dark |
| Apps | `apps.jpg` | A smartphone standing upright, its screen dark |
| Products | `products.jpg` | A hand-built cardboard prototype of a small handheld device |
| Repairs | `repairs.jpg` | A metal desk lamp, switched off, its cable and plug coiled beside it |

The files go in `src/assets/images/services/`. A service with a file there shows it wherever the service appears with a picture: the Services page, the home page's services, the top of its own page, and its cell in another page's Related sheet. One without keeps its hatched panel.

The four files there now are drawn, not photographed: simple shapes laid out to this recipe. They stand as the services' images until photographs replace them under the same names.

## The cover on the home page

The first screen has a cover behind its text: the three things the headline names (a desk lamp for the trade, a laptop for the work, a prototype for the mindset) stood along the bottom edge. It's the one image that isn't a single object, and the one that comes in two shapes, because it sits behind text and has to leave room for it.

| File | Shape | Used when |
|---|---|---|
| `src/assets/images/home/hero-wide.jpg` | 3:2 | The screen is wider than it's tall |
| `src/assets/images/home/hero-tall.jpg` | 2:3 | The screen is taller than it's wide |

- The objects stay in the bottom fifth, and in the tall one within the middle 60% of the width, since a phone crops the sides.
- The page keeps the image's bottom edge and fades it out upwards so the text sits on the plain background.
- Each shape has its light twin, `hero-wide.light.jpg` and `hero-tall.light.jpg`.

## A pair for each: dark and light

Every picture comes as two files: the one this recipe describes, on the dark background, and a twin on a light one, shown in the light theme. A dark picture on a white page reads as a dark panel; the twin sits on the page the way the dark one does on black.

- **Same object, same framing, same light.** Only the background changes: a seamless matte pale grey, close to white, and a fainter shadow. Think of the same photograph retaken on white card.
- **The prompt:** the style clause with "dark grey background" swapped for "very pale grey background".
- **The name:** the dark file's name with `.light` before the extension: `repairs.jpg` and `repairs.light.jpg`.
- **With no light file,** the dark one shows in both themes.

The page holds both and the theme hides one. They load lazily, and a browser doesn't fetch a lazy picture that's hidden, so a visitor downloads one of the two.

## The shape, and where the subject sits

Make one master per item and let the site crop it. The same image appears wide on the item's own page, 4:3 on cards and square in lists, so the subject has to survive all three.

- **Master:** 3:2, at least 2400 by 1600 pixels.
- **Safe area:** keep the whole subject inside a centred box 60% of the width and 60% of the height. Everything outside it may be cut off.
- **Background:** the same grey to every edge (dark in the dark file, pale in the light one), so a crop never shows a seam.

| Where it shows | Shape | What's cut from the master |
|---|---|---|
| The item's own page, on wide screens | 21:9 | Top and bottom |
| The item's own page, on phones; service cards | 16:9 | A little top and bottom |
| Cards and rows | 4:3 | A little off the sides |
| List thumbnails | 1:1 | The sides |

## Accepting an image

Check each one before it goes in. If any answer is no, make it again.

- Is there exactly one subject, and is it whole?
- Is the subject inside the safe area?
- Can you tell what it is at thumbnail size, about 80 pixels across?
- Is the background plain and the same tone as the other images?
- Do the dark and the light file show the same object in the same place?
- Is there no text, logo, face or hand in it?
- Next to two images already on the site, does it look like the same set?

## Files

- **Format:** the master as PNG or high-quality JPEG. The site makes the smaller sizes and formats itself, as it does for the portrait.
- **Name:** the item's slug, like `repairs.jpg` or `kettle-repair.jpg`, in the folder for its kind: `src/assets/images/services/repairs.jpg`. Its light twin sits beside it as `repairs.light.jpg`.
- **Alt text:** say what the object is, in a few words. "A desk lamp with its plug beside it", not "Image for the Repairs service".

## Not decided yet

- **Images for anything but the services.** Files live in `src/assets/images/<kind>/<slug>.<ext>` and [`item-image.astro`](../src/components/item-image.astro) shows one where it exists, in the slot's shape and in black and white whatever the file's colours. The services use it everywhere they're shown. A project's cell in a Related sheet looks for `projects/<slug>` too, and a project's picture shows on the home page's rows, the Projects page and the top of its case study. The four mocked projects, the first six posts and the five process steps have one. A post's picture shows on the home page and on the Blog page (large for the latest post, at the left edge of each row for the rest); the post's own page doesn't use it yet. The other six projects, the other posts, and the photos and drawings inside a case study still show placeholders.
