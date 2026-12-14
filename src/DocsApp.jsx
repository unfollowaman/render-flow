import React from "react";
import styles from "./styles/Docs.module.css";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

function FlowDiagram({ steps, caption }) {
  return (
    <div className={styles.diagramContainer}>
      <div className={styles.flowList} role="list">
        {steps.map((step, idx) => (
          <React.Fragment key={idx}>
            <div className={styles.flowNode} role="listitem">
              {step}
            </div>
            {idx < steps.length - 1 && (
              <div className={styles.flowConnector} aria-hidden="true">
                <div className={styles.flowLine} />
                <svg
                  className={styles.flowArrow}
                  width="10"
                  height="7"
                  viewBox="0 0 10 7"
                >
                  <path d="M0 0 L10 0 L5 7 Z" fill="#012b1b" />
                </svg>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
      {caption && <div className={styles.diagramCaption}>{caption}</div>}
    </div>
  );
}

export default function DocsApp() {
  const handleMobileNavChange = (e) => {
    const hash = e.target.value;
    if (hash) {
      window.location.hash = hash;
    }
  };

  return (
    <div className={styles.page}>
      {/* ── HEADER ─────────────────────────────────── */}
      <Header activePage="docs" />

      {/* ── MAIN CONTENT ───────────────────────────── */}
      <main id="main-content" tabIndex={-1} className={styles.main}>
        <div className={styles.container}>
          {/* ── DESKTOP STICKY SIDEBAR TOC ───────────── */}
          <aside className={styles.sidebar} aria-label="Table of contents">
            <div className={styles.tocGroup}>
              <div className={styles.tocLabel}>GETTING STARTED</div>
              <ul className={styles.tocList}>
                <li>
                  <a href="#overview" className={styles.tocLink}>
                    <svg className={styles.tocIcon} viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
                      <path d="M8 7h8" />
                      <path d="M8 11h8" />
                      <path d="M8 15h5" />
                    </svg>
                    Overview
                  </a>
                </li>
                <li>
                  <a href="#using-each-mode" className={styles.tocLink}>
                    <svg className={styles.tocIcon} viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="3" y="3" width="7" height="7" rx="1.5" />
                      <rect x="14" y="3" width="7" height="7" rx="1.5" />
                      <rect x="3" y="14" width="7" height="7" rx="1.5" />
                      <rect x="14" y="14" width="7" height="7" rx="1.5" />
                    </svg>
                    Using each mode
                  </a>
                </li>
              </ul>
            </div>

            <div className={styles.tocGroup}>
              <div className={styles.tocLabel}>ARCHITECTURE</div>
              <ul className={styles.tocList}>
                <li>
                  <a href="#how-it-works" className={styles.tocLink}>
                    <svg className={styles.tocIcon} viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                    </svg>
                    How it works
                  </a>
                </li>
                <li>
                  <a href="#render-pipelines" className={styles.tocLink}>
                    <svg className={styles.tocIcon} viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 3v12" />
                      <circle cx="18" cy="6" r="3" />
                      <circle cx="6" cy="18" r="3" />
                      <path d="M18 9a9 9 0 0 1-9 9" />
                    </svg>
                    Render pipelines
                  </a>
                </li>
                <li>
                  <a href="#privacy-security" className={styles.tocLink}>
                    <svg className={styles.tocIcon} viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="M9 12l2 2 4-4" />
                    </svg>
                    Privacy & security
                  </a>
                </li>
              </ul>
            </div>

            <div className={styles.tocGroup}>
              <div className={styles.tocLabel}>ABOUT</div>
              <ul className={styles.tocList}>
                <li>
                  <a href="#credits-stack" className={styles.tocLink}>
                    <svg className={styles.tocIcon} viewBox="0 0 24 24" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                    Credits & stack
                  </a>
                </li>
              </ul>
            </div>
          </aside>

          {/* ── MOBILE TOC DROPDOWN ──────────────────── */}
          <div className={styles.mobileToc}>
            <select
              className={styles.mobileSelect}
              onChange={handleMobileNavChange}
              aria-label="Table of contents"
              defaultValue=""
            >
              <option value="" disabled>Jump to section...</option>
              <optgroup label="GETTING STARTED">
                <option value="#overview">Overview</option>
                <option value="#using-each-mode">Using each mode</option>
              </optgroup>
              <optgroup label="ARCHITECTURE">
                <option value="#how-it-works">How it works</option>
                <option value="#render-pipelines">Render pipelines</option>
                <option value="#privacy-security">Privacy & security</option>
              </optgroup>
              <optgroup label="ABOUT">
                <option value="#credits-stack">Credits & stack</option>
              </optgroup>
            </select>
          </div>

          {/* ── CONTENT COLUMN ───────────────────────── */}
          <article className={styles.content}>
            {/* Page Header */}
            <header className={styles.header}>
              <div className={styles.kicker}>DOCUMENTATION</div>
              <h1 className={styles.title}>Render Flow Docs</h1>
              <p className={styles.subhead}>
                How the tool works, how each mode behaves, and what happens to your code once you hit convert.
              </p>
            </header>

            {/* Overview Section */}
            <section id="overview" className={styles.section}>
              <h2 className={styles.sectionTitle}>Overview</h2>
              <p className={styles.paragraph}>
                Render Flow turns HTML, Mermaid diagrams, and LaTeX into clean PNG images. There's no server behind it — every conversion happens inside your browser tab, using your device's own rendering engine.
              </p>
              <p className={styles.smallNote}>
                Four modes are available: HTML, Mermaid, LaTeX, and Notes <span className={styles.badge}>IN DEVELOPMENT</span>.
              </p>
              <FlowDiagram
                steps={[
                  "Paste code",
                  "Render Flow processes it in your browser",
                  "PNG delivered",
                ]}
                caption="Every mode follows this same shape — only step 2 differs."
              />
            </section>

            {/* Using each mode Section */}
            <section id="using-each-mode" className={styles.section}>
              <h2 className={styles.sectionTitle}>Using each mode</h2>

              <h3 className={styles.subSectionTitle}>HTML Mode</h3>
              <p className={styles.paragraph}>
                Paste any HTML, or drop a <code className={styles.inlineCode}>.html</code> file. Include explicit <code className={styles.inlineCode}>width</code> and <code className={styles.inlineCode}>height</code> on the <code className={styles.inlineCode}>body</code> — without it, Render Flow has to guess the canvas size.
              </p>
              <FlowDiagram
                steps={[
                  "Paste HTML",
                  (
                    <>
                      Extract width/height
                      <br />
                      from body
                    </>
                  ),
                  (
                    <>
                      Write into
                      <br />
                      hidden iframe
                    </>
                  ),
                  "Wait for fonts and images to load",
                  "html-to-image captures the iframe",
                  "PNG delivered",
                ]}
              />

              <h3 className={styles.subSectionTitle}>Mermaid Mode</h3>
              <p className={styles.paragraph}>
                Paste standard Mermaid syntax. Diagrams render with embedded fonts, so text stays sharp in the exported PNG.
              </p>
              <FlowDiagram
                steps={[
                  "Paste Mermaid syntax",
                  "mermaid.js builds an SVG",
                  "Fonts embedded inline in the SVG",
                  "SVG rasterized to canvas",
                  "PNG delivered",
                ]}
              />

              <h3 className={styles.subSectionTitle}>LaTeX Mode</h3>
              <p className={styles.paragraph}>
                Paste LaTeX math. It's rendered with KaTeX, so most common packages and symbols are supported.
              </p>
              <FlowDiagram
                steps={[
                  "Paste LaTeX",
                  "KaTeX typesets the math",
                  "Isolated from page stylesheets",
                  "Rendered to canvas",
                  "PNG delivered",
                ]}
              />

              <h3 className={styles.subSectionTitle}>
                Notes Mode <span className={styles.badge}>IN DEVELOPMENT</span>
              </h3>
              <p className={styles.paragraph}>
                Converts structured JSON — questions, solutions, diagrams — into paginated, print-ready study notes. Still being built; expect rough edges.
              </p>
            </section>

            {/* How it works Section */}
            <section id="how-it-works" className={styles.section}>
              <h2 className={styles.sectionTitle}>How it works</h2>
              <p className={styles.paragraph}>
                When you hit Convert to PNG, your code never leaves your device. Render Flow builds the output entirely in memory, using a hidden, isolated iframe as a sandbox — the same technique browsers use to keep ads or embeds from interfering with the rest of a page.
              </p>
              <p className={styles.paragraph}>
                An iframe provides structural isolation without needing a server-side sandbox: any malicious or broken code executed during rendering can only affect your own browser tab, never a remote server, because no server exists. Every conversion is completely stateless, with no background caching layer or persistent storage between runs.
              </p>
              <aside className={styles.callout}>
                Nothing is uploaded, cached, or stored. Refresh the tab and it's gone — every conversion starts clean.
              </aside>
            </section>

            {/* Render pipelines Section */}
            <section id="render-pipelines" className={styles.section}>
              <h2 className={styles.sectionTitle}>Render pipelines</h2>
              <p className={styles.paragraph}>
                Each mode uses a purpose-built library rather than one generic renderer:
              </p>
              <ul className={styles.list}>
                <li>
                  <strong>HTML</strong> — <code className={styles.inlineCode}>html-to-image</code> renders the sandboxed iframe's contents directly to a PNG data URL. Target dimensions are read from explicit width and height properties on the body element before writing to the iframe, ensuring canvas sizing is known up front rather than inferred post-render.
                </li>
                <li>
                  <strong>Mermaid</strong> — <code className={styles.inlineCode}>mermaid.js</code> builds an SVG, which is then rasterized to canvas and exported as PNG. Custom fonts are base64-encoded and embedded inline directly inside the SVG's own <code className={styles.inlineCode}>&lt;style&gt;</code> block before rasterization so exported text does not rely on local system fonts.
                </li>
                <li>
                  <strong>LaTeX</strong> — KaTeX typesets the math, isolated from the page's own stylesheets to avoid font-loading conflicts. Rendering takes place in a container separated from global page styles, eliminating cross-origin font-loading errors that surfaced during development.
                </li>
              </ul>
              <p className={styles.paragraph}>
                A size guardrail caps any single conversion's canvas at 200 million pixels before creation, to prevent a runaway render from crashing the tab.
              </p>
            </section>

            {/* Privacy & security Section */}
            <section id="privacy-security" className={styles.section}>
              <h2 className={styles.sectionTitle}>Privacy & security</h2>
              <p className={styles.paragraph}>
                Isolation here is structural, not a backend policy: your HTML runs inside a hidden iframe on your own machine, so anything unusual in the code can only affect your own browser tab — never a server, and never anyone else's session.
              </p>
              <p className={styles.paragraph}>
                This isolation is designed to protect your browser tab from your own pasted code. It is not a claim about defending against network-level attacks or multi-user threats, since there is no network layer or multi-user interaction involved in the first place.
              </p>
            </section>

            {/* Credits & stack Section */}
            <section id="credits-stack" className={styles.section}>
              <h2 className={styles.sectionTitle}>Credits & stack</h2>
              <p className={styles.paragraph}>
                Built with Vite and React. Hosted on GitHub Pages.
              </p>
              <p className={styles.smallNote}>
                Made by <a href="https://x.com/unfollowaman" target="_blank" rel="noopener" className={styles.link}>@unfollowaman</a>. Source on <a href="https://github.com/unfollowaman/render-flow" target="_blank" rel="noopener" className={styles.link}>GitHub</a>.
              </p>
            </section>
          </article>
        </div>
      </main>

      {/* ── FOOTER ─────────────────────────────────── */}
      <Footer />
    </div>
  );
}
