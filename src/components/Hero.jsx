import { useEffect, useRef, useState } from "react";
import styles from "../styles/Home.module.css";

export function Hero() {
  const sectionRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    let inView = true;

    const syncPaused = () => {
      setIsPaused(!inView || document.hidden);
    };

    let io = null;
    if (el && typeof window.IntersectionObserver === "function") {
      io = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
          syncPaused();
        },
        { threshold: 0 }
      );
      io.observe(el);
    }

    document.addEventListener("visibilitychange", syncPaused);
    return () => {
      io?.disconnect();
      document.removeEventListener("visibilitychange", syncPaused);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${styles.hero}${isPaused ? ` ${styles.animationsPaused}` : ""}`}
    >
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>
          Render Flow
          <br />
          <span className={styles.heroConverterLine}>
            <span className={styles.heroWordRoller} role="img" aria-label="HTML Mermaid LaTeX JSON">
              <span aria-hidden="true">HTML</span>
              <span aria-hidden="true">Mermaid</span>
              <span aria-hidden="true">LaTeX</span>
              <span aria-hidden="true">JSON</span>
            </span>
            <span className={styles.heroStaticText}>
              <span>Code to Image</span>
              <span className={styles.heroStaticUnderline} aria-hidden="true" />
            </span>
          </span>
        </h1>
        <p className={styles.heroDesc}>
          Paste your HTML, Mermaid diagram, or LaTeX. Get back a clean PNG in seconds — rendered right there in your browser tab. That's the whole process.
        </p>
        <div className={styles.heroMeta}>
          <span className="neu-raised">⚡ Instant results</span>
          <span className="neu-raised">🎨 HTML, Mermaid & LaTeX</span>
          <span className="neu-raised">🔒 Stays on your device</span>
          <span className="neu-raised">🌐 Just open and use</span>
        </div>
      </div>

      {/* Decorative CSS pixel grid (replaces 512 DOM nodes with CSS gradient pattern) */}
      <div className={styles.pixelGridWrapper} aria-hidden="true">
        <div className={styles.pixelGrid} />
      </div>
    </section>
  );
}
