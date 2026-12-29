# MarkdownPad.Pro

**Official website:** [https://MarkdownPad.pro](https://MarkdownPad.pro)

A cross-platform desktop Markdown tool built around three conversions: **Markdown to Image**, **Markdown to PDF**, and **Markdown to HTML**. Write Markdown and raw HTML side by side, preview with the exact renderer used for export, pick one of six theme styles, and ship a single self-contained file.

> MarkdownPad.Pro is an independent product. It is not affiliated with MarkdownPad or its paid edition "MarkdownPad Pro". [https://MarkdownPad.pro](https://MarkdownPad.pro) is the only official website.

---

## Table of Contents

- [Why MarkdownPad.Pro](#why-markdownpadpro)
- [Core Capabilities](#core-capabilities)
  - [Three Output Formats](#three-output-formats)
  - [Markdown + HTML Syntax](#markdown--html-syntax)
  - [Six Theme Styles](#six-theme-styles)
  - [Typography & Canvas Controls](#typography--canvas-controls)
  - [Editor](#editor)
  - [Preview & Export Workflow](#preview--export-workflow)
  - [Pre-export Checks](#pre-export-checks)
- [Platforms & Languages](#platforms--languages)
- [Trial & Licensing](#trial--licensing)
- [About This Repository](#about-this-repository)
  - [Repository Structure](#repository-structure)
  - [Run Locally](#run-locally)
  - [Implementation Notes](#implementation-notes)
  - [Contributing](#contributing)
- [Links](#links)

---

## Why MarkdownPad.Pro

Finishing a document is rarely the hard part — handing it off is. A raw `.md` file usually cannot be opened by the recipient, and a plain screenshot loses the table of contents, links, code highlighting, and typography.

MarkdownPad.Pro solves that hand-off with one document and three deliverables:

- **A long image** for social networks and feeds, where readers scroll through the whole post in place.
- **A PDF** for archiving, sharing, and signing, with CJK fonts and working TOC bookmarks.
- **A single offline HTML file** with styles, images, math, and diagrams inlined — double-click it on any computer, with or without a network, and it looks the same.

Preview and export share one rendering pipeline (`parse → sanitize → enhance`), so what you see in the preview is what lands in the exported file.

---

## Core Capabilities

### Three Output Formats

| Format | What it produces | Key options |
| --- | --- | --- |
| **Image** | The entire document rendered as one long image for social distribution | PNG / JPEG / SVG; width 360–1600px (default 800px); pixel scale 1–3×; exact output pixel dimensions shown before export; optional page number; copy PNG to clipboard; SVG is vector and does not use pixel scale |
| **PDF** | Print-engine output with correct CJK fonts, TOC bookmarks, and sensible pagination | Suitable for archives and formal delivery |
| **HTML** | One self-contained file with inline styles, images, math, and diagrams | Theme style on/off, embed images, generate TOC, show metadata, minify output, page title & author override, built-in CSP blocking external scripts and form submission by default |

**No theme / semantic body:** Unchecking "Theme style" (or selecting **No theme**) outputs a plain semantic `<article>` with no card chrome, ready to embed into an existing site or CMS. **Embed images remains available** in this mode — local images can still be converted to Base64 so the exported HTML stays a single file.

### Markdown + HTML Syntax

Markdown and HTML can be mixed freely in the same document with no toggle:

- **Markdown:** headings, lists, tables, task lists, blockquotes, fenced code blocks, footnotes, math (`$...$` and `$$...$$`), Mermaid diagrams, callouts (`> [!TIP]`), admonition containers (`::: tip`), highlights (`==...==`), superscript/subscript, and emoji shortcodes.
- **Raw HTML:** both block-level and inline tags work — `<div>`, `<details>`, `<summary>`, `<table>`, `<figure>`, `<span style>`, `<mark>`, `<kbd>`, and more — previewed and exported alongside Markdown.
- **Sanitization:** dangerous tags (`<script>`, `<style>`, `<iframe>`, `<object>`, `<embed>`, `<form>`, `<button>`, `<audio>`, `<video>`, `<link>`, `<meta>`, and others), event handlers, `javascript:` URLs, and `position: fixed` styles are removed before rendering.
- **Image resolution:** raw `<img>` and Markdown images accept local relative paths and `data:image/...;base64` URLs. Images that cannot be resolved (including remote URLs) render as an "Unavailable image" placeholder instead of breaking the layout.

### Six Theme Styles

Five distinct card themes plus a plain semantic option. Preview and export use the same stylesheet — there is no second set of styles.

| Theme | Accent | Best for |
| --- | --- | --- |
| **No theme** | `#24292f` | Plain semantic article with no card chrome or page number; 820px canvas by default; ideal for sites and CMS |
| **Tech Blue** | `#0066ff` | Blue-red accents, centred title with gradient underline; tech posts and product launches |
| **Vibrant Orange** | `#ff6a00` | Warm orange gradient title and pill-shaped section headings; commerce and operations content |
| **Notebook** | `#3498db` | Ruled paper, red binding line, handwritten-style numbering; notes and tutorials |
| **Business Brief** | `#3b82f6` | Restrained whitespace, deep-blue headings, thin gradient top rule; client deliverables and reports |
| **Crimson Editorial** | `#ff0033` | High-contrast black, white and red with corner mark and bold emphasis; essays and opinion pieces |

### Typography & Canvas Controls

- Font family: default / sans-serif / serif / monospace
- Font size: 13–20px
- Line height: 1.4–2.1
- Corner radius: 0–24px
- Canvas width: 360–1600px (default 800px)
- Background: follow theme / solid / gradient / texture
- Optional page number
- One-click reset; radius and page number are automatically disabled under **No theme**

### Editor

- **Three views:** editor-only, split, and preview-only, with a draggable splitter (double-click to reset)
- **Outline:** generated live from headings, click to jump, collapsible
- **Find & replace:** match case, whole word, regular expressions, replace one or all, live match count
- **Tabs:** manage multiple documents with unsaved indicators; drag and drop `.md` or text files to open
- **Syntax highlighting & line numbers:** colour-coded headings, lists, code, math, highlights and links; line numbers toggleable
- **Auto-save:** drafts written every 10, 30 or 60 seconds, recoverable after an unexpected exit
- **Shortcut cheat sheet:** built-in panel listing save, find, export, print, tab switching and more
- **Status bar:** cursor position, character count, save state, encoding, line endings, current theme, recent files, and one-click access to theme and syntax panels

### Preview & Export Workflow

- **Live preview:** shares the exact renderer with export; refreshes immediately on theme or option changes
- **Browser preview (`F5`):** floating preview window that can be dragged aside while you type; live sync on by default, manual refresh when disabled; one-click open in the system browser
- **Sync scrolling:** proportional editor/preview scroll linking, toggleable
- **Dedicated full-screen export page:** options on the left, browser preview on the right, one export button at the bottom
- **Four presets:**
  - *Default* — full page + embedded images
  - *Client delivery* — with TOC + author + minified output
  - *Embed in site* — body snippet only
  - *Print archive* — PDF
- **One-click toolbar export:** dropdown to save directly as PNG / JPEG / SVG, copy PNG to clipboard, open image export settings, or save as PDF
- **Export done screen:** shows the file path and output details, with one-click open in browser, copy path, keep editing, or return to settings

### Pre-export Checks

Images and diagrams are validated locally — remote images are never downloaded. Missing images, invalid diagrams, and size warnings are summarised before export with expandable details, so you know the result before you ship it.

---

## Platforms & Languages

| Platform | Requirement |
| --- | --- |
| Windows | Windows 10 / 11, 64-bit installer |
| macOS | macOS 12+, Apple Silicon and Intel, disk image |
| Linux | x86_64, AppImage |

- **Interface languages:** English and Simplified Chinese.
- The website and application default to the browser/system language and remember an explicit user choice.

---

## Trial & Licensing

- **15-day full-feature trial:** every feature, all six themes, and all three output formats; no account required, no nag screens, no payment method required.
- **After the trial ends:** existing documents can still be opened, viewed, and exported, with no blocking dialogs and no watermarks.
- **Lifetime license:** $14.99 one-time purchase, 1 user / 3 devices (deactivate to move to a new machine), commercial use included, free lifetime upgrades including major versions, stable and beta update channels, and a 30-day no-questions refund.
- Platform-native keyboard shortcuts; no new shortcut scheme to learn.

---

## About This Repository

This repository holds the **static marketing website** for MarkdownPad.Pro. It is plain HTML, CSS, and vanilla JavaScript — no build step, no package manager, no external runtime dependencies, and no network requests. All icons are inline SVG, and the demos are native DOM animations with a `prefers-reduced-motion` static fallback.

### Repository Structure

```text
.
├── index.html              # Home: animated hero demo, conversion pipeline, theme gallery,
│                           #   interactive export demo, pricing and FAQ
├── features.html           # Full feature map: editor, preview & themes, export
├── download.html           # Platform downloads, trial and lifetime license
├── .gitignore              # Excludes .workbuddy/
└── assets/
    ├── css/
    │   ├── site.css        # Site layout, responsive design, hero demo window, bilingual rules
    │   ├── cards.css       # The five card themes, typography, raw HTML and task-list styles
    │   ├── doc.css         # Document / article typography for plain semantic output
    │   └── article.css     # Plain "No theme" article styles
    └── js/
        ├── data.js         # Theme definitions, English/Chinese demo documents
        ├── md.js           # Markdown + HTML parser, sanitizer, renderer (MD namespace)
        └── site.js         # Language switcher, hero animation, theme gallery,
                            #   interactive export demo, download feedback
```

### Run Locally

Any static file server works. From the repository root:

```bash
python -m http.server 8000
```

or:

```bash
npx serve .
```

Then open `http://localhost:8000`. Opening `index.html` directly via `file://` also works, though a local server is recommended so that relative asset paths behave identically to production.

### Implementation Notes

- **Bilingual by default:** every page sets `document.documentElement.lang` before CSS loads using `localStorage['mdp.lang.v2']` if present, otherwise `navigator.languages` / `navigator.language` (falling back to English). The language selector remembers an explicit choice across pages and sessions.
- **One renderer for preview and export:** `assets/js/md.js` exposes `MD.render`, `MD.sanitize`, and helpers used by the hero demo, theme gallery, and export demo in `assets/js/site.js`.
- **Theme source of truth:** `SITE_DATA.THEMES` in `assets/js/data.js` defines the six theme styles; `assets/css/cards.css` provides the five card theme stylesheets.
- **Hero demo:** native DOM animation driven by an `IntersectionObserver` and an async sequence with cancellation tokens, no video or external media. Pointer, ripple, and theme-popup coordinates are converted back to local window pixels from the scaled `--hs` container.
- **Interactive export demo:** format switching (HTML / PDF / Image), theme selection, embed-images toggle, compression, pixel-size readout, and live file-size estimate all update the preview immediately.
- **Download and purchase links:** the current site build uses placeholder download/purchase actions; wire them to real installer URLs and checkout links before production release.
- **Excluded from Git:** `.workbuddy/` is listed in `.gitignore` and is never committed.

### Contributing

- Keep the site dependency-free and build-free.
- Keep English and Simplified Chinese copy in sync (`data-lang="zh"` / `data-lang="en"` spans, plus `DICT` in `assets/js/site.js`).
- Product facts must match the actual desktop application; do not invent features or capabilities.
- **All Git commit messages must be written in English.**
- Commits are made locally; do not push unless explicitly asked.

---

## Links

- **Official website:** [https://MarkdownPad.pro](https://MarkdownPad.pro)
- **Home:** [https://MarkdownPad.pro/index.html](https://MarkdownPad.pro/index.html)
- **Features:** [https://MarkdownPad.pro/features.html](https://MarkdownPad.pro/features.html)
- **Download:** [https://MarkdownPad.pro/download.html](https://MarkdownPad.pro/download.html)
- **Source repository:** [https://github.com/babosa/www.MarkdownPad.Pro](https://github.com/babosa/www.MarkdownPad.Pro)

© 2026 MarkdownPad.Pro
