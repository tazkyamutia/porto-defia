# Defia Azza Zafira — Portfolio

An editorial portfolio website for a Communication Studies (Ilmu Komunikasi) student at Universitas Al Azhar Indonesia.
Built with **Node.js + Express**, server-rendered HTML components, **GSAP** (with ScrollTrigger), **Lenis** smooth scrolling, **Lucide** icons and Google Fonts (Fraunces, Geist, Geist Mono).

The visual direction is a **craft / scrapbook sewing-table flat-lay**, inspired by a Behance graphic-design portfolio and by the printed portfolio (`PORTOFOLIO_DEFIA AZZA.pdf`). The craft props are all drawn in CSS/SVG (`src/views/helpers.js`, and the "CRAFT LAYER" section of `public/css/main.css`), with no image assets:

- the name in fabric-patch letters (denim, gingham, polka dot, corduroy, check)
- cross-stitched script for accent words
- a doily, lace trim, washi tape, sewing buttons, binder clips and a measuring tape
- an embroidery hoop, a silver photo frame and a notebook page
- pinking-shear notes and a cutting-mat background

Section backgrounds change fabric as you scroll: linen → denim → cutting mat → polka dots → gingham → pink cloth.

**Opening scene.** On the first visit of a browser session, the home page opens with a stitched loader. Then a kraft-paper spiral scrapbook appears on a strawberry-print sheet. Its cover has big sewing buttons, a photo window, "PORTOFOLIO" in ransom-note letters, and a gingham patch with the year. Clicking or tapping the "Open" tag (or pressing Enter) opens the cover to a "Hello!" page and zooms into the site. The cover photo uses `profile.heroCollage[0]` from `content.js`. It shows once per session. Close the tab, or run `sessionStorage.clear()` in the browser console, to see it again. The markup is in `src/views/components/intro.js` and the animation in `public/js/modules/intro.js`.

---

## 1. Run it

Requirements: **Node.js 18 or newer** (check with `node -v`).

```powershell
npm install
```

```powershell
npm start
```

Open **http://localhost:3000**. While you edit, `npm run dev` restarts the server automatically when files change.

To use another port, set `PORT` first:

```powershell
$env:PORT = 4000; npm start
```

> **Not seeing animations?** The site respects your operating system's *reduce motion* setting.
> On Windows: **Settings → Accessibility → Visual effects → Animation effects**.
> To preview the animations anyway, open **http://localhost:3000/?motion=on** (use `?motion=off` to go back).

---

## 2. Make it yours

Nearly everything is in one file: **`src/data/content.js`**.

| What | Where in `content.js` |
| --- | --- |
| Name, role, email, social links, bio, philosophy, interests, education | `profile` |
| The 8 skills and their 1–5 sparkle levels | `expertise` |
| Projects (title, category, year, tools, background, concept, process, results, gallery) | `projects` |
| Filter categories | `categories` |
| Timeline entries | `experience` |
| Journal posts | `journal` |

Lines marked `// PLACEHOLDER` are invented filler. Replace them with real details: email, social handles, dates, committees, result figures.

### Images
Each image in `content.js` is a path such as `/images/works/kebaya-1.jpg`. Until a file exists at that path, the site shows a designed placeholder labelled *REPLACE*. To use a real image, save it at that path inside `public/` (for example `public/images/works/kebaya-1.jpg`). No code changes are needed; just refresh the page.

Suggested sizes (JPG/WebP, under ~300 KB each):

| Use | Ratio | Width |
| --- | --- | --- |
| Hero collage | 4:5 and 1:1 | 800 px |
| Profile photos | 5:6 | 900 px |
| Project covers: `tall` / `wide` / `square` | 4:5 / 16:11 / 1:1 | 1400 px |
| Project gallery | any | 1400 px |
| Journal | 11:8 | 1400 px |

A project's `size` (`tall`, `wide`, `square`) controls its shape in the Selected Works grid.

---

## 3. Contact form

The form posts to `POST /api/contact`. The server validates the input, blocks spam with a honeypot field and a simple rate limit, and appends each message to **`data/messages.json`** (created on the first message and git-ignored). New messages are also logged in the terminal.

To forward messages to email instead, edit `src/routes/api.js`. For example, add [Nodemailer](https://nodemailer.com) at the marked `try` block.

---

## 4. Project structure

```
server.js                  Express app: static files, vendor libs, routes
src/
  data/content.js          ← all editable content
  routes/
    pages.js               /, /works/:slug, /journal/:slug, 404
    api.js                 /api/projects, /api/contact
    placeholder.js         /ph/:seed.svg designed image placeholders
  views/
    layout.js              <head>, nav, curtain, cursor, footer, scripts
    helpers.js             esc(), img(), icon(), sparkle(), level()
    components/            nav, footer, sectionHead
    sections/              hero, about, expertise, works, experience, journal, contact
    pages/                 home, project (case study), article, notFound
public/
  css/main.css             design tokens + all styles
  js/main.js               entry; imports one module per behaviour
  js/modules/              scroll, transitions, nav, cursor, magnetic, hero,
                           reveal, skills, works (filter), timeline, contact, extras
  images/                  ← put your photos here
```

GSAP, Lenis and Lucide are served from `node_modules` at `/vendor/...`, so there is no CDN and no build step.

### Animation hooks (data attributes)
- `data-reveal="words" | "fade" | "stagger" | "row" | "mask"`: scroll-triggered entrances
- `data-parallax="10"`: drifts ±10% while scrolling
- `data-magnetic`: element leans toward the cursor
- `data-cursor="View"`: custom cursor shows a label over the element

---

## 5. Accessibility & performance notes
- Semantic landmarks, one `h1` per page, labelled form fields with inline errors, a skip link, visible focus states, and an `aria-live` status for filter results.
- `prefers-reduced-motion` turns off smooth scrolling and all motion, and the content stays fully readable.
- Content is visible without JavaScript. If scripts fail, a fallback un-hides animated content after 3 seconds.
- Images are lazy-loaded with explicit width and height to avoid layout shift. Set `NODE_ENV=production` to enable 7-day static caching.

### Embroidery kit

`src/views/embroidery.js` draws the embroidered elements in SVG:

- `embWord('DEFIA')`: satin-stitch capitals with a contrast running stitch and small motifs. Each letter's look is set in the `LETTERS` table.
- `embPatch(type, { text, thread, cls })`: iron-on patches. Available types: heart, candy, letter, star, daisy, cherry, bow, butterfly, sun, strawberry, shooting.

Thread colours are in the `THREADS` table. To move a patch, edit its `--s` (size) and `--r` (rotation) and its `left`/`top` values in the "EMBROIDERY" block of `main.css`.
