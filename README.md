# shivangyadav.vercel.app

Personal site — hand-written HTML, CSS and JavaScript. No framework, no build step, no dependencies.

## Files

| File | What it is |
| --- | --- |
| `index.html` | All the content and structure |
| `styles.css` | Design system (custom properties at the top) and layout |
| `main.js` | Scroll reveals, nav + section indicator, hero dot field, cursor ring, copy-email, back-to-top |
| `favicon.svg` | The little SY mark |

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Deploy to Vercel

**Drag and drop:** open [vercel.com/new](https://vercel.com/new), drag this folder in, deploy.

**CLI:**

```bash
npm i -g vercel
vercel --prod
```

It's a static site, so no framework preset or build command is needed.

## Editing it later

- **Colours, fonts, spacing:** the `:root` blocks in `styles.css`. Everything is a flat colour — `--accent` (orange) is the primary, and `--accent-2` to `--accent-5` are the per-section colours (work is blue, ventures lime, toolbox violet, contact pink) set by the `#work { --sec: ... }` rules.
- **The marquee band** under the hero: the `.marquee` block in `index.html`. The text is duplicated inside two `.marquee-group` elements so the loop is seamless — edit both halves identically, and change the `32s` in the `marquee` animation to speed it up or slow it down.
- **Heading ripple:** every `h1`, `h2` and `h3` inside `<main>` splits into letters and lifts away from the pointer in `main.js` (section 11). Tune `R` (radius) and the `-t * 20` (lift) there.
- **The section rail:** the `<aside class="rail">` block in `index.html` plus the `.rail` rules in `styles.css`. It shows on the right at 1240px and wider, and turns into a pill at the bottom centre on phones.
- **Chip icons:** inline SVGs inside each chip in `index.html`. Brand marks come from Simple Icons (CC0); the four without a brand mark (GDScript, SQL, VS Code, Requests) are hand-drawn paths in the same file. Delete the `<svg class="chip-icon">` to drop an icon.
- **A chip is "major"** when it has the `chip-strong` class — those get the solid accent fill. Remove the class to make it a plain chip.
- **Projects:** copy any `<article class="project">` block in `index.html`. The `data-accent` attribute is no longer used.
- **Hero geometric field:** `<canvas id="hero-canvas">` in `index.html`, drawn in `main.js` (section 8). Outlined polygons drift, rotate and breathe; they turn accent near the pointer. Change `count` for how many shapes, `size` for their scale, or the `rgba(255, 90, 43, ...)` string for the glow colour.
- **Cursor ring:** `<div id="cursor-ring">` in `index.html`, styled by `.cursor-ring` in `styles.css` and driven in `main.js` (section 9). It only runs on a fine pointer and is hidden for reduced motion.
- **Section order:** the `<section>` blocks in `index.html`, and keep the `#id` values matching the nav links.

## Before you go live

1. Add an `og.png` (1200×630) next to `index.html` — it's what shows up when the link is shared.
2. Point the canonical URL in the `<head>` and in the JSON-LD block at your real domain if it changes.
