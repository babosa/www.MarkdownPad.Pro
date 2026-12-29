<div align="center">

<h1 align="center">MarkdownPad.Pro</h1>

<h3 align="center">Markdown to Image, PDF, and HTML</h3>

<p align="center">One document, three deliverables. Write Markdown and raw HTML side by side, preview with the exact renderer used for export, and ship a single self-contained file.</p>

<p align="center">
  <img src="https://img.shields.io/badge/platforms-Windows%20%7C%20macOS%20%7C%20Linux-1f6feb?style=flat-square" alt="Platforms">
  <img src="https://img.shields.io/badge/output-Image%20%7C%20PDF%20%7C%20HTML-d64a2a?style=flat-square" alt="Outputs">
  <img src="https://img.shields.io/badge/themes-6%20styles-3498db?style=flat-square" alt="Themes">
  <img src="https://img.shields.io/badge/trial-15%20days%20free-2da44e?style=flat-square" alt="Trial">
</p>
![Outputs](https://img.shields.io/badge/output-Image%20%7C%20PDF%20%7C%20HTML-d64a2a?style=flat-square)
![Themes](https://img.shields.io/badge/themes-6%20styles-3498db?style=flat-square)
![Trial](https://img.shields.io/badge/trial-15%20days%20free-2da44e?style=flat-square)

</div>

---

## Contents

- [Overview](#overview)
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
- [Official Website](#official-website)

---

## Overview

Finishing a document is rarely the hard part — handing it off is. A raw `.md` file usually cannot be opened by the recipient, and a plain screenshot loses the table of contents, links, code highlighting, and typography.

MarkdownPad.Pro is a cross-platform desktop Markdown tool built around that hand-off:

| Deliverable | Use case |
| --- | --- |
| **Long image** | Post directly to social networks and feeds; readers scroll through the whole document in place |
| **PDF** | Archive, share, and sign with CJK fonts, TOC bookmarks, and sensible pagination |
| **Single-file HTML** | Double-click offline on any computer with styles, images, math, and diagrams inlined |

Preview and export share one rendering pipeline, so what you see in the preview is what lands in the exported file.

```mermaid
flowchart LR
  A["Markdown + HTML"] --> B["Parse"]
  B --> C["Sanitize"]
  C --> D["Enhance"]
  D --> E["Live Preview"]
  D --> F["Image / PDF / HTML"]
```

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

Markdown and HTML can be mixed freely in the same document with no toggle.

| Markdown | Raw HTML |
| --- | --- |
| Headings, lists, tables, task lists, blockquotes, fenced code blocks, footnotes, math (`$...$` and `$$...$$`), Mermaid diagrams, callouts (`> [!TIP]`), containers (`::: tip`), highlights (`==...==`), superscript/subscript, emoji shortcodes | Block-level and inline tags such as `<div>`, `<details>`, `<summary>`, `<table>`, `<figure>`, `<span style>`, `<mark>`, `<kbd>` — previewed and exported alongside Markdown |

<details>
<summary>Sanitization & image resolution</summary>

- **Removed before rendering:** `<script>`, `<style>`, `<iframe>`, `<object>`, `<embed>`, `<form>`, `<button>`, `<textarea>`, `<select>`, `<template>`, `<link>`, `<meta>`, `<base>`, `<audio>`, `<video>` and similar risky tags; event-handler attributes; `javascript:` URLs; and `position: fixed` in inline styles.
- **Allowed attributes:** `class`, `id`, `title`, `align`, `width`, `height`, `open`, `colspan`, `rowspan`, `start`, `style`, `href`, `target`, `rel`, `alt`, `src`, `type`, `value`, `disabled`, `checked`, `summary`, plus `data-*` and `aria-*`.
- **Images:** raw `<img>` and Markdown images accept local relative paths and `data:image/...;base64` URLs. Images that cannot be resolved (including remote URLs) render as an "Unavailable image" placeholder instead of breaking the layout.

</details>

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

| Control | Range / options |
| --- | --- |
| Font family | Default / sans-serif / serif / monospace |
| Font size | 13–20px |
| Line height | 1.4–2.1 |
| Corner radius | 0–24px (disabled under No theme) |
| Canvas width | 360–1600px (default 800px) |
| Background | Follow theme / solid / gradient / texture |
| Page number | Optional (disabled under No theme) |

One-click reset is available from the panel footer, along with direct image export.

### Editor

| Feature | Details |
| --- | --- |
| Three views | Editor-only, split, preview-only; draggable splitter, double-click to reset |
| Outline | Generated live from headings, click to jump, collapsible |
| Find & replace | Match case, whole word, regular expressions; replace one or all, live match count |
| Tabs | Multiple documents with unsaved indicators; drag and drop `.md` or text files to open |
| Syntax & line numbers | Colour-coded headings, lists, code, math, highlights and links; line numbers toggleable |
| Auto-save | Drafts written every 10, 30 or 60 seconds, recoverable after an unexpected exit |
| Shortcut cheat sheet | Built-in panel listing save, find, export, print, tab switching and more |
| Status bar | Cursor position, character count, save state, encoding, line endings, current theme, recent files, theme and syntax panels |

### Preview & Export Workflow

1. **Live preview** — shares the exact renderer with export; refreshes immediately on theme or option changes.
2. **Browser preview (`F5`)** — floating window draggable aside while you type; live sync on by default, manual refresh when disabled; one-click open in the system browser.
3. **Sync scrolling** — proportional editor/preview scroll linking, toggleable.
4. **Dedicated full-screen export page** — options on the left, browser preview on the right, one export button at the bottom.
5. **One-click toolbar export** — dropdown to save directly as PNG / JPEG / SVG, copy PNG to clipboard, open image export settings, or save as PDF.
6. **Export done screen** — file path and output details, with one-click open in browser, copy path, keep editing, or return to settings.

<details>
<summary>Export presets & options</summary>

**Four presets:**

- **Default** — full page + embedded images
- **Client delivery** — with TOC + author + minified output
- **Embed in site** — body snippet only
- **Print archive** — PDF

**Options (all reflected live in the preview):**

- Theme style — card style and font from the theme panel; pick No theme or uncheck for semantic body only
- Embed images — local images become Base64; still available under No theme
- Generate TOC — built from heading levels, clickable anchors
- Show metadata — author and date at the top of the document
- Minify output — strip extra whitespace and comments
- Page title & author — override document metadata
- Built-in security policy — exported files ship with a CSP that blocks external scripts and form submission by default

</details>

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
- Keyboard shortcuts follow platform conventions.

---

## Trial & Licensing

| | Full-feature trial | Lifetime license |
| --- | --- | --- |
| **Price** | Free for 15 days | $14.99 one-time purchase |
| **Account** | No account or payment method required | 1 user, 3 devices (deactivate to move) |
| **Features** | Every feature, all six themes, all three formats | Same, plus commercial use and free lifetime upgrades |
| **Conditions** | No nag screens; after expiry existing documents can still be opened, viewed and exported | Stable / beta update channels; 30-day no-questions refund |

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
├── README.md               # This document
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

Then open `http://localhost:8000`. Opening `index.html` directly via `file://` also works, though a local server is recommended so relative asset paths behave identically to production.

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

<div align="center">

<h2 id="official-website" align="center">Official Website</h2>

<p align="center"><strong><a href="https://MarkdownPad.pro">https://MarkdownPad.pro</a></strong></p>

<p align="center"><a href="https://MarkdownPad.pro/index.html">Home</a> · <a href="https://MarkdownPad.pro/features.html">Features</a> · <a href="https://MarkdownPad.pro/download.html">Download</a> · <a href="https://github.com/babosa/www.MarkdownPad.Pro">Source repository</a></p>

<p align="center"><em>MarkdownPad.Pro is an independent product and is not affiliated with MarkdownPad or its paid edition "MarkdownPad Pro". https://MarkdownPad.pro is the only official website.</em></p>

<p align="center">© 2026 MarkdownPad.Pro</p>

</div>
