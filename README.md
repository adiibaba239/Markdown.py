# MarkMyPDF

> Convert any PDF into clean, editable Markdown — powered by heuristic parsing and Google Gemini AI.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3-38bdf8?logo=tailwindcss)
![Genkit](https://img.shields.io/badge/Genkit-1.14-orange)
![Gemini](https://img.shields.io/badge/Gemini-2.5%20Flash-purple?logo=google)

---

## Overview

**MarkMyPDF** is a full-stack Next.js web application that lets you:

1. Upload a PDF file directly in the browser
2. Automatically convert it to structured Markdown using font-size and layout heuristics
3. Optionally enhance the output with Google Gemini 2.5 Flash AI
4. Edit the Markdown live with a real-time rendered preview
5. Export the final `.md` file with one click

The app ships with a **3D animated landing page** (pure CSS — no extra libraries) and transitions seamlessly into the editor workspace.

---

## Live Features

| Feature | Description |
|---|---|
| 🏠 3D Landing Page | Animated hero with floating document cards, gradient text, and feature grid |
| 📄 PDF Viewer | Renders PDF pages in-browser via `pdfjs-dist` with zoom and pagination |
| ⚙️ Heuristic Conversion | Font-size, capitalization, and punctuation rules detect headings and paragraphs |
| ✨ AI Enhancement | Gemini 2.5 Flash cleans up structure, fixes formatting, and improves readability |
| ✏️ Live Editor | Split Editor / Preview tabs with syntax-highlighted Markdown editing |
| 💾 Export | Download the final Markdown as a `.md` file |

---

## Project Structure

```
markdow-main/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Root page — landing gate + app shell
│   │   ├── actions.ts            # Next.js Server Actions (AI calls)
│   │   ├── layout.tsx            # HTML shell, fonts, Toaster
│   │   └── globals.css           # Tailwind base + markdown-preview styles
│   │
│   ├── components/
│   │   ├── landing-page.tsx      # 3D animated landing page (NEW)
│   │   ├── app-header.tsx        # Top nav — upload + export buttons
│   │   ├── markdown-editor.tsx   # Editor/Preview tab component
│   │   ├── pdf-viewer.tsx        # PDF canvas renderer with controls
│   │   ├── icons.tsx             # App logo SVG
│   │   └── ui/                   # shadcn/ui primitives (Button, Card, Tabs…)
│   │
│   ├── ai/
│   │   ├── genkit.ts             # Genkit + Google AI plugin initialisation
│   │   ├── dev.ts                # Genkit dev server entry point
│   │   └── flows/
│   │       ├── enhance-markdown-conversion.ts    # AI flow: full-doc enhancement
│   │       └── handle-unrecognized-elements.ts   # AI flow: per-element fallback
│   │
│   ├── hooks/
│   │   ├── use-toast.ts          # Toast notification hook
│   │   └── use-mobile.tsx        # Responsive breakpoint hook
│   │
│   └── lib/
│       ├── pdf-to-markdown.ts    # Core heuristic PDF → Markdown converter
│       └── utils.ts              # Tailwind class merge utility
│
├── docs/
│   └── blueprint.md              # Original feature & style specification
│
├── public/                       # Static assets
├── .env.local                    # Environment variables (not committed)
├── next.config.ts                # Next.js configuration
├── tailwind.config.ts            # Tailwind theme (indigo/lavender/plum palette)
├── tsconfig.json                 # TypeScript configuration
├── components.json               # shadcn/ui configuration
└── apphosting.yaml               # Firebase App Hosting configuration
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router, Turbopack) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 3 + shadcn/ui (Radix UI) |
| AI Runtime | Google Genkit 1.14 |
| AI Model | Gemini 2.5 Flash (`googleai/gemini-2.5-flash`) |
| PDF Parsing | pdfjs-dist 4 |
| Markdown Render | react-markdown 9 |
| Icons | Lucide React |
| Fonts | Inter (body) · Source Code Pro (code) |
| Hosting | Firebase App Hosting |

---

## Getting Started

### Prerequisites

- Node.js 18+
- A [Google AI Studio](https://aistudio.google.com/) API key

### Installation

```bash
git clone https://github.com/adiibaba239/Markdown.py.git
cd Markdown.py
npm install
```

### Environment Setup

Create a `.env.local` file in the project root:

```env
GOOGLE_GENAI_API_KEY=your_api_key_here
```

### Running Locally

```bash
# Start the Next.js dev server (port 9002)
npm run dev

# In a separate terminal — start the Genkit AI dev server (optional, for flow inspection)
npm run genkit:dev
```

Open [http://localhost:9002](http://localhost:9002) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

---

## Component Details

### `LandingPage` (`src/components/landing-page.tsx`)

The entry screen shown before any file is uploaded.

| Prop | Type | Description |
|---|---|---|
| `onFileChange` | `(file: File \| null) => void` | Called when user selects a PDF from the landing upload button |
| `onGetStarted` | `() => void` | Called when user clicks "Open App" to skip to the editor |

**Visual elements:**
- Three animated radial-gradient blobs (CSS `@keyframes drift`)
- Three stacked 3D document cards with floating animation (`rotateY` + `rotateX` + `translateY`)
- Shimmer gradient headline text
- Feature grid with hover tilt effect (CSS `perspective` + `translateY`)

No external 3D libraries — all effects use CSS transforms and keyframe animations.

---

### `AppHeader` (`src/components/app-header.tsx`)

Top navigation bar shown inside the editor workspace.

| Prop | Type | Description |
|---|---|---|
| `onFileChange` | `(file: File \| null) => void` | Triggered when a new PDF is selected |
| `onDownload` | `() => void` | Triggers Markdown file download |
| `fileName` | `string \| undefined` | Current file name; disables Export button when undefined |

---

### `PdfViewer` (`src/components/pdf-viewer.tsx`)

Renders PDF pages on an HTML `<canvas>` using `pdfjs-dist`. Also extracts all text items from every page and passes them upstream for conversion.

| Prop | Type | Description |
|---|---|---|
| `fileUrl` | `string` | Object URL of the uploaded PDF |
| `onTextExtracted` | `(items: TextItem[]) => void` | Called once with all text items from all pages |
| `onExtractionError` | `() => void` | Called if PDF loading or parsing fails |

Controls: previous/next page, zoom in/out (0.5× – 3×).

---

### `MarkdownEditor` (`src/components/markdown-editor.tsx`)

Two-tab component: raw Markdown textarea and rendered preview.

| Prop | Type | Description |
|---|---|---|
| `value` | `string` | Current Markdown content |
| `onChange` | `(value: string) => void` | Called on every keystroke in the editor tab |

Preview is rendered by `react-markdown` inside a `ScrollArea` with the `.markdown-preview` CSS class applied for styled headings, code blocks, tables, and blockquotes.

---

### `pdf-to-markdown.ts` (`src/lib/pdf-to-markdown.ts`)

Pure TypeScript heuristic converter. Takes an array of `TextItem` objects from pdf.js and returns a Markdown string.

**Algorithm:**
1. Sort text items by Y-coordinate (top → bottom), then X (left → right)
2. Group items into lines using a Y-tolerance of 5px
3. Compute average line height across the document
4. Classify each line:
   - Height > 1.8× average → `# Heading`
   - Height > 1.3× average, or ALL CAPS short line, or no trailing punctuation → `## Heading`
   - Otherwise → paragraph text
5. Detect paragraph breaks by gap between consecutive line Y-positions

---

### AI Flows (`src/ai/flows/`)

#### `enhanceMarkdownConversion`
Takes the full converted Markdown string and asks Gemini to fix formatting, improve structure, and ensure logical organisation — without adding or removing content.

**Input:** `{ markdown: string }`  
**Output:** `{ enhancedMarkdown: string }`

#### `handleUnrecognizedElements`
Fallback for individual PDF text elements that the heuristic converter cannot classify. Passes the raw text (plus optional document context) to Gemini for intelligent Markdown conversion.

**Input:** `{ pdfElementText: string, context?: string }`  
**Output:** `{ markdownOutput: string }`

---

### Server Actions (`src/app/actions.ts`)

| Export | Description |
|---|---|
| `enhanceMarkdown(markdown)` | Calls `enhanceMarkdownConversion` flow; returns enhanced string |
| `processUnrecognizedElement(text, context?)` | Calls `handleUnrecognizedElements` flow; falls back to original text on error |

---

## Application Flow

```
User uploads PDF
      │
      ▼
PdfViewer renders PDF on canvas
      │
      ▼
pdfjs-dist extracts TextItem[]
      │
      ▼
pdf-to-markdown.ts converts to Markdown (heuristic)
      │
      ▼
MarkdownEditor shows editable result + live preview
      │
      ├── User edits manually
      │
      └── User clicks "Enhance with AI"
                │
                ▼
          Server Action → Genkit → Gemini 2.5 Flash
                │
                ▼
          Enhanced Markdown replaces editor content
                │
                ▼
          User clicks "Export Markdown" → downloads .md file
```

---

## Reverting the Landing Page

The landing page was added non-destructively. To revert to the original app (no landing screen):

1. In `src/app/page.tsx`, remove:
   - The `import { LandingPage }` line (marked `// ── LANDING PAGE IMPORT (new) ──`)
   - The `const [showLanding, setShowLanding] = useState(true);` line
   - The `setShowLanding(false);` call inside `handleFileChange`
   - The `{showLanding ? <LandingPage ... /> : <> ... </>}` wrapper — keep only the inner `<>` contents

2. Optionally delete `src/components/landing-page.tsx`

All original code is preserved and commented with `// ── ... (new) ──` markers.

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server on port 9002 with Turbopack |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint check |
| `npm run typecheck` | TypeScript type check (no emit) |
| `npm run genkit:dev` | Start Genkit AI dev UI |
| `npm run genkit:watch` | Start Genkit with file watching |

---

## Colour Palette

| Token | Value | Usage |
|---|---|---|
| Primary | `#4B0082` (deep indigo) | Headings, buttons, focus rings |
| Background | `#E6E6FA` (light lavender) | App background |
| Accent | `#8E44AD` (muted plum) | Links, highlights, AI badge |
| Card | `#F5F5FF` | Panel backgrounds |

---

## License

MIT
