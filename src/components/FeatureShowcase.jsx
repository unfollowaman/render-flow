import { memo, useEffect, useRef, useState, useCallback } from "react";
import styles from "../styles/FeatureShowcase.module.css";
import useReveal from "../hooks/useReveal";

export const SHOWCASE_FEATURES = [
  {
    id: "html",
    kicker: "01 · HTML",
    title: "HTML to Image",
    intro:
      "Turn custom HTML and CSS layouts into crisp PNG images directly in your browser tab.",
    bullets: [
      "Renders inside an isolated iframe with DOMPurify sanitization so styles stay contained",
      "Automatically inlines external stylesheets and images into self-contained data URIs",
      "Detects explicit body dimensions or defaults to a 1200px viewport after webfonts settle",
      "Accepts pasted markup or dragged .html files with pixel-area guardrails",
    ],
    file: "html-to-image.html",
    previewPosition: "right",
  },
  {
    id: "mermaid",
    kicker: "02 · Mermaid",
    title: "Mermaid to Image",
    intro:
      "Compile Mermaid diagram definitions into sharp flowcharts and structural maps.",
    bullets: [
      "Parses Mermaid syntax on demand with strict client-side SVG rendering",
      "Embeds base64 webfonts directly into the SVG so custom typography exports cleanly",
      "Converts vector output to high-DPI PNG via canvas without Chromium taint errors",
      "Validates diagram syntax before export and guards against oversized canvas dimensions",
    ],
    file: "mermaid-to-image.html",
    previewPosition: "left",
  },
  {
    id: "latex",
    kicker: "03 · LaTeX",
    title: "LaTeX to Image",
    intro:
      "Typeset mathematical formulas, integrals, and notation into clean PNG graphics with KaTeX.",
    bullets: [
      "Compiles display-mode LaTeX expressions on the client with instant syntax error feedback",
      "Isolates KaTeX rendering in a dedicated iframe to avoid cross-origin stylesheet issues",
      "Waits for math glyph webfonts to load before measuring exact formula bounds",
      "Exports crisp 2× pixel-ratio PNGs ready for slides, notes, and documentation",
    ],
    file: "latex-to-image.html",
    previewPosition: "right",
  },
  {
    id: "json",
    kicker: "04 · JSON (Notes Mode)",
    title: "JSON to Image",
    intro:
      "Transform structured chapter JSON into balanced, two-column A4 study sheets and PNG sets.",
    bullets: [
      "Validates uploaded or pasted .json schemas before building document blocks",
      "Measures live DOM heights to paginate content cleanly across 210mm × 297mm A4 pages",
      "Renders inline KaTeX equations alongside SVG coordinate plane diagrams",
      "Exports every paginated sheet sequentially as print-ready 300 DPI PNG images",
    ],
    file: "json-to-image.html",
    previewPosition: "left",
  },
];

const basePath = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");

function ShowcaseRow({ feature }) {
  const [rowRef, isVisible] = useReveal({ threshold: 0.12 });
  const previewRef = useRef(null);
  const iframeRef = useRef(null);
  const inViewportRef = useRef(typeof window.IntersectionObserver !== "function");
  const [shouldLoad, setShouldLoad] = useState(
    () => typeof window.IntersectionObserver !== "function"
  );
  const isPreviewLeft = feature.previewPosition === "left";

  const postVisibility = useCallback((visible) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    const active = Boolean(visible) && !document.hidden;
    win.postMessage({ type: "render-flow:visibility", visible: active }, "*");
  }, []);

  useEffect(() => {
    const target = previewRef.current;
    if (!target || typeof window.IntersectionObserver !== "function") return;

    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: "250px 0px", threshold: 0 }
    );
    loadObserver.observe(target);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        inViewportRef.current = entry.isIntersecting;
        postVisibility(entry.isIntersecting);
      },
      { rootMargin: "50px 0px", threshold: 0.01 }
    );
    visibilityObserver.observe(target);

    const handleVisibilityChange = () => {
      postVisibility(inViewportRef.current);
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      loadObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [postVisibility]);

  return (
    <article
      ref={rowRef}
      className={`${styles.row} ${isPreviewLeft ? styles.rowReversed : ""} reveal${isVisible ? " is-visible" : ""}`}
      data-preview-position={feature.previewPosition}
    >
      <div className={`${styles.textCol} reveal-item`} style={{ "--reveal-i": 0 }}>
        <div className={styles.kicker}>
          <span className={styles.kickerDot} aria-hidden="true" />
          <span>{feature.kicker}</span>
        </div>
        <h3 className={styles.title}>{feature.title}</h3>
        <p className={styles.intro}>{feature.intro}</p>
        <ul className={styles.bullets}>
          {feature.bullets.map((bullet, idx) => (
            <li key={idx} className={styles.bulletItem}>
              {bullet}
            </li>
          ))}
        </ul>
      </div>

      <div ref={previewRef} className={`${styles.previewCol} reveal-item`} style={{ "--reveal-i": 1 }}>
        <div className={styles.previewSurface}>
          <iframe
            ref={iframeRef}
            src={shouldLoad ? `${basePath}/highlights/${feature.file}` : undefined}
            title={`${feature.title} animated preview`}
            className={styles.previewIframe}
            loading="lazy"
            scrolling="no"
            sandbox="allow-scripts"
            tabIndex={-1}
            onLoad={() => postVisibility(inViewportRef.current)}
          />
        </div>
      </div>
    </article>
  );
}

export const FeatureShowcase = memo(function FeatureShowcase() {
  return (
    <section
      className={styles.section}
      aria-label="Feature Showcase"
    >
      <div className={styles.rows}>
        {SHOWCASE_FEATURES.map((feature) => (
          <ShowcaseRow key={feature.id} feature={feature} />
        ))}
      </div>
    </section>
  );
});

export default FeatureShowcase;
