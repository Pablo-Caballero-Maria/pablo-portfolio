/** sinophile: the Mandarin vocabulary trainer (source: the project's README). */
import type { Project } from "./types";

export const sinophile: Project = {
  slug: "sinophile",
  name: "sinophile",
  kind: "Web app · personal project",
  year: "2026",
  tagline: "A trainer for the Mandarin vocabulary I learn in class, with every exercise combination I want.",
  summary:
    "A Next.js app that turns every Chinese lesson into endless, truly random practice: you choose what the exercises show (hanzi, pinyin, meaning or sound), what they ask for and how you answer, from 53 kinds that cover reading, handwriting, listening, speaking, translating and tones, with real sentences from open corpora. Guests can use all of it; an account syncs choices and statistics through MongoDB Atlas.",
  hue: "sinophile",
  deployment: { kind: "live", url: "https://sinophile.vercel.app" },
  repository: "https://github.com/Pablo-Caballero-Maria/sinophile",
  cover: {
    src: "/img/projects/sinophile-cover.webp",
    alt: "A sinophile exercise: the pinyin tāmen is shown and the right hanzi, 他们, has been chosen among four",
    width: 1200,
    height: 750,
  },
  highlights: [
    { value: "53", label: "kinds of exercise, any face from any other" },
    { value: "108k", label: "dictionary entries, searched in a Web Worker" },
    { value: "1–2 min", label: "from a new lesson file to the live site" },
  ],
  stack: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS",
    "MongoDB Atlas",
    "Better Auth",
    "Web Workers · Comlink",
    "Serwist (PWA)",
    "Zustand",
    "TanStack Query",
    "React Hook Form · Zod",
    "Motion",
    "Vercel",
    "Vitest",
    "Playwright",
  ],
  sections: [
    {
      id: "overview",
      title: "Overview",
      blocks: [
        {
          kind: "paragraph",
          text: "I study Mandarin, and after every class I want to practise exactly the words we saw, not a generic course. sinophile is the app I built for that: each lesson is a folder of data, and the site turns it into practice. There is a single practice mode, endless and without lives, started from the home page, and a practice screen that decides what goes into it; the app has three sections (home, dictionary and progress), with the settings behind a cog in the top bar. There are no points, streaks or achievements: just the exercises, and statistics of what I've practised.",
        },
        {
          kind: "figure",
          figure: {
            src: "/img/projects/sinophile-home.webp",
            alt: "sinophile's practice screen: the lessons, words or sentences, what you see, what you answer and how",
            width: 1600,
            height: 1000,
            caption:
              "The practice screen: the lessons, words and/or sentences, and the faces and ways of answering that the exercises may combine; below it, every kind they let in, to leave any out. The interface is in Spanish, the language of my classes.",
          },
        },
      ],
    },
    {
      id: "lesson-pipeline",
      title: "From class to app in two minutes",
      blocks: [
        {
          kind: "steps",
          items: [
            "After class I create `data/lección N/vocab.json` on GitHub with the new words (hanzi, pinyin and meaning). They can be practised straight away with the automatic exercises.",
            "I give Claude `instructions.txt`, the new `vocab.json` and the previous lessons' files, and it writes the lesson's `exercises.json`: notes, example sentences, gap fills, translations (with their other right answers), dialogues and questions that only use words I already know.",
            "I commit it and Vercel rebuilds the site. A build step validates every file, bundles the vocabulary into the JavaScript, splits the exercises into a file downloaded on demand and extracts the stroke data of every character used.",
            "On every push, a GitHub Actions workflow also collects **real sentences** from Tatoeba, Wiktionary, Mnemosyne's 20,000 sentences and OpenSubtitles that can be said with my words alone, and commits each lesson's `phrases.json`.",
          ],
        },
        {
          kind: "callout",
          title: "Bad data never reaches the site",
          text: "Invalid entries are skipped and listed under *Settings → Data status*; a file that isn't even valid JSON fails the build, so Vercel keeps serving the previous version.",
        },
      ],
    },
    {
      id: "learning",
      title: "What you can practise",
      blocks: [
        {
          kind: "list",
          items: [
            "**One practice mode**, endless and without lives: exercises keep coming until you end the session, then a summary shows the answers, the accuracy, the time and the mistakes to go over.",
            "**A practice screen** chooses what goes in: the lessons (or one word), words and/or sentences, what the question shows (the hanzi, the pinyin, the meaning or the sound), what the answer asks for (the hanzi, the pinyin, the meaning or the pronunciation) and how (choosing, typing, tiles, pairs, flashcards, tracing, writing from memory with or without correction). The 53 kinds of exercise those let in are listed, to leave any out one by one; the choices are kept with the account.",
            "**Every combination**: any face of a word from any other (pinyin → hanzi, sound → typed pinyin, meaning → saying it aloud, dictation written by hand…); sentences translated with tiles both ways, built from their pinyin or from what you hear, read aloud or repeated; and the lessons' own gap fills, dialogues and questions.",
            "**True randomness instead of spaced repetition**: each exercise is of a kind drawn at random among those chosen, all equally likely, about a word or sentence drawn at random too, with numbers from the browser's cryptographic generator (`crypto.getRandomValues`).",
            "**Handwriting**: guided stroke order with Hanzi Writer, writing from memory on a blank grid corrected stroke by stroke, and free drawing for the iPad and Apple Pencil, where the hanzi is revealed to compare.",
            "**Silent mode** for practising in public: it removes listening and pronunciation exercises and mutes every sound.",
            "**Your vocabulary**: how many words you know and how much of HSK 2 you cover, the 500 words of the 2025 HSK 3.0 syllabus (300 of level 1 and 200 of level 2), counting words hidden inside others (书 in 本书, 月 in 一月).",
            "**Dictionary and translator**: my vocabulary plus CC-CEDICT, searchable by hanzi, pinyin with or without tones, Spanish or English, with animated strokes, examples and the answers per skill on every word page.",
          ],
        },
        {
          kind: "figure",
          figure: {
            src: "/img/projects/sinophile-word.webp",
            alt: "The word page for 电脑 (diànnǎo) with tone colours, audio, its note and the buttons to practise or write it",
            width: 1600,
            height: 1000,
            caption:
              "A word page: each syllable is coloured by tone (1st blue, 2nd green, 3rd yellow, 4th red), with audio, a note, the stroke order of each character and buttons to practise or write the word.",
          },
        },
      ],
    },
    {
      id: "accounts",
      title: "Accounts, sync and security",
      blocks: [
        {
          kind: "paragraph",
          text: "Everything works without an account, but a guest's progress disappears when the app closes: the browser keeps nothing but the session cookie and the offline cache. With an account, the statistics (answers and right answers per word, skill and day, and the time practised) and the settings, the practice screen's choices among them, are kept in MongoDB Atlas and shared between devices, and the guest's practice can be added on sign-up. Accounts are [Better Auth](https://www.better-auth.com)'s (username and password), on its official MongoDB adapter.",
        },
        {
          kind: "list",
          items: [
            "**Better Auth** hashes passwords with scrypt and keeps sessions for 180 days in an HttpOnly cookie, with its own per-IP rate limit and origin check. Accounts from before Better Auth moved over on their first sign-in, keeping their id, password and progress.",
            "Every MongoDB collection is typed: a `Collection<…>` of its document type, Better Auth's included.",
            "Progress changes are sent in the background, only what changed, and the server **merges** them with what it has, so work done on another device is never lost.",
            "Ten wrong passwords in a row lock the account for 15 minutes (a Better Auth hook), and every request that changes something must be JSON, a simple defence against CSRF.",
            "The API runs as Vercel functions in Paris, next to the Atlas cluster in GCP europe-west1. Zod checks every request body, the server's environment and everything downloaded from elsewhere.",
            "Every response carries a **Content Security Policy** (code only from the site itself; connections only to it and the three services it uses), HSTS, no framing, a strict referrer policy and a Permissions-Policy that grants only the microphone; zod runs without `eval` because of it. The **Vercel Firewall** logs scanners' probes and bot traffic.",
          ],
        },
      ],
    },
    {
      id: "engineering",
      title: "Engineering",
      blocks: [
        {
          kind: "paragraph",
          text: "The pages are prerendered and served from Vercel's CDN; only a small API (`src/app/api`) runs on the server. What takes real computing runs in a **Web Worker** called through **Comlink**: it downloads, validates and indexes CC-CEDICT (7 MB, 108,563 entries) and searches it on every keystroke, splits translations into known words, and loads and validates every lesson's exercises and sentences, so typing in the dictionary never freezes the page. After the first visit a service worker (Serwist) keeps the whole app on the device, so practice works **offline**; it serves the worker's script with the URL it was asked for, where Turbopack keeps the worker's configuration. The domain logic lives in plain TypeScript modules (the catalogue of exercise kinds and their random generation, pinyin parsing with erhua, tolerant answer checking, handwriting correction, speech, dictionary search, the HSK comparison), and the React components only present it. Settings, progress and the account live in **zustand** stores; **TanStack Query** keeps what the worker and the network answer; the forms are **React Hook Form** with **Zod** schemas shared with the server; and **Motion** adds a few subtle animations.",
        },
        {
          kind: "list",
          items: [
            "**265 tests** with Vitest (the data files; the 53 kinds of exercise built from the real lessons, the choices, that the randomness weighs nothing, wrong options and answer checking; the Web Worker, also through Comlink over a `MessageChannel`; the API and Better Auth's flows against an in-memory MongoDB; the stores, the security headers, the service worker's routing; and components with Testing Library, the navigation, the practice screen and a whole session included) and **25 Playwright end-to-end tests** that drive the built site in Chromium: guest practice, every lesson in `data/`, the practice screen and a session, writing from memory, the dictionary, signing up, in and out against the real API and MongoDB, practising offline, the theme and the security headers; any Content Security Policy violation fails them.",
            "`npm run validate` checks every lesson folder. GitHub Actions validates the data, runs ESLint, Prettier, type checking, the tests with coverage, the build and the end-to-end tests on every push, alongside CodeQL and Dependabot. Vercel Web Analytics and Speed Insights measure visits and Core Web Vitals, without cookies.",
            "Open data: CC-CEDICT (CC BY-SA 4.0), Make Me a Hanzi stroke data, Hanzi Writer, pinyin-pro, and sentences from Tatoeba (CC BY 2.0 FR), Wiktionary (CC BY-SA 4.0), Mnemosyne and OpenSubtitles through OPUS, each card linking to its source.",
          ],
        },
      ],
    },
  ],
};
