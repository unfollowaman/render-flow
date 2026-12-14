import { render, screen, fireEvent, waitFor, cleanup, act } from '@testing-library/react';
import { describe, test, expect, afterEach } from 'vitest';
import React from 'react';
import App from '../App';
import NotesConverter from './NotesConverter';

describe('NotesConverter & Notes Mode integration', () => {
  afterEach(() => {
    cleanup();
  });

  const sampleJsonOnePage = JSON.stringify({
    chapter: { title: "Chapter 1: Physics", subtitle: "Kinematics" },
    pages: [
      {
        items: [
          {
            type: "question",
            number: 1,
            question: [{ type: "text", content: "What is velocity?" }],
            solution: [{ type: "text", content: "Speed in a given direction." }]
          },
          {
            type: "question",
            number: 2,
            question: [{ type: "text", content: "What is acceleration?" }],
            solution: [{ type: "text", content: "Rate of change of velocity." }]
          }
        ]
      }
    ]
  });

  const multiItems = Array.from({ length: 10 }, (_, i) => ({
    type: "question",
    number: i + 1,
    question: [{ type: "text", content: `Question ${i + 1} text content` }],
    solution: [{ type: "text", content: `Solution ${i + 1} text content` }]
  }));

  const sampleJsonTwoPages = JSON.stringify({
    chapter: { title: "Chapter 2: Multi Page", subtitle: "Testing vertical stacking" },
    pages: [
      {
        items: multiItems
      }
    ]
  });

  test('Test Case 1: Paste valid JSON with 1 page containing 2 questions -> clicking Generate renders A4 page with 2 card pairs', async () => {
    render(<NotesConverter mode="notes" setMode={() => {}} />);

    const textarea = screen.getByLabelText('Input Notes JSON');
    fireEvent.change(textarea, { target: { value: sampleJsonOnePage } });

    const generateBtn = screen.getByRole('button', { name: /Generate/i });
    fireEvent.click(generateBtn);

    expect(await screen.findByText('Chapter 1: Physics')).toBeTruthy();
    expect(screen.getByText('Kinematics')).toBeTruthy();
    expect(screen.getByText('What is velocity?')).toBeTruthy();
    expect(screen.getByText('Speed in a given direction.')).toBeTruthy();
    expect(screen.getByText('What is acceleration?')).toBeTruthy();
    expect(screen.getByText('Rate of change of velocity.')).toBeTruthy();
  });

  test('Test Case 2: Flattening & Vertical Stacking - Paste JSON with items -> Generate renders pages vertically stacked inside scroll container', async () => {
    render(<NotesConverter mode="notes" setMode={() => {}} />);

    const textarea = screen.getByLabelText('Input Notes JSON');
    fireEvent.change(textarea, { target: { value: sampleJsonTwoPages } });

    const generateBtn = screen.getByRole('button', { name: /Generate/i });
    fireEvent.click(generateBtn);

    const chapterTitles = await screen.findAllByText('Chapter 2: Multi Page');
    expect(chapterTitles.length).toBeGreaterThanOrEqual(2);

    const scrollContainer = screen.getByLabelText('Generated Notes Pages Preview');
    expect(scrollContainer).toBeTruthy();
    expect(scrollContainer.style.overflowY).toBe('auto');

    const pageDivs = scrollContainer.querySelectorAll('[data-page-index]');
    expect(pageDivs.length).toBeGreaterThanOrEqual(2);
  });

  test('Test Case 4: Load JSON file from disk -> populates textarea', async () => {
    render(<NotesConverter mode="notes" setMode={() => {}} />);

    const file = new File(['{"chapter": {"title": "File Loaded"}}'], 'test.json', { type: 'application/json' });
    const fileInput = document.querySelector('input[type="file"][accept*=".json"]');

    fireEvent.change(fileInput, { target: { files: [file] } });

    const textarea = screen.getByLabelText('Input Notes JSON');
    await waitFor(() => {
      expect(textarea.value).toBe('{"chapter": {"title": "File Loaded"}}');
    });
  });

  test('Test Case 5: Click Clear after generating a page -> textarea empties and A4 preview clears', async () => {
    render(<NotesConverter mode="notes" setMode={() => {}} />);

    const textarea = screen.getByLabelText('Input Notes JSON');
    fireEvent.change(textarea, { target: { value: sampleJsonOnePage } });

    const generateBtn = screen.getByRole('button', { name: /Generate/i });
    fireEvent.click(generateBtn);

    expect(await screen.findByText('Chapter 1: Physics')).toBeTruthy();

    const clearBtn = screen.getByRole('button', { name: 'Clear notes input text' });
    fireEvent.click(clearBtn);

    expect(textarea.value).toBe('');
    expect(screen.queryByText('Chapter 1: Physics')).toBeNull();
  });

  test('Test Case 6: Switch between modes in App -> no crash or state leakage', async () => {
    render(<App />);

    expect(await screen.findByLabelText('Input HTML', {}, { timeout: 8000 })).toBeTruthy();

    const notesTab = screen.getByRole('tab', { name: 'Notes Mode' });
    fireEvent.click(notesTab);

    expect(await screen.findByLabelText('Input Notes JSON', {}, { timeout: 8000 })).toBeTruthy();

    const htmlTab = screen.getByRole('tab', { name: 'HTML Mode' });
    fireEvent.click(htmlTab);

    expect(await screen.findByLabelText('Input HTML', {}, { timeout: 8000 })).toBeTruthy();
  });

  test('Specific Requirement Test 1: Question item with equation element renders KaTeX math HTML', async () => {
    const equationJson = JSON.stringify({
      chapter: { title: "Math Chapter", subtitle: "Equations" },
      pages: [
        {
          items: [
            {
              type: "question",
              number: 1,
              question: [{ type: "equation", latex: "E = mc^2" }],
              solution: [{ type: "text", content: "Energy mass equivalence." }]
            }
          ]
        }
      ]
    });

    render(<NotesConverter mode="notes" setMode={() => {}} />);

    const textarea = screen.getByLabelText('Input Notes JSON');
    fireEvent.change(textarea, { target: { value: equationJson } });

    const generateBtn = screen.getByRole('button', { name: /Generate/i });
    fireEvent.click(generateBtn);

    expect(await screen.findByText('Math Chapter')).toBeTruthy();
    const katexEl = document.querySelector('.katex');
    expect(katexEl).toBeTruthy();
  });

  test('Specific Requirement Test 2: Question item with coordinate_graph renders SVG', async () => {
    const graphJson = JSON.stringify({
      chapter: { title: "Geometry", subtitle: "Graphs" },
      pages: [
        {
          items: [
            {
              type: "question",
              number: 1,
              question: [{ type: "text", content: "Graph below:" }],
              solution: [
                {
                  type: "coordinate_graph",
                  points: [
                    { x: 0, y: 0, label: "A" },
                    { x: 3, y: 4, label: "B" }
                  ],
                  segments: [
                    { from: { x: 0, y: 0 }, to: { x: 3, y: 4 } }
                  ]
                }
              ]
            }
          ]
        }
      ]
    });

    render(<NotesConverter mode="notes" setMode={() => {}} />);

    const textarea = screen.getByLabelText('Input Notes JSON');
    fireEvent.change(textarea, { target: { value: graphJson } });

    const generateBtn = screen.getByRole('button', { name: /Generate/i });
    fireEvent.click(generateBtn);

    expect(await screen.findByText('Geometry')).toBeTruthy();
    const svgEl = document.querySelector('svg.coordinate-plane');
    expect(svgEl).toBeTruthy();
    expect(screen.getByText('A')).toBeTruthy();
    expect(screen.getByText('B')).toBeTruthy();
  });

  test('Specific Requirement Test 4: Malformed equation data fails validateNotesJson before rendering', async () => {
    const badEquationJson = JSON.stringify({
      chapter: { title: "Bad Math", subtitle: "Test" },
      pages: [
        {
          items: [
            {
              type: "question",
              number: 1,
              question: [{ type: "equation" }],
              solution: []
            }
          ]
        }
      ]
    });

    render(<NotesConverter mode="notes" setMode={() => {}} />);

    const textarea = screen.getByLabelText('Input Notes JSON');
    fireEvent.change(textarea, { target: { value: badEquationJson } });

    const generateBtn = screen.getByRole('button', { name: /Generate/i });
    fireEvent.click(generateBtn);

    expect(await screen.findByText(/Field "latex" is required/i)).toBeTruthy();
    expect(screen.queryByText('Bad Math')).toBeNull();
  });

  test('Specific Requirement Test 5 & 7: Multi-page document renders all pages vertically inside scroll container', async () => {
    const multiPageItems = Array.from({ length: 15 }, (_, i) => ({
      type: "question",
      number: i + 1,
      question: [{ type: "text", content: `Question ${i + 1} content block with detailed text.` }],
      solution: [{ type: "text", content: `Solution ${i + 1} content block.` }]
    }));

    const doc3Pages = JSON.stringify({
      chapter: { title: "Large Doc", subtitle: "15 Items" },
      pages: [{ items: multiPageItems }]
    });

    render(<NotesConverter mode="notes" setMode={() => {}} />);

    const textarea = screen.getByLabelText('Input Notes JSON');
    fireEvent.change(textarea, { target: { value: doc3Pages } });

    const generateBtn = screen.getByRole('button', { name: /Generate/i });
    fireEvent.click(generateBtn);

    const chapterTitles = await screen.findAllByText('Large Doc');
    expect(chapterTitles.length).toBeGreaterThanOrEqual(3);

    const scrollContainer = screen.getByLabelText('Generated Notes Pages Preview');
    expect(scrollContainer).toBeTruthy();

    const pageDivs = scrollContainer.querySelectorAll('[data-page-index]');
    expect(pageDivs.length).toBeGreaterThanOrEqual(3);
  });

  test('Specific Requirement Test 6: Oversized item rendered with overflow warning banner', async () => {
    const hugeText = "Lorem ipsum dolor sit amet ".repeat(500);
    const overflowDoc = JSON.stringify({
      chapter: { title: "Overflow Doc", subtitle: "Giant Item" },
      pages: [
        {
          items: [
            {
              type: "question",
              number: 1,
              question: [{ type: "text", content: hugeText }],
              solution: [{ type: "text", content: "Huge solution" }]
            }
          ]
        }
      ]
    });

    render(<NotesConverter mode="notes" setMode={() => {}} />);

    const textarea = screen.getByLabelText('Input Notes JSON');
    fireEvent.change(textarea, { target: { value: overflowDoc } });

    const generateBtn = screen.getByRole('button', { name: /Generate/i });
    fireEvent.click(generateBtn);

    expect(await screen.findByText('Content too large to fit within a single page in this phase')).toBeTruthy();
  });

  test('Multi-page document with omitted question numbers renders sequential question numbers across pages without resetting', async () => {
    const multiItemsNoNumbers = Array.from({ length: 12 }, (_, i) => ({
      type: "question",
      question: [{ type: "text", content: `Question ${i + 1} content text` }],
      solution: [{ type: "text", content: `Solution ${i + 1} content text` }]
    }));

    const sampleDocNoNumbers = JSON.stringify({
      chapter: { title: "Chapter Auto Number", subtitle: "Testing auto numbering" },
      pages: [
        { items: multiItemsNoNumbers.slice(0, 6) },
        { items: multiItemsNoNumbers.slice(6) }
      ]
    });

    render(<NotesConverter mode="notes" setMode={() => {}} />);

    const textarea = screen.getByLabelText('Input Notes JSON');
    fireEvent.change(textarea, { target: { value: sampleDocNoNumbers } });

    const generateBtn = screen.getByRole('button', { name: /Generate/i });
    fireEvent.click(generateBtn);

    expect(await screen.findByText('Question 1 content text')).toBeTruthy();
    expect(screen.getByText('Question 11 content text')).toBeTruthy();
    expect(screen.getByText('Question 12 content text')).toBeTruthy();

    const scrollContainer = screen.getByLabelText('Generated Notes Pages Preview');
    const pageDivs = scrollContainer.querySelectorAll('[data-page-index]');
    expect(pageDivs.length).toBeGreaterThanOrEqual(2);

    // Page 2 should have sequential badges (e.g. 11, 12), NOT reset to 1, 2
    const page2 = pageDivs[1];
    expect(page2.textContent).toContain('11');
    expect(page2.textContent).toContain('12');
  });
});
