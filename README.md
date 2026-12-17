# Louis Adriano: portfolio

A fast, fully static portfolio built with [Astro](https://astro.build). One page: a full-screen illustrated desk hero, then floating cards (About me, Experience, Education, Projects, Skills) and a closing row of contact buttons. No database, no server, no photos.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static site into dist/
npm run preview   # serve the built site
npm run check     # type-check Astro and TypeScript files
```

## Edit the content

All content lives in `src/data/`:

| File | What it holds |
|---|---|
| `profile.ts` | Name, role, one-line summary, About text, email, LinkedIn, CV path, location |
| `experience.ts` | Jobs (newest first) |
| `education.ts` | Degrees |
| `projects.ts` | Projects (section is hidden by default) |
| `skills.ts` | Skill pills, shown in array order |
| `sections.ts` | Switch a whole section on or off, and its title |

Lines marked `TODO(content)` are placeholders to replace with the real text.

### Hide something
- A whole section: set `visible: false` for it in `src/data/sections.ts`.
- One item: add `visible: false` to that item in its data file.

Hidden things are not rendered at all, and the card numbers (01, 02...) renumber by themselves.

### CV
Put the real file at `public/cv.pdf`. Both Download CV buttons link to `/cv.pdf`.

## Design notes
- Reference mock of the approved design: `design/desk-hero.html`.
- Colours and fonts are CSS variables at the top of `src/styles/global.css`.
- The desk scene is one inline SVG in `src/components/DeskScene.astro`. Wider than 1100px, the desk bands carry on to the screen edges.
- Animations are CSS plus one tiny script (scroll reveals, `src/layouts/Layout.astro`). Everything is visible without JavaScript, and `prefers-reduced-motion` turns all movement off.
- Share image: `public/og.png` (1200x630), made from `scripts/og-source.html`.
- Fonts are self-hosted through `@fontsource`, so there are no requests to Google.

## Deploy (Vercel)
Import the repo in Vercel. The Astro preset is detected automatically (build `npm run build`, output `dist`). Then add `louisadriano.com` under Settings > Domains.
