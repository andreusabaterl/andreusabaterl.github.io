# Andreu Sabater Portfolio

Personal portfolio of Andreu Sabater López, Software Engineer focused on applied AI and LLM systems, backend engineering, Kubernetes and reliability.

🌐 **Live Site:** [andreusabaterl.github.io](https://andreusabaterl.github.io)

## 🛠️ Tech Stack

- **Framework:** [Astro](https://astro.build/) 5 (static output, no client framework)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) 3
- **Images:** `astro:assets` + sharp (responsive AVIF/WebP generated at build time)
- **Language:** TypeScript
- **Deployment:** GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`)

## ✨ Features

- 🌍 **Multilingual** - English (default, `/`), Català (`/ca/`) and Español (`/es/`)
- 🌓 **Dark mode** - Follows the system preference, with a persistent manual toggle
- 🎨 **Animations** - Scroll reveals, counters and a scroll progress bar, all disabled with `prefers-reduced-motion`
- 📱 **Responsive** - Mobile, tablet and desktop
- 🔍 **SEO** - Localized titles/descriptions, canonical + hreflang links, Open Graph, JSON-LD and sitemap

## 🚀 Running locally

### Prerequisites

- Node.js 20 or newer (CI uses Node 20; Node 24 also works)
- npm (the repository uses `package-lock.json`)

### Commands

```bash
git clone https://github.com/andreusabaterl/andreusabaterl.github.io.git
cd andreusabaterl.github.io
npm ci          # install exact versions from package-lock.json
npm run dev     # http://localhost:4321
```

| Command | Action |
| --- | --- |
| `npm run dev` | Start the dev server at `http://localhost:4321` |
| `npm run build` | Build the production site into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run og` | Regenerate `public/og.png` (social preview image) |

## 📁 Project Structure

```
├── public/                  # Static files served as-is (CV, thesis PDF, favicon, og.png)
├── scripts/generate-og.mjs  # Generates the Open Graph image
├── src/
│   ├── assets/              # Images optimized at build time (avatar, project diagrams)
│   ├── components/          # Section, FeaturedProject, ProjectCard, TimelineItem, SkillsGrid, ...
│   ├── data/profile.ts      # Career start date (years of experience) and skills
│   ├── i18n/translations.ts # All visible text, per language
│   ├── layouts/Layout.astro # <head> metadata, navbar, footer, scroll scripts
│   ├── pages/[...lang].astro# The single page, generated for every language
│   └── styles/global.css    # Shared component styles and animations
├── astro.config.mjs
└── tailwind.config.js
```

## 📝 Updating content

- **Text:** every visible string lives in `src/i18n/translations.ts`. Spanish and Catalan are typed against the English keys, so a missing translation fails type checking.
- **Years of experience:** computed from `CAREER_START` in `src/data/profile.ts`, both at build time and in the browser, so it never needs manual updates.
- **Skills:** edit the groups in `src/data/profile.ts`. Entries starting with `skills.item.` are translated; anything else is shown as-is.
- **Resume:** replace `public/CV_Andreu.pdf` (keep the filename so the link keeps working).

## 🌐 Adding a New Language

1. Add the language to `languages` in `src/i18n/translations.ts` and a full translation object for it.
2. Add its route to `getStaticPaths()` in `src/pages/[...lang].astro` and its locale to `astro.config.mjs`.

## 📦 Deployment

Pushing to `main` builds and deploys the site to GitHub Pages automatically. To build manually:

```bash
npm run build   # output in dist/
```

## 📧 Contact

- **Email:** andreusabaterl@gmail.com
- **LinkedIn:** [andreu-sabater-lópez](https://linkedin.com/in/andreu-sabater-lópez-067485285)
- **GitHub:** [@andreusabaterl](https://github.com/andreusabaterl)
