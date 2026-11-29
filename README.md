# Personal Portfolio — Adilet Abdykamat

Static personal portfolio website for a KBTU student (Computer Engineering and
Software). Built with **plain HTML, CSS and vanilla JavaScript** — no
frameworks, no backend, no database, no external services. It can be hosted as
static files on any shared host (e.g. InfinityFree).

## Scope

- Six pages: Home (`index.html`), Education, Sports, Projects, About me, Contact.
- Shared header on every page: logo, navigation, language selector (KZ / EN / RU).
- Three languages: Kazakh, English, Russian. All texts live in `i18n/kk.json`,
  `i18n/en.json`, `i18n/ru.json`. There is no untranslated text on any page.
- Switching language keeps the visitor on the same page, remembers the choice
  (localStorage), updates the `<html lang>` attribute and the page title.
- Contact page has no form: a "Copy email" button with a visible confirmation
  and a selectable-text input as a fallback when the clipboard is blocked.
- No phone, address, grades or other personal identifiers anywhere on the site.
- Images are clearly marked placeholders until real photos are provided.

## Commands

No build step and no dependencies. The site **must be served over HTTP** —
opening `index.html` directly from disk (the `file://` scheme) blocks loading
the JSON translation files, and the pages would show an error message instead
of the real texts.

Serve the folder statically with one of these commands, run in the project
root:

```bash
# macOS / Linux
python3 -m http.server 8080

# Windows
python -m http.server 8080
```

Then visit http://localhost:8080.

Deploy: upload every file and folder as-is to the host's public directory.

## Conventions

- No frameworks, no package installs, no external CDN requests.
- All user-facing text goes through `data-i18n` (textContent),
  `data-i18n-aria` (aria-label) or `titles.*` (document title) in the JSON files.
- Dark theme tokens are defined once in `assets/css/style.css` under `:root`:
  background `#0F1115`, cards `#171A21`, text `#E8EAED`, one bright accent.
- Light animations only; all motion is disabled under `prefers-reduced-motion`.
- Accessibility: semantic HTML landmarks, skip link, visible focus states,
  keyboard-navigable menu and language selector, contrast at least 4.5:1.

## Acceptance criteria

1. All six pages load and navigate correctly from the shared header on desktop
   and at 360 px width (mobile menu is collapsible and keyboard accessible).
2. Language switcher works on every page and on mobile: the page text, `<html
   lang>` and the tab title change; the choice persists after a reload.
3. No untranslated strings anywhere, including buttons, statuses and the
   mobile menu toggle.
4. If translation files fail to load (for example when opened from disk), a
   clear trilingual message is shown instead of raw keys, explaining that the
   site must be served over HTTP or reloaded.
4. The Contact page copies the email and shows a confirmation; when the
   clipboard is blocked, a selectable text field is shown as a fallback.
5. Content contains no invented facts and no personal identifiers (phone,
   address, grades); images are marked placeholders.
6. HTML/CSS/JS only — nothing to install, nothing to build.
