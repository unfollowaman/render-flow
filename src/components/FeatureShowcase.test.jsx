import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { FeatureShowcase, SHOWCASE_FEATURES } from "./FeatureShowcase";

describe("FeatureShowcase", () => {
  beforeEach(() => {
    cleanup();
  });

  it("renders all four showcase features in the required order", () => {
    render(<FeatureShowcase />);

    const headings = screen.getAllByRole("heading", { level: 3 });
    expect(headings.map((h) => h.textContent)).toEqual([
      "HTML to Image",
      "Mermaid to Image",
      "LaTeX to Image",
      "JSON to Image",
    ]);
  });

  it("alternates desktop preview positions (right, left, right, left)", () => {
    const { container } = render(<FeatureShowcase />);
    const articles = container.querySelectorAll("article");

    expect(articles).toHaveLength(4);
    expect(Array.from(articles).map((el) => el.getAttribute("data-preview-position"))).toEqual([
      "right",
      "left",
      "right",
      "left",
    ]);
  });

  it("renders intro descriptions and bullet points for every feature", () => {
    render(<FeatureShowcase />);

    for (const feature of SHOWCASE_FEATURES) {
      expect(screen.getByText(feature.intro)).toBeTruthy();
      for (const bullet of feature.bullets) {
        expect(screen.getByText(bullet)).toBeTruthy();
      }
    }
  });

  it("embeds live isolated iframes for all four Highlight HTML files", () => {
    const { container } = render(<FeatureShowcase />);
    const iframes = container.querySelectorAll("iframe");

    expect(iframes).toHaveLength(4);

    const expectedFiles = [
      "highlights/html-to-image.html",
      "highlights/mermaid-to-image.html",
      "highlights/latex-to-image.html",
      "highlights/json-to-image.html",
    ];

    iframes.forEach((iframe, idx) => {
      expect(iframe.getAttribute("src")).toContain(expectedFiles[idx]);
      expect(iframe.getAttribute("loading")).toBe("lazy");
      expect(iframe.getAttribute("scrolling")).toBe("no");
      expect(iframe.getAttribute("sandbox")).toBe("allow-scripts");
      expect(iframe.getAttribute("tabindex")).toBe("-1");
      expect(iframe.getAttribute("title")).toBe(`${SHOWCASE_FEATURES[idx].title} animated preview`);
    });
  });
});
