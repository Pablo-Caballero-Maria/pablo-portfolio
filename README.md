<div align="center">

# Pablo Caballero — Portfolio

**My portfolio and CV**: a Next.js site, statically generated and deployed on Vercel.

[![CI](https://github.com/Pablo-Caballero-Maria/pablo-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Pablo-Caballero-Maria/pablo-portfolio/actions/workflows/ci.yml)
[![CodeQL](https://github.com/Pablo-Caballero-Maria/pablo-portfolio/actions/workflows/codeql.yml/badge.svg)](https://github.com/Pablo-Caballero-Maria/pablo-portfolio/actions/workflows/codeql.yml)
[![Coverage](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2FPablo-Caballero-Maria%2Fpablo-portfolio%2Fbadges%2Fcoverage.json)](https://github.com/Pablo-Caballero-Maria/pablo-portfolio/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/Pablo-Caballero-Maria/pablo-portfolio)](https://github.com/Pablo-Caballero-Maria/pablo-portfolio/releases)
[![License: MIT (code)](<https://img.shields.io/badge/license-MIT_(code)-blue>)](LICENSE)
[![Website](https://img.shields.io/website?url=https%3A%2F%2Fpablo-caballero.vercel.app&label=pablo-caballero.vercel.app)](https://pablo-caballero.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![d3-geo](https://img.shields.io/badge/d3--geo-globe-F9A03C?logo=d3dotjs&logoColor=white)
![Comlink](https://img.shields.io/badge/Comlink-Web_Worker-4285F4)
![Vitest](https://img.shields.io/badge/Vitest-183_tests-6E9F18?logo=vitest&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-25_tests_e2e-2EAD33?logo=playwright&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-works_offline-5A0FC8?logo=pwa&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-Analytics_·_Speed_Insights-000000?logo=vercel)

[**Visit the site**](https://pablo-caballero.vercel.app) ·
[Wiki](https://github.com/Pablo-Caballero-Maria/pablo-portfolio/wiki) ·
[Changelog](CHANGELOG.md) ·
[CV (PDF)](public/Pablo_Caballero_CV.pdf)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/img/home-dark.webp">
  <img src="docs/img/home-light.webp" alt="The home page: name, headline, portrait and the headline figures" width="860">
</picture>

</div>

Every push to `main` deploys to production; every other branch gets a preview deployment.

- **Home page** (`/`): about, experience, projects, education, skills, an interactive globe of the countries I've
  lived and worked in, photos, references and contact.
- **Project documentation** (`/projects/<slug>`): one page per project, with how it works, figures and results.
  Three are live web apps (sinophile, ESP32 Piano and Edge AI for heart failure, a neural network on an ECG wearable
  inside a 3D simulator), with links to the deployed sites; two are data-analysis coursework that runs locally
  (molecular activity prediction, Milan CDR).

| Project                                                                                         | Kind                                  | Live site                                                            | Repository                                                                      |
| ----------------------------------------------------------------------------------------------- | ------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| [sinophile](https://pablo-caballero.vercel.app/projects/sinophile)                              | web app · personal project            | [sinophile.vercel.app](https://sinophile.vercel.app)                 | [sinophile](https://github.com/Pablo-Caballero-Maria/sinophile)                 |
| [ESP32 Piano](https://pablo-caballero.vercel.app/projects/piano)                                | IoT · university project              | [esp32-piano.vercel.app](https://esp32-piano.vercel.app)             | [piano](https://github.com/Pablo-Caballero-Maria/piano)                         |
| [Edge AI for heart failure](https://pablo-caballero.vercel.app/projects/heart-failure-ai)       | deep learning · biosignals · Master's | [simulador-iot-icc.vercel.app](https://simulador-iot-icc.vercel.app) | [simulador-iot-icc](https://github.com/Pablo-Caballero-Maria/simulador-iot-icc) |
| [Molecular activity prediction](https://pablo-caballero.vercel.app/projects/molecular-activity) | cheminformatics & ML · Master's       | runs locally                                                         | [trabajo_molecula](https://github.com/Pablo-Caballero-Maria/trabajo_molecula)   |
| [Milan CDR analytics](https://pablo-caballero.vercel.app/projects/milan-cdr)                    | big data · coursework                 | runs locally                                                         | [milan-cdr](https://github.com/Pablo-Caballero-Maria/milan-cdr)                 |

> [!NOTE]
> The project pages are written from each project's README, report and results, and kept in step with the
> repositories: when a repository's facts change (tests, results, features), its page changes too.

## Contents

- [Development](#development)
- [How it's built](#how-its-built)
- [Adding a project](#adding-a-project)
- [Testing and continuous integration](#testing-and-continuous-integration)
- [Deployment and telemetry](#deployment-and-telemetry)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [Citing](#citing)
- [License](#license)

## Development

Requires Node.js 24 or later.

```bash
npm install
npm run dev          # http://localhost:3000, with hot reload
npm run build        # production build (every page prerendered)
npm start            # serve the production build
```

| Command                 | What it does                                                        |
| ----------------------- | ------------------------------------------------------------------- |
| `npm run check`         | everything CI runs except the build: types, lint, formatting, tests |
| `npm run typecheck`     | generates the route types (`next typegen`) and runs `tsc`           |
| `npm run lint`          | ESLint (Next.js, React hooks, accessibility, TypeScript rules)      |
| `npm run format`        | Prettier (`format:check` only checks)                               |
| `npm test`              | unit, content and component tests (Vitest + Testing Library, jsdom) |
| `npm run test:coverage` | the same tests with v8 coverage (`coverage/`)                       |
| `npm run test:e2e`      | end-to-end tests (Playwright) against the production build          |

The end-to-end tests serve the last build with `next start`, so run `npm run build` first. They use Playwright's
Chromium (`npx playwright install chromium`); set `PW_CHANNEL=chrome` to use an installed Chrome, or
`PW_EXECUTABLE_PATH` to point at any Chromium binary.

## How it's built

```mermaid
flowchart LR
    C["src/content<br/>typed data: profile, experience,<br/>projects, world, references"] --> P["Server components<br/>src/app · src/components"]
    L["src/lib<br/>rich text, theme,<br/>globe maths"] --> P
    P -- "next build<br/>(every page prerendered)" --> H["Static HTML + JS"]
    H --> V["Vercel CDN"]
    V --> B["Browser"]
    B -. "client components only where<br/>the visitor interacts" .-> I["theme toggle · menus · filters<br/>tabs · globe · photo viewer"]
```

```
src/
  app/                  routes (App Router)
    layout.tsx          fonts, metadata, theme script, header, footer and Vercel telemetry
    page.tsx            the home page: its sections in order
    projects/[slug]/    a documentation page per project (generateStaticParams), and its loading skeleton
    serwist/[path]/     the service worker, /serwist/sw.js (built by Serwist from src/sw/)
    ~offline/           what a page not saved yet shows without a connection
    globals.css         Tailwind CSS v4's configuration only: colour tokens (light/dark), fonts, animations
    sitemap.ts robots.ts not-found.tsx icon.svg
  content/              ALL the copy, as typed data (no text lives in components)
    profile.ts          name, contact, headline figures, navigation
    experience.ts education.ts world.ts references.ts
    projects/           one file per project + the shared types and lookups
  components/
    layout/             header (scroll-spy nav, mobile menu, theme toggle), footer, Vercel telemetry,
                        Providers (TanStack Query, motion, the service worker's registration)
    home/               one component per home section, plus its interactive parts
    projects/           project card, cover visual, documentation blocks, table of contents, pager
    ui/                 rich text, headings, tags, accessible tabs, skeletons, the GitHub mark (other icons:
                        lucide-react) and the class combinations used in several places (classes.ts)
  hooks/                useScrollSpy
  lib/                  pure logic: rich-text parser, theme; the globe (maths, projection, its Web Worker and
                        client with Comlink, renderer, world map checked with zod),
                        the contact form's rules, the security headers, zod without eval, animations, helpers
  stores/               zustand stores (the theme)
  sw/                   the service worker (worker.ts): what it caches, and how
tests/                  Vitest: lib/ (the globe's worker through Comlink too), content/ (data integrity),
                        components/, stores/ and sw/
e2e/                    Playwright: the home page, the theme, the contact form, every project page, opening
                        offline (the globe too) and the security headers
public/                 photos, project images, the world map (TopoJSON) and the CV
docs/img/               screenshots for this README
```

A few decisions worth knowing:

- **The globe's projection runs in a Web Worker.** Projecting ~180 country paths for every rotation took about
  6.5 ms of each frame on the main thread; now a worker ([`src/lib/globe/`](src/lib/globe), called through
  [Comlink](https://github.com/GoogleChromeLabs/comlink)) downloads the world map, checks it with zod and projects it,
  and the page only turns the globe, handles the pointer and sets the paths it gets back (one frame at a time, the
  latest rotation winning). The service worker serves the worker's script with the URL it was asked for, where
  Turbopack keeps its configuration.
- **Server components by default.** Every section renders on the server at build time; only the parts that react to
  the visitor are client components (theme toggle, menus, filters, tabs, the globe, the photo viewer, the copy
  button). The experience filter, for instance, only sets `data-filter` on a server-rendered list and a
  `data-[filter=…]` utility dims the rest.
- **Tailwind only, no CSS of its own.** `globals.css` holds nothing but Tailwind's configuration (the colour tokens
  of both themes, fonts, the page width, animations, the `dark:` variant); every style is a utility class on its
  element: the page's defaults on `<html>` and `<body>`, the combinations used in several places in
  `src/components/ui/classes.ts`, and the globe's paths classed by its renderer.
- **Content is data.** Copy lives in `src/content` as typed objects, with a tiny inline markup (`**bold**`, `*em*`,
  `` `code` ``, `[label](url)`) parsed by `src/lib/rich-text.ts`. Tests check it: every image exists with its
  declared size, every country is on the world map, links are HTTPS, and only deployed projects link to a live site.
- **Theme without a flash.** Light by default, whatever the system prefers; the toggle switches to dark and
  remembers it. Colours are Tailwind theme variables, replaced under `<html data-theme="dark">`; an inline script in
  `<head>` applies a stored choice before the first paint (not `next/script`, which defers inline code to Next's
  runtime); the theme icons swap with the `dark:` variant.
- **Works offline.** A service worker built with [Serwist](https://serwist.pages.dev) precaches the build (scripts,
  styles, fonts, the world map) and downloads the home page and every project page when it installs, so the whole
  site opens without a connection after the first visit. Pages are network first, so a deploy shows up at once;
  photos and screenshots (resized by `next/image`) are kept as they are seen.
- **Skeletons.** A project page shows its skeleton at once while a navigation loads it, and the globe a pulsing disc
  while d3 and the world map download.
- **The globe** uses d3-geo and topojson, loaded only when its section mounts. It draws outside React
  (`src/lib/globe/globe-renderer.ts`) because it repaints ~180 paths every frame; its rotation maths is pure and
  unit-tested (`src/lib/globe/math.ts`). It pauses off-screen and respects `prefers-reduced-motion`.
- **Images** go through `next/image` (AVIF/WebP at the right width), with explicit sizes.
- **Contact form.** The site has no server, so _Write to me_ (React Hook Form, checked by a Zod schema) opens the
  visitor's e-mail app with the message ready to send.
- **State and data.** The theme is a zustand store shared by everything that changes it; the globe's map and code
  load once through TanStack Query, and the map is checked with Zod before d3 trusts it.
- **A few subtle animations** with Motion (the country's story, the globe's tooltip, the form's messages), only for
  things that appear after an action and none when the system asks for reduced motion.
- **Security headers** on every response (`src/lib/security-headers.ts`, applied in `next.config.ts`): a Content
  Security Policy (code, styles, fonts and connections only from the site itself; Vercel's toolbar only on
  previews), HSTS, `nosniff`, no framing, a strict referrer policy, `Cross-Origin-Opener-Policy` and a
  `Permissions-Policy` that grants nothing. Scripts still allow `'unsafe-inline'`: the pages are prerendered, and the
  data Next.js puts in inline scripts could only be authorised with a per-request nonce. Zod runs without `eval`
  (`src/lib/zod.ts`, enforced by ESLint). The **Vercel Firewall** adds DDoS mitigation, logs scanners' probes and
  bot traffic.

<p align="center">
  <img src="docs/img/project.webp" alt="A project page: kind, name, tagline, the live site in a browser frame and three headline figures" width="49%">
  <img src="docs/img/world.webp" alt="The globe: countries studied or worked in and travelled, with a country's story" width="49%">
</p>

## Adding a project

1. Put its images in `public/img/projects/` (a 1200×750 WebP cover, and any figures).
2. Create `src/content/projects/<name>.ts` exporting a `Project` (see `types.ts`): set `deployment` to
   `{ kind: "live", url }` or `{ kind: "local", note }`, and write its documentation as `sections` of blocks
   (paragraphs, lists, steps, figures, code, tables, callouts).
3. Add it to the list in `src/content/projects/index.ts`, and a hue for it in `ProjectHue` and in `globals.css`
   (`--hue-<name>`, light and dark).
4. Update the tests that name the projects (`tests/content/projects.test.ts`,
   `tests/components/ProjectCard.test.tsx`, `e2e/home.spec.ts`, `e2e/projects.spec.ts`) and the home page's
   introduction to the projects (`src/components/home/Projects.tsx`).

`npm test` then checks the new content, and the page appears at `/projects/<slug>`. The wiki has a longer guide:
[Adding a project](https://github.com/Pablo-Caballero-Maria/pablo-portfolio/wiki/Adding-a-project).

## Testing and continuous integration

| Suite                                            |   Tests | What they cover                                                                                                                                                                             |
| ------------------------------------------------ | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Vitest (`tests/lib`, `tests/stores`, `tests/sw`) |      66 | the rich-text parser, the theme and its store, the globe's rotation maths and world map, the contact form's rules, the security headers, the service worker and small helpers               |
| Vitest (`tests/content`)                         |      66 | data integrity: images and their sizes, countries on the map, HTTPS links, live links only when deployed                                                                                    |
| Vitest (`tests/components`)                      |      34 | pages, project cards, the contact form and the interactive parts, with Testing Library                                                                                                      |
| **Vitest in total**                              | **166** | with v8 coverage                                                                                                                                                                            |
| Playwright (`e2e/`)                              |      25 | the home page, the theme, the globe, the contact form, every project page, opening offline and the security headers, against the production build; any console error or CSP violation fails |

Every push and pull request runs on [GitHub Actions](https://github.com/Pablo-Caballero-Maria/pablo-portfolio/actions):

```mermaid
flowchart LR
    P(["push / PR"]) --> Q["Types, lint, formatting<br/>tsc · ESLint · Prettier"]
    P --> T["Vitest with coverage"]
    P --> E["Build + Playwright"]
    P --> C["CodeQL<br/>TypeScript · Actions"]
    Q & T & E --> B["Coverage badge<br/>(main only)"]
```

Also: Dependabot (npm and the Actions) and secret scanning with push protection.

## Deployment and telemetry

Vercel builds the site on every push (`vercel.json` pins the Next.js framework). Absolute URLs in the metadata and
sitemap use `SITE_URL` when set, otherwise Vercel's production domain.

The production build also includes **Vercel Web Analytics** (page views, without cookies) and **Speed Insights**
(Core Web Vitals of real visits). `src/components/layout/VercelTelemetry.tsx` renders them only when Vercel makes
the build (`VERCEL=1`): their scripts only exist on Vercel (under `/_vercel/…` or a first-party path of the
project), so local runs and CI, which build without `VERCEL`, load neither.

## Documentation

The [wiki](https://github.com/Pablo-Caballero-Maria/pablo-portfolio/wiki) goes deeper:

| Page                                                                                                               | What's there                                                   |
| ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------- |
| [Architecture](https://github.com/Pablo-Caballero-Maria/pablo-portfolio/wiki/Architecture)                         | rendering, client components, the globe, images and fonts      |
| [Content model](https://github.com/Pablo-Caballero-Maria/pablo-portfolio/wiki/Content-model)                       | the typed content, the rich-text markup and the project blocks |
| [Adding a project](https://github.com/Pablo-Caballero-Maria/pablo-portfolio/wiki/Adding-a-project)                 | step by step, with the checklist                               |
| [Theming](https://github.com/Pablo-Caballero-Maria/pablo-portfolio/wiki/Theming)                                   | colour tokens, project hues, light and dark without a flash    |
| [Testing and CI](https://github.com/Pablo-Caballero-Maria/pablo-portfolio/wiki/Testing-and-CI)                     | the suites, coverage, CI, releases                             |
| [Deployment and telemetry](https://github.com/Pablo-Caballero-Maria/pablo-portfolio/wiki/Deployment-and-telemetry) | Vercel, previews, Web Analytics and Speed Insights             |

## Contributing

- Open an issue with a template: [bug](https://github.com/Pablo-Caballero-Maria/pablo-portfolio/issues/new?template=bug_report.yml),
  [content correction](https://github.com/Pablo-Caballero-Maria/pablo-portfolio/issues/new?template=content_correction.yml)
  or [suggestion](https://github.com/Pablo-Caballero-Maria/pablo-portfolio/issues/new?template=feature_request.yml).
- Pull requests follow the [template](.github/pull_request_template.md) and must pass CI.
- Everyone is expected to follow the [code of conduct](CODE_OF_CONDUCT.md); report security problems privately, as
  [SECURITY.md](SECURITY.md) explains.

## Citing

Use the metadata in [CITATION.cff](CITATION.cff) (GitHub's _Cite this repository_ button).

## License

The code is under the [MIT licence](LICENSE). The personal content (the texts in `src/content/`, the photos and
project images in `public/img/` and the CV) is © Pablo Caballero María, all rights reserved; the world map comes from
the world-atlas package (Natural Earth data, public domain).
