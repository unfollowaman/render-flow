import { useRef, useEffect, useState, Suspense, lazy } from "react";
import styles from "./styles/Home.module.css";

import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Footer } from "./components/Footer";
import { FeatureCards } from "./components/FeatureCards";
import { FeatureShowcase } from "./components/FeatureShowcase";
import { suppressInputCardReveal } from "./components/InputCard";
import HtmlConverter from "./components/HtmlConverter";

const MermaidConverter = lazy(() => import("./components/MermaidConverter"));
const LatexConverter = lazy(() => import("./components/LatexConverter"));
const NotesConverter = lazy(() => import("./components/NotesConverter"));

export default function App() {
  const outputRef = useRef(null);
  const inputRef = useRef(null);
  const htmlConverterRef = useRef(null);
  const mermaidConverterRef = useRef(null);
  const latexConverterRef = useRef(null);
  const notesConverterRef = useRef(null);
  const [mode, setMode] = useState("html");

  // Update document title based on mode
  useEffect(() => {
    const titles = {
      html: "HTML to PNG Converter",
      mermaid: "Mermaid to PNG Converter",
      latex: "LaTeX to PNG Converter",
      notes: "Notes to PNG Converter",
    };
    document.title = titles[mode] || "Render Flow";
  }, [mode]);

  const onReset = () => {
    inputRef.current?.resetHtml();
    inputRef.current?.resetMermaid();
    inputRef.current?.resetLatex();
    inputRef.current?.resetNotes();
    htmlConverterRef.current?.handleReset();
    mermaidConverterRef.current?.handleReset();
    latexConverterRef.current?.handleReset();
    notesConverterRef.current?.handleReset();
    inputRef.current?.scrollToInput();
  };

  return (
    <div className={styles.page}>
      {/* ── HEADER ─────────────────────────────────── */}
      <Header />

      {/* ── HERO ───────────────────────────────────── */}
      <Hero />

      {/* ── MAIN ───────────────────────────────────── */}
      <main id="main-content" tabIndex={-1} className={styles.main}>
        <section className={styles.container}>
          <Suspense fallback={<div>Loading...</div>}>
            {mode === "html" ? (
              <HtmlConverter
                ref={htmlConverterRef}
                inputRef={inputRef}
                outputRef={outputRef}
                mode={mode}
                setMode={setMode}
                onReset={onReset}
              />
            ) : mode === "mermaid" ? (
              <MermaidConverter
                ref={mermaidConverterRef}
                inputRef={inputRef}
                outputRef={outputRef}
                mode={mode}
                setMode={setMode}
                onReset={onReset}
              />
            ) : mode === "latex" ? (
              <LatexConverter
                ref={latexConverterRef}
                inputRef={inputRef}
                outputRef={outputRef}
                mode={mode}
                setMode={setMode}
                onReset={onReset}
              />
            ) : (
              <NotesConverter
                ref={notesConverterRef}
                inputRef={inputRef}
                outputRef={outputRef}
                mode={mode}
                setMode={setMode}
                onReset={onReset}
              />
            )}
          </Suspense>
        </section>

        {/* ── FEATURE SHOWCASE ───────────────────────── */}
        <FeatureShowcase />

        {/* ── FEATURE CARDS ──────────────────────────── */}
        <FeatureCards
          onSelectMode={(targetMode) => {
            suppressInputCardReveal();
            setMode(targetMode);
            inputRef.current?.scrollToInput();
          }}
        />
      </main>

      {/* ── FOOTER ─────────────────────────────────── */}
      <Footer />
    </div>
  );
}
