# AGENTS.md — Render Flow Agent Guide

This document is the single source of truth for AI agents (and human contributors) working on the **Render Flow** codebase. Every section directly reflects the repository's verified architecture, source code conventions, and non-negotiable engineering constraints. Read this document in full before performing any work.

---

## 1. Project Overview & Core Mission

**Render Flow** is a zero-backend, fully client-side static web application built with React 18, Vite, and JavaScript/JSX. It is hosted on GitHub Pages with automated CI/CD via GitHub Actions (`.github/workflows/deploy.yml`).

The application converts code, markup, and structured data into high-resolution PNG images entirely within the user's browser. No user code, markdown, formulas, or images are ever transmitted to any external server or API.

### Conversion Modes
1. **HTML to PNG**: Renders arbitrary HTML/CSS markup within an isolated hidden iframe, inlines external assets (CSS, images) as base64 data URIs, sanitizes markup via DOMPurify, and exports high-DPI PNGs using `html-to-image`.
2. **Mermaid to PNG**: Parses Mermaid diagram syntax into SVG using dynamic `mermaid` imports, injects base64-encoded webfonts, renders the SVG onto an HTML `<canvas>`, and exports to PNG via canvas blob serialization.
3. **LaTeX to PNG**: Compiles LaTeX mathematical formulas to HTML using KaTeX, renders inside an isolated iframe to prevent global stylesheet collisions, and exports to PNG via `html-to-image`.
4. **Notes Mode (4th Mode)**: Accepts structured educational chapter JSON, validates schemas, flattens content into atomic blocks, calculates DOM height measurements to paginate content across two-column print-ready A4 pages (210mm × 297mm), renders LaTeX equations and SVG coordinate diagrams, and exports multi-page 300 DPI PNG sets.

---

## 2. Tech Stack & Dependencies

All dependencies are locked in [package.json](file:///e:/Antigravity/Projects/render-flow/package.json) and must remain client-side only:

### Core Framework & Build Tooling
- **React**: `^18.3.1` (`react`, `react-dom`)
- **Vite**: `^5.4.0` (with `@vitejs/plugin-react` `^4.3.1`)
- **Base Path**: `/render-flow/` configured in `vite.config.js` for GitHub Pages hosting

### Code Editor (CodeMirror 6)
- **@codemirror/view**: `^6.43.15`
- **@codemirror/state**: `^6.7.6`
- **@codemirror/language**: `^6.13.1`
- **@codemirror/commands**: `^6.11.1`
- **@codemirror/theme-one-dark**: `^6.1.3`
- **Language extensions**: `@codemirror/lang-html` (`^6.4.12`), `@codemirror/lang-json` (`^6.0.2`), `@codemirror/lang-markdown` (`^6.5.2`)

### Conversion & Rendering Engines
- **html-to-image**: `^1.11.13` (DOM-to-PNG rasterization)
- **katex**: `^0.18.4` (LaTeX mathematical typesetting)
- **mermaid**: `^11.16.0` (diagram syntax parsing and SVG generation)
- **dompurify**: `^3.4.14` (client-side XSS markup sanitization)

### Testing Framework
- **vitest**: `^3.2.6` (test runner)
- **jsdom**: `^29.1.1` (headless DOM environment)
- **@testing-library/react**: `^16.3.2` & **@testing-library/dom**: `^10.4.1`

---

## 3. Verified Commands & Scripts

All project tasks run via npm scripts declared in [package.json](file:///e:/Antigravity/Projects/render-flow/package.json):

| Task | Command | Purpose / Execution Details |
| :--- | :--- | :--- |
| **Install** | `npm ci` (or `npm install`) | Clean install locked to `package-lock.json` |
| **Dev Server** | `npm run dev` | Starts Vite dev server locally on `http://localhost:5173/render-flow/` |
| **Build** | `npm run build` | Compiles application and docs into production-ready `dist/` |
| **Preview** | `npm run preview` | Serves built `dist/` bundle locally for pre-release verification |
| **Test** | `npm run test` (or `npx vitest run`) | Executes full Vitest unit test suite |
| **Deploy** | Automated | Git push to `main` triggers `.github/workflows/deploy.yml` |

> [!NOTE]
> There is no ESLint or lint script configured in `package.json`. Code quality and import integrity are verified via `npm run test` and `npm run build`.

---

## 4. Repository Folder Map

```
render-flow/
├── .agent/                             # Agent workflows and project rules
│   ├── rules/
│   │   └── project-rules.md            # Non-negotiable workspace hard rules
│   ├── skills/
│   │   └── charles-unslop/             # Design and aesthetic refinement skill
│   └── workflows/
│       ├── diagnose-bug.md             # Bug diagnosis workflow
│       ├── new-feature.md              # New feature implementation workflow
│       └── pre-commit-check.md         # Quality and build verification workflow
├── .github/
│   └── workflows/
│       └── deploy.yml                  # CI/CD deployment to GitHub Pages
├── .Jules/                             # Session learnings and design audit records
│   ├── bolt.md                         # Performance & bundle optimization log
│   └── palette.md                      # UI/UX & accessibility design tokens log
├── docs/                               # Architectural and design documentation
│   ├── jules-reports/                  # Diagnostic and performance reports
│   ├── ARCHITECTURE.md                 # Pipeline architectural specifications
│   ├── DECISIONS.md                    # Architectural Decision Records (ADRs)
│   ├── NOTES_MODE.md                   # Notes Mode roadmap and tracking
│   ├── PROJECT_STATE.md                # Working state and session logs
│   ├── PROMPT_TEMPLATES.md             # Project-specific agent prompt templates
│   ├── notes-mode-schema.md            # Notes Mode JSON schema specification
│   └── notes-mode-chatgpt-master-prompt.md # Chapter JSON authoring prompt
├── public/                             # Static public assets
│   ├── fonts/                          # Self-hosted woff2 webfonts (Arya, Montserrat, etc.)
│   ├── favicon.svg                     # SVG favicon
│   └── sitemap.xml                     # Search engine sitemap
├── src/                                # Application source code
│   ├── assets/                         # Static React asset imports
│   ├── components/                     # React UI components
│   │   ├── A4Page.jsx                  # 210mm × 297mm page layout container
│   │   ├── CodeEditor.jsx              # CodeMirror 6 editor wrapper
│   │   ├── ErrorCard.jsx               # Error display card with copy button
│   │   ├── FeatureCards.jsx            # Landing page conversion mode feature cards
│   │   ├── Footer.jsx                  # Application footer with 3D animation
│   │   ├── Header.jsx                  # Navigation header bar
│   │   ├── Hero.jsx                    # Landing page hero component
│   │   ├── HtmlConverter.jsx           # HTML mode converter container
│   │   ├── InputCard.jsx               # Mode selector and workspace input container
│   │   ├── LatexConverter.jsx          # LaTeX mode converter container
│   │   ├── MermaidConverter.jsx        # Mermaid mode converter container
│   │   ├── NotesBlockComponents.jsx    # Atomic question/solution block components
│   │   ├── NotesConverter.jsx          # Notes mode converter container with PNG export
│   │   ├── NotesModeCard.jsx           # Notes preview card and content renderers
│   │   └── OutputCard.jsx              # Preview card with image preview & modal
│   ├── hooks/                          # Custom conversion hooks
│   │   ├── inlineResources.js          # Inlines external CSS/images as data URIs
│   │   ├── useHtmlToPngConversion.js   # HTML to PNG conversion pipeline
│   │   ├── useLatexToPngConversion.js  # LaTeX to PNG conversion pipeline
│   │   ├── useMermaidToPngConversion.js# Mermaid to PNG conversion pipeline
│   │   ├── useNotesToPngConversion.js  # Notes JSON to paginated A4 PNG pipeline
│   │   └── useReveal.js                # IntersectionObserver 3D animation hook
│   ├── lib/
│   │   └── notesMode/                  # Notes Mode core processing engine
│   │       ├── diagrams/               # SVG coordinate math diagram components
│   │       │   ├── CoordinateContext.js
│   │       │   ├── CoordinatePlane.jsx
│   │       │   ├── LineSegment.jsx
│   │       │   ├── Point.jsx
│   │       │   └── Shape.jsx
│   │       ├── flattenToBlocks.js      # Chapter JSON to sequential block flattener
│   │       ├── paginate.js             # DOM height measurement & pagination logic
│   │       ├── renderEquation.js       # KaTeX formula renderer with memory cache
│   │       └── validateSchema.js       # JSON schema validator
│   ├── styles/                         # CSS Modules and global stylesheets
│   │   ├── Docs.module.css             # Documentation page stylesheet
│   │   ├── globals.css                 # Global typography, resets, Neumorphic tokens
│   │   ├── Home.module.css             # Main application layout stylesheet
│   │   └── print.css                   # Print media styles (@page A4, @media print)
│   ├── utils/                          # Shared utilities
│   │   ├── canvasToBlob.js             # Offscreen canvas scaling & PNG blob generator
│   │   ├── createIsolatedIframe.js     # Sandboxed hidden iframe creator
│   │   └── requestHelpers.js           # Concurrency & race condition guard
│   ├── App.jsx                         # Main app root & mode state management
│   ├── docs.jsx                        # Entry point for /docs.html build
│   ├── DocsApp.jsx                     # Documentation page root component
│   └── main.jsx                        # Entry point for /index.html build
├── index.html                          # Single-page app entry HTML
├── docs.html                           # Documentation multi-page entry HTML
├── vite.config.js                      # Vite build configuration with vendor chunking
└── vitest.config.js                    # Vitest configuration
```

---

## 5. Conversion Pipeline Architectures

### A. HTML to PNG Pipeline
- **Primary Hook**: [src/hooks/useHtmlToPngConversion.js](file:///e:/Antigravity/Projects/render-flow/src/hooks/useHtmlToPngConversion.js)
- **Supporting Helpers**: `src/hooks/inlineResources.js`, `src/utils/createIsolatedIframe.js`
- **Execution Flow**:
  1. Validates non-empty input; alerts if raw markup exceeds 500k characters.
  2. Spawns an isolated hidden iframe via `createIsolatedIframe()` to prevent style pollution.
  3. Recursively fetches and inlines external CSS stylesheets and image URLs as base64 data URIs via `inlineResources()`.
  4. Sanitizes the complete document markup with `DOMPurify.sanitize(..., { WHOLE_DOCUMENT: true, ADD_TAGS: ['style', 'link'], ADD_ATTR: ['style', 'rel', 'href'] })`.
  5. Injects sanitized HTML into the iframe document and waits for `readyState === 'complete'`.
  6. Executes `waitForFontsAndImages()` to await `document.fonts.ready`, pending `<img>` load events, and DOM mutation quiescence (MutationObserver with 400ms debounce).
  7. Resolves explicit dimensions from style attributes or falls back to `scrollWidth` / `scrollHeight`.
  8. Enforces the **200M total pixel guardrail** (`finalWidth * finalHeight <= 200,000,000`).
  9. Rasterizes iframe DOM to PNG via `html-to-image.toPng()`.

### B. Mermaid to PNG Pipeline
- **Primary Hook**: [src/hooks/useMermaidToPngConversion.js](file:///e:/Antigravity/Projects/render-flow/src/hooks/useMermaidToPngConversion.js)
- **Execution Flow**:
  1. Dynamically imports `mermaid` on demand (`await import('mermaid')`).
  2. Initializes Mermaid configuration with client-side theme settings (`suppressErrorRendering: true`).
  3. Parses input syntax via `mermaid.parse(code)`.
  4. Renders diagram to SVG string via `mermaid.render(id, code)`.
  5. Inlines base64 webfonts into SVG `<style>` tags to preserve typography in canvas exports.
  6. Converts SVG string to a safe base64 data URI (avoiding Chrome blob URL `<foreignObject>` canvas tainting).
  7. Loads SVG image into an offscreen HTML `<canvas>` scaled by the target DPI factor.
  8. Enforces the 200M pixel guardrail before canvas allocation.
  9. Serializes canvas pixels to a high-resolution PNG blob via `canvasToBlob()`.

### C. LaTeX to PNG Pipeline
- **Primary Hook**: [src/hooks/useLatexToPngConversion.js](file:///e:/Antigravity/Projects/render-flow/src/hooks/useLatexToPngConversion.js)
- **Execution Flow**:
  1. Dynamically imports `katex` on demand (`await import('katex')`).
  2. Compiles LaTeX equation string into KaTeX HTML (`displayMode: true`, `throwOnError: true`).
  3. Sanitizes KaTeX HTML output using `DOMPurify.sanitize()`.
  4. Injects markup and KaTeX CSS into an isolated sandboxed iframe.
  5. Waits for `document.fonts.ready` to ensure KaTeX math glyph webfonts are rendered.
  6. Measures natural bounding box of `.katex-display` container.
  7. Enforces the 200M pixel canvas guardrail.
  8. Rasterizes container to PNG via `html-to-image.toBlob()`.

### D. Notes Mode Pipeline
- **Primary Hook**: [src/hooks/useNotesToPngConversion.js](file:///e:/Antigravity/Projects/render-flow/src/hooks/useNotesToPngConversion.js)
- **Core Library**: `src/lib/notesMode/` (`validateSchema.js`, `flattenToBlocks.js`, `paginate.js`, `renderEquation.js`)
- **Execution Flow**:
  1. Validates chapter JSON against schema definitions in `validateSchema.js`.
  2. Flattens structured questions, solutions, and sub-blocks into a sequential array of atomic blocks (`flattenToBlocks.js`).
  3. Renders equations using KaTeX with memory-cached rendered output (`renderEquation.js`).
  4. Mounts blocks in an offscreen measurement container to determine true rendered heights (`paginate.js`).
  5. Partitions blocks across standard two-column A4 pages (210mm × 297mm) with balanced column breaking and row-height alignment.
  6. Renders paginated `A4Page` components with coordinate plane SVG diagrams and Neumorphic cards.
  7. Exports each paginated page sequentially to a 300 DPI PNG image using `html-to-image`.

---

## 6. Non-Negotiable Hard Rules (Absolute Constraints)

1. **Zero-Backend & Static Hosting Constraint**: Render Flow runs 100% in the browser and is hosted on GitHub Pages. Never suggest or implement any backend server, Node runtime dependency in production code, serverless API, server-rendered route, background worker, or external database.
2. **File-Disjoint Scoping**: Never modify existing conversion hooks (`useHtmlToPngConversion.js`, `useMermaidToPngConversion.js`, `useLatexToPngConversion.js`, `useNotesToPngConversion.js`) when implementing a new feature or mode. New features get dedicated, separate files.
3. **Diagnose Before Fixing**: Never combine diagnostic investigation and bug fixing into a single task. Always diagnose first, present evidence and raw observed logs, and wait for confirmation before proposing a targeted fix. One change at a time.
4. **Accuracy First**: Math formulas, equations, and diagrams must be 100% mathematically accurate. Content describes semantic meaning; the client-side renderer determines layout. Layout is secondary to correctness.
5. **Content vs. Layout Separation**: JSON and source markup describe meaning; the client-side renderer decides pagination and layout. Never hardcode presentation data into content schemas.
6. **200M Pixel Canvas Guardrail**: Every PNG conversion pipeline must enforce `finalWidth * finalHeight <= 200,000,000` total pixel guardrail post-DPI scaling before allocating any canvas or image buffer to prevent browser memory exhaustion.
7. **Empirical Verification Only**: Never report a result you did not actually observe. If a test or environment cannot be executed, say so explicitly. Fabricated diagnostics or simulated passes are unacceptable.
8. **Verbatim Diagnostic Logging**: Diagnostic tasks must output raw, unedited console-logged values and stack traces, not summarized interpretations.
9. **Incremental Conventional Commits**: When making commits, work in small, logical units using conventional commit syntax (`feat:`, `fix:`, `refactor:`, `test:`, `docs:`).
10. **Human, Benefit-Driven UI Copy**: All UI labels, documentation, and error text must read like a real person wrote it: confident, plain-language, and benefit-driven. Strictly avoid negative-list filler copy such as "No X, no Y, no Z".

---

## 7. Operational Coding Conventions

### Concurrency & Race-Condition Guarding
- All asynchronous operations in conversion hooks must maintain a `latestRequestIdRef` counter and execute state updates via `runIfLatest(requestId, latestRequestIdRef, callback)` from [src/utils/requestHelpers.js](file:///e:/Antigravity/Projects/render-flow/src/utils/requestHelpers.js). This guarantees that rapid successive user clicks or keystrokes never overwrite modern state with stale data.

### Lazy-Loading & Bundle Chunking
- Heavy conversion libraries (`mermaid`, `katex`, `html-to-image`) exceed 500kB and must **never** be imported statically at top level in user-facing components.
- Always dynamically import them on demand inside conversion hooks:
  ```javascript
  const { default: mermaid } = await import('mermaid');
  const { default: katex } = await import('katex');
  const { toPng, toBlob } = await import('html-to-image');
  ```
- Vendor chunking in `vite.config.js` isolates these libraries into `vendor-mermaid`, `vendor-katex`, and `vendor-html-to-image`. `modulePreload` is explicitly configured to prevent preloading these heavy chunks on initial landing page load.

### Canvas Tainting & SVG Rendering in Chromium
- Never render SVGs containing `<foreignObject>` or HTML markup to canvas via `URL.createObjectURL(blob)` in Chromium browsers—doing so marks the canvas as tainted and throws a security error on `.toDataURL()` or `.toBlob()`.
- Always convert SVG strings to UTF-8 safe base64 data URIs (`data:image/svg+xml;base64,...`) before drawing onto `<canvas>`.

### Security & Sanitization
- Every piece of user-supplied HTML, equation output, or Mermaid SVG markup must pass through `DOMPurify.sanitize()` prior to DOM insertion.
- When rendering user HTML or equations, always mount them inside sandboxed hidden iframes generated by `createIsolatedIframe()` to prevent script execution and CSS leaking into the parent app.

### Neumorphic UI & Accessibility (WCAG AA)
- Maintain Render Flow's Neumorphic styling tokens (`.neu-card`, `.neu-raised`, `.neu-recessed`, `.neu-button`, `.neu-input`) defined in [src/styles/globals.css](file:///e:/Antigravity/Projects/render-flow/src/styles/globals.css).
- Ensure full keyboard accessibility and screen-reader support:
  - Mode switchers must implement `role="tablist"` and `role="tab"` with roving `tabIndex`.
  - Asynchronous status updates must be announced via live regions (`role="status"`, `aria-live="polite"`).
  - All interactive buttons and textareas must have explicit, accessible `aria-label`s.
  - Interactive elements must maintain visible focus rings via `:focus-visible`.

### Performance Patterns
- Cache expensive regex parsing and stringified options in module-scoped Maps or WeakMaps.
- Use imperative `for` loops rather than chained `.map().filter()` or intermediate array copies when paginating or processing large JSON trees.
- Wrap heavy static preview components in React `memo`.

---

## 8. Diagnostic & Investigation Workflow

Follow this procedure for all bug investigations, rendering discrepancies, and pipeline failures:

```
Bug Investigation Workflow
├── 1. Reproduce      ──► Replicate failure under controlled conditions
├── 2. Instrument     ──► Insert targeted, temporary console.log() statements
├── 3. Execute & Log  ──► Capture unedited, verbatim output & stack traces
├── 4. Root Cause     ──► Cite exact file and line numbers with empirical evidence
├── 5. Propose Fix    ──► Detail targeted solution architecture (DO NOT apply code yet)
└── 6. Approval Gate  ──► Await user confirmation before modifying source code
```

### Reporting Diagnostic Results
Always use this scannable structure:
```markdown
### Findings
[Verified symptoms and observed behavior]

### Raw Observed Output
[Verbatim console logs, dimensions, or error stack traces]

### Root Cause
[Technical explanation citing exact file and line numbers]

### Recommended Solution
[Specific fix proposal conforming to Render Flow hard rules; await user approval before editing]
```

---

## 9. Verification & Pre-Commit Checklist

Before declaring any implementation complete or creating a commit, verify all of the following:

1. **Unit Tests Pass**:
   ```bash
   npm run test
   ```
   Ensure 100% test pass rate across components, hooks, and Notes Mode utilities.
2. **Production Build Clean**:
   ```bash
   npm run build
   ```
   Verify that Vite compiles cleanly into `dist/` without broken imports, syntax errors, or chunk size regressions.
3. **No Lingering Instrumentation**:
   Scan modified files to ensure all temporary `console.log()` statements and debug helpers have been removed. Production code must only contain intentional warnings (e.g. `console.warn` for font fallbacks).
4. **No Secret or Credential Leaks**:
   Confirm no API keys, private tokens, or local environment paths are committed.
5. **Preserve Untouched Features**:
   Verify that changes adhere to File-Disjoint Scoping and have not altered existing conversion modes.
6. **Git Status & Scoped Commit**:
   ```bash
   git status
   git diff
   ```
   Confirm only files within the approved scope are modified, and commit with a clean, conventional commit message (`feat:`, `fix:`, `refactor:`, `test:`, `docs:`).
