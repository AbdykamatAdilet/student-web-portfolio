# Project memory

## Product intent & audience

- Personal static website for **Adilet Abdykamat** (Адилет Абдыкамат / Әділет Абдыкамат).
- Multilingual: English (`en`), Russian (`ru`), Kazakh (`kk`).

## Brand personality & voice

- Bilingual/trilingual identity across EN/RU/KK.
- Direct, clear communication — error messages should be explicit and actionable (e.g., tell the user to serve over HTTP rather than showing raw i18n keys).

## Visual design & UX direction

- Static, vanilla site: HTML + CSS (`assets/css/style.css`) + JS (`assets/js/main.js`), no framework, no build step.
- Translations loaded at runtime from JSON files under `i18n/`.
- Error banner pattern: a top-of-page banner (styled) used for translation-load failures; must avoid leaking raw keys like `nav.home`.
- Full name must appear identically wherever used (greeting, titles, footer, metadata).

## Decisions, constraints & rationale

- **No dependencies**: `package-lock.json` deleted; project intentionally dependency-free.
- **Must be served over HTTP** because translation JSON is fetched at runtime (blocked under `file://`). Documented in README and `package.json` serve script.
- Serve command: `python -m http.server 8080` (macOS/Linux: `python3 -m http.server 8080`).
- **Authoritative name spellings** (do not transliterate/translate manually):
  - EN: `Adilet Abdykamat`
  - RU: `Адилет Абдыкамат`
  - KK: `Әділет Абдыкамат`
- Strict change discipline: make only requested fixes; do not alter design, pages, or structure.

## Open questions & assumptions

- No `.bolt/prompt` authoritative instructions currently set.
- Assumes a single `assets/js/main.js` handles all i18n loading and switching.
- Browser language switching mechanism and language selector UI not yet detailed in observed context.