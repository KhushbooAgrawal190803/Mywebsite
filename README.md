# Khushboo Agrawal — Portfolio Zine

A warm, editorial, paper-feel single-page portfolio. No frameworks, no build step,
no dependencies — just three files you can host anywhere.

```
khushboo-portfolio/
├── index.html   # content + structure
├── styles.css   # all styling (cream + ink + rust palette, paper grain)
├── script.js    # tiny JS: nav, scroll progress, chocolate counter, shortcuts…
└── README.md
```

## What's in it

A zine-style layout, not a template:

- **Masthead** with a hand-drawn KA monogram, volume/date stamp, and a "Say hi" pill
- **Hero** with a rotating circular stamp, a "hello" in handwriting, big editorial headline, and a live "Currently:" ticker that rotates between things like *"debugging a stubborn data pipeline"*, *"eating dark chocolate (research)"*, etc.
- **Marquee** of skills/interests between sections (pauses on hover)
- **About bento** — six cards with different personalities:
  - Bio with a drop cap + pull quote
  - Education
  - "Right now" checklist
  - **Chocolate tally** — click the chocolate to eat a square (saved in localStorage, confetti on milestones, shakes every 3rd bite)
  - **Skydive status** — altimeter animation with floating clouds and a tiny parachute
  - **Dream PC build progress bar** with a hatched rust pattern
- **Work** — one ticket-stub card with a perforated edge, year, ticket number, company logo
- **Projects** — two alternating editorial features with hand-drawn SVG illustrations (NYC skyline + sun, stock chart with sentiment tags), both rotated slightly like scrapbook pictures
- **Unserious corner** — tilted scrapbook cards: chocolate ranking, things I geek out on, sticky-note to self, animated "by the numbers" stats on a dark card, and a keyboard-shortcut reference
- **Connect** — big bordered card with an offset rust shadow, wavy underline on "something", and pill-style socials
- **Footer** with a handwritten signature and a drawn squiggle

## Fun things to try

Press on the page (not inside a text field):

| Key     | What it does                         |
| ------- | ------------------------------------ |
| `?`     | Toggle the keyboard shortcuts dialog |
| `R`     | Open the resume                      |
| `G`     | Open GitHub                          |
| `L`     | Open LinkedIn                        |
| `T`     | Scroll to top                        |
| `C`     | Eat a square of chocolate            |
| `Esc`   | Close the shortcuts dialog           |

Type `choco` anywhere on the page for confetti.
Type `quantedge` for *more* confetti.
Type `nyc` for a smaller surprise.

## Adding your resume

Drop a file named **`resume.pdf`** next to `index.html`. Every Resume link on the
page (nav pill, "full resume →" in Work, and the Resume social pill in Connect)
will light up automatically.

Want to host it elsewhere (Drive, Dropbox, a custom domain)? Change
`CONFIG.resumeUrl` in `script.js` to a full URL.

## Preview locally

```bash
cd ~/Desktop/khushboo-portfolio
open index.html
```

Or run a local server (recommended for Safari):

```bash
python3 -m http.server 5173
# then visit http://localhost:5173
```

## Personalize

Open `script.js` and update the `CONFIG` block at the top:

```js
const CONFIG = {
  email:     "your.email@example.com",
  linkedin:  "https://www.linkedin.com/in/khushboo-agrawal/",
  github:    "https://github.com/your-handle",
  instagram: "https://www.instagram.com/your-handle",
  resumeUrl: "./resume.pdf",
};
```

Small content tweaks:

- **Hero** — `.hero__title` and `.hero__intro` in `index.html`.
- **Bio / quote** — `.bento__card--bio`.
- **Rotating statuses** — the `lines` array in `script.js` (look for *rotatingStatus*).
- **Work** — the `<article class="role">` in `#work`. Add more cards as you go.
- **Projects** — each `<article class="feature">` in `#projects`. Replace the inline SVGs with `<img>` tags if you want real screenshots.
- **Chocolate ranking / geek list** — inside `#fun`.
- **Palette** — all tokens live at the top of `styles.css` under `:root`. The accents are rust, saffron, sage, and cocoa — change once, restyled everywhere.

## Deploy (free)

### GitHub Pages (this repo)

Live site (after you enable Pages once — see below):

**https://khushbooagrawal190803.github.io/Mywebsite/**

This repo includes [`.github/workflows/pages.yml`](.github/workflows/pages.yml). On every push to `main`, GitHub Actions builds and deploys the static files.

**One-time setup on GitHub**

1. Open [Mywebsite → Settings → Pages](https://github.com/KhushbooAgrawal190803/Mywebsite/settings/pages).
2. Under **Build and deployment**, set **Source** to **GitHub Actions** (not “Deploy from a branch”).
3. Push to `main` (or re-run the workflow from the **Actions** tab). The first deploy can take a minute or two.

If you prefer branch deploys instead, delete the workflow file and use **Source → Deploy from a branch → `main` / `/ (root)`**.

### Netlify / Vercel (drag & drop)

- [Netlify Drop](https://app.netlify.com/drop) — drag this folder onto the page. Done.
- [Vercel](https://vercel.com/new) — import the repo, framework preset: *Other*.

Both give you a free subdomain and support custom domains later.

## Credits

Fonts via Google Fonts:

- [Fraunces](https://fonts.google.com/specimen/Fraunces) (editorial headlines)
- [Inter](https://fonts.google.com/specimen/Inter) (body)
- [Caveat](https://fonts.google.com/specimen/Caveat) (handwriting)
- [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) (labels)

Everything else is handwritten HTML/CSS/JS. No Wix was harmed.
