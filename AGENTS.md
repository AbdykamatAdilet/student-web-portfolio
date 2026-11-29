# AGENTS.md

Guidance for anyone (human or agent) modifying this project.

## Project scope

Static personal portfolio for Adilet Abdykamat, KBTU student. Plain HTML, CSS
and vanilla JavaScript only. No frameworks, no backend, no database, no
external services — the site must work when uploaded as static files to a
shared host such as InfinityFree.

## Structure

- Six HTML pages at the root: `index.html` (Home), `education.html`,
  `sports.html`, `projects.html`, `about.html`, `contact.html`. Each page
  carries the same header (brand, nav, language selector) and footer markup.
- `assets/css/style.css` — the only stylesheet; design tokens live in `:root`.
- `assets/js/main.js` — the only script: language loading/switching, mobile
  navigation, copy-email logic. No dependencies.
- `i18n/kk.json`, `i18n/en.json`, `i18n/ru.json` — every user-facing string,
  including buttons, statuses, aria-labels and page titles. English (`en`) is
  the source language; keep the three files key-identical.

## Commands

- No build, no installs. Verify locally with a static server, e.g.
  `python3 -m http.server 8080`, and check every page in a browser.
- Validate the JSON files parse after editing them.

## Conventions

- New text must be added to all three language files in the same change. Never
  hardcode visible text in HTML beyond the English fallback used for no-JS
  first paint.
- i18n hooks: `data-i18n` replaces textContent, `data-i18n-aria` sets
  aria-label, `data-page` on `<html>` selects the document title key.
- Do not add phone, address, grades or other personal identifiers. Do not
  invent facts, achievements or placeholder copy.
- Images remain clearly marked placeholders until real assets are supplied.
- Keep the dark theme (bg `#0F1115`, cards `#171A21`, text `#E8EAED`, one
  bright accent) and light animations only; respect `prefers-reduced-motion`.
- Keep accessibility: semantic landmarks, skip link, focus-visible styles,
  keyboard navigation, contrast at least 4.5:1, responsive down to 360 px.

## Acceptance criteria

- All six pages work on desktop and 360 px mobile; navigation and language
  selector are reachable and usable by keyboard alone.
- Language switching stays on the same page, persists via localStorage, and
  updates `<html lang>` plus the title in all three languages.
- Copy-email shows a confirmation, with a selectable-text fallback if the
  clipboard API is unavailable or blocked.
- Zero untranslated strings, zero external requests, zero unused files.
