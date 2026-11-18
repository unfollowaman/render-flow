import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import { FeatureCards } from "./FeatureCards";

describe("FeatureCards", () => {
  beforeEach(() => {
    cleanup();
  });

  it("renders all four feature cards with titles and descriptions", () => {
    render(<FeatureCards onSelectMode={vi.fn()} />);

    expect(screen.getByRole("heading", { name: "HTML to Image", level: 3 })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "LaTeX to Image", level: 3 })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Mermaid to Image", level: 3 })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Notes Mode", level: 3 })).toBeTruthy();

    expect(screen.getByText("Export custom markup and stylesheets with isolated rendering and adjustable DPI.")).toBeTruthy();
    expect(screen.getByText("Typeset formulas, matrices, and notation with isolated KaTeX rendering.")).toBeTruthy();
    expect(screen.getByText("Generate flowcharts, sequence maps, and architecture diagrams with embedded typography.")).toBeTruthy();
    expect(screen.getByText("Format structured chapter JSON into paginated, two-column A4 study sheets with equations.")).toBeTruthy();
  });

  it("renders all four CTA buttons with correct text and accessible labels", () => {
    render(<FeatureCards onSelectMode={vi.fn()} />);

    expect(screen.getByRole("button", { name: "Render HTML for HTML to Image" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Typeset LaTeX for LaTeX to Image" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Draw Diagram for Mermaid to Image" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Compose Notes for Notes Mode" })).toBeTruthy();
  });

  it("renders SVG illustrations for each mode referencing card-svgs", () => {
    const { container } = render(<FeatureCards onSelectMode={vi.fn()} />);
    const images = container.querySelectorAll("img");

    expect(images).toHaveLength(4);
    expect(images[0].getAttribute("src")).toContain("card-svgs/htmltoimage-svg.svg");
    expect(images[1].getAttribute("src")).toContain("card-svgs/latextoimage-svg.svg");
    expect(images[2].getAttribute("src")).toContain("card-svgs/mermaidtoimage-svg.svg");
    expect(images[3].getAttribute("src")).toContain("card-svgs/jsontoimage-svg.svg");
  });

  it("triggers onSelectMode when clicking CTA buttons", () => {
    const onSelectMode = vi.fn();
    render(<FeatureCards onSelectMode={onSelectMode} />);

    fireEvent.click(screen.getByRole("button", { name: "Render HTML for HTML to Image" }));
    expect(onSelectMode).toHaveBeenCalledWith("html");

    fireEvent.click(screen.getByRole("button", { name: "Typeset LaTeX for LaTeX to Image" }));
    expect(onSelectMode).toHaveBeenCalledWith("latex");

    fireEvent.click(screen.getByRole("button", { name: "Draw Diagram for Mermaid to Image" }));
    expect(onSelectMode).toHaveBeenCalledWith("mermaid");

    fireEvent.click(screen.getByRole("button", { name: "Compose Notes for Notes Mode" }));
    expect(onSelectMode).toHaveBeenCalledWith("notes");
  });

  it("triggers onSelectMode when clicking anywhere on a card article", () => {
    const onSelectMode = vi.fn();
    const { container } = render(<FeatureCards onSelectMode={onSelectMode} />);
    const articles = container.querySelectorAll("article");

    expect(articles).toHaveLength(4);
    fireEvent.click(articles[0]);
    expect(onSelectMode).toHaveBeenCalledWith("html");

    fireEvent.click(articles[2]);
    expect(onSelectMode).toHaveBeenCalledWith("mermaid");
  });

  it("renders multi-layer arrow SVGs for directional fill animations", () => {
    const { container } = render(<FeatureCards onSelectMode={vi.fn()} />);
    const buttons = container.querySelectorAll("button");
    expect(buttons).toHaveLength(4);

    buttons.forEach((button) => {
      const svgs = button.querySelectorAll("svg");
      expect(svgs.length).toBeGreaterThanOrEqual(3);
      // Check stroke attributes: base dark (#012b1b) and active white (#ffffff)
      const strokes = Array.from(svgs).map((s) => s.getAttribute("stroke"));
      expect(strokes).toContain("#012b1b");
      expect(strokes).toContain("#ffffff");
    });
  });

  it("dynamically sets data-wipe direction based on pointer entry edge", () => {
    const { container } = render(<FeatureCards onSelectMode={vi.fn()} />);
    const articles = container.querySelectorAll("article");
    const firstCard = articles[0];

    // Mock getBoundingClientRect
    firstCard.getBoundingClientRect = () => ({
      left: 100,
      right: 300,
      top: 50,
      bottom: 400,
      width: 200,
      height: 350,
    });

    // 1. Enter from the right edge (clientX = 295, very close to right: 300)
    fireEvent.mouseEnter(firstCard, { clientX: 295, clientY: 200 });
    expect(firstCard.getAttribute("data-wipe")).toBe("right");

    // 2. Enter from the left edge (clientX = 105, very close to left: 100)
    fireEvent.mouseEnter(firstCard, { clientX: 105, clientY: 200 });
    expect(firstCard.getAttribute("data-wipe")).toBe("left");

    // 3. Enter from the top edge (clientY = 55, closest to top: 50 -> defaults to left)
    fireEvent.mouseEnter(firstCard, { clientX: 200, clientY: 55 });
    expect(firstCard.getAttribute("data-wipe")).toBe("left");

    // 4. Enter from the bottom edge (clientY = 395, closest to bottom: 400 -> defaults to left)
    fireEvent.mouseEnter(firstCard, { clientX: 200, clientY: 395 });
    expect(firstCard.getAttribute("data-wipe")).toBe("left");
  });
});
