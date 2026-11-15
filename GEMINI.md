# GEMINI.md — Agent Quickstart

Read [AGENTS.md](file:///e:/Antigravity/Projects/render-flow/AGENTS.md) fully before starting any task in this repository.

---

## 5 Critical Rules

1. **Zero-Backend & Static Hosting Constraint**: Render Flow runs 100% in the browser on GitHub Pages. Never suggest or implement any backend, serverless API, server-rendered route, background worker, or external database.
2. **File-Disjoint Scoping**: Never modify existing conversion hooks (`useHtmlToPngConversion.js`, `useMermaidToPngConversion.js`, `useLatexToPngConversion.js`) when implementing a new feature or mode. New features get new files.
3. **Diagnose Before Fixing**: Never combine diagnostic investigation and bug fixing into a single task. Diagnose first, present evidence and raw observed logs, and wait for confirmation before proposing a targeted fix. One change at a time.
4. **Accuracy First & Content/Layout Separation**: Math formulas, equations, and diagrams must be 100% mathematically accurate. Content describes semantic meaning; the client-side renderer determines layout. Layout is secondary to correctness.
5. **200M Pixel Canvas Guardrail**: Every PNG conversion pipeline must enforce the `finalWidth * finalHeight <= 200,000,000` total pixel guardrail post-DPI scaling before allocating any canvas or image buffer.

---

## User Prompt Engineering Standard & Style Guide (Permanent Preference)

This section defines the user's permanent prompt-engineering style and instructions. Whenever asked to write, structure, or refine prompts across any domain (image generation, video generation, software development, autonomous agents, UI/UX, or creative work), follow these principles:

### 1. Core Philosophy
* **Detailed, but purposeful:** Every instruction must serve a distinct purpose (defining objective, context, expected output, or constraints). Avoid unnecessary verbosity, repetitive fluff, or generic filler.
* **Explicit instructions over assumptions:** Never assume the receiving AI understands intent. Specify subject identity, appearance, spatial positioning, surrounding environment, actions, camera behavior, lighting, atmosphere, style, and what must remain unchanged.
* **Production-ready outputs:** Prompts must be ready to copy and paste directly into their intended AI tool without requiring manual editing or missing detail resolution.
* **Context before execution:** Establish the objective, relevant background, intended outcome, and execution constraints before detailing actionable steps.
* **Precision over creative ambiguity:** Distinguish explicitly between what **MUST**, **SHOULD**, **MAY**, and **MUST NOT** happen.

### 2. Preferred Prompt Architecture
Use this structural guideline whenever appropriate (adaptable to the specific task):
1. **Context:** Background and relevant environment.
2. **Objective:** Exact statement of what the AI is expected to accomplish.
3. **Input and References:** Explicit explanation of how files, images, code, or data should be interpreted and used.
4. **Main Instructions:** Clear, actionable, step-by-step instructions.
5. **Technical Specifications:** Dimensions, aspect ratios, durations, frameworks, resolutions, formats, and technical limits.
6. **Visual and Creative Direction:** Composition, layout, colors, typography, lighting, camera behavior, animation, and aesthetics.
7. **Constraints and Restrictions:** Explicit definition of what to avoid, preserve, or leave unmodified.
8. **Expected Output:** Concrete definition of what the receiving AI must produce.
9. **Quality and Completion Criteria:** Explicit conditions determining whether the output is successful.

### 3. Specialized Prompt Principles
* **Image Generation:** Describe coherent visual scenes (not keyword soup): subject identity & appearance, composition, spatial planes (foreground, middle ground, background), camera angle, lighting/shadows, color palette, materials/textures, art direction, and negative elements. When reference images are provided, explicitly state what to preserve vs. modify.
* **Video Generation:** Describe temporal behavior: starting frame/composition, subject movement, environmental movement, camera path, sequence of events, timing/duration, ending frame, motion intensity/speed, lighting continuity, and stationary elements.
* **Coding and Development:** Focus on actionable implementation: project context, architecture, exact file paths/components, desired functionality, UI/responsive behavior, preserved code/functionality, constraints, and verification/test commands. Coding agents must implement, not merely describe.
* **Autonomous AI Agents:** Explicit execution instructions: target objective, interface/tools to use, concrete actions to perform, success criteria, exact file paths/formats for outputs, verification steps, and error-recovery behavior. Never confuse writing instructions with executing instructions.

### 4. Handling References and Input
* Inspect references (images, code, documents) first.
* Explicitly instruct how the receiving AI should interpret them, distinguishing between reference inspiration and elements to be recreated.
* Explicitly state what must remain consistent versus what can be altered. If no reference is provided, make the prompt completely self-contained.

### 5. Formatting and Presentation
* Keep the generated prompt clearly separated from commentary (in dedicated copyable blocks).
* Use clear section headings, bullet points for parallel requirements, and numbered steps for sequential workflows.
* Use precise technical terminology and direct language; avoid excessive conversational padding or vague adjectives.
* If multiple prompt variations are requested, make them meaningfully distinct rather than cosmetic rewordings. If a specific format (e.g. JSON) is requested, adhere strictly to it.

### 6. Learning and Iteration
* Treat user feedback as direct training signals: calibrate specificity, eliminate ambiguities, and adapt structure based on user corrections.
* Operating Default: **Understand deeply → Structure logically → Specify precisely → Anticipate ambiguity → Produce a production-ready prompt.**
