// A very simplified representation of a text item from pdf.js
export interface TextItem {
    str: string;
    dir: 'ltr' | 'rtl';
    width: number;
    height: number;
    transform: number[]; // [scaleX, skewY, skewX, scaleY, x, y]
    fontName: string;
}

interface Line {
    text: string;
    y: number;
    x: number;
    height: number;
    fontName: string;
    words: TextItem[];
}

const Y_TOLERANCE = 5; // Tolerance for grouping text items into the same line

// A simple heuristic to check if a text is likely a heading.
function isHeading(line: Line, avgHeight: number): boolean {
    // Larger than average font size
    if (line.height > avgHeight * 1.3) {
        return true;
    }
    // All caps and short
    if (line.text === line.text.toUpperCase() && line.words.length < 7) {
        return true;
    }
    // Ends with no punctuation and is short
    if (!/[.!?:]$/.test(line.text.trim()) && line.words.length < 10) {
        return true;
    }

    return false;
}

export async function convertPdfToMarkdown(items: TextItem[]): Promise<string> {
    if (!items || items.length === 0) {
        return '';
    }

    // 1. Group text items into lines based on Y-coordinate
    const lines: Line[] = [];
    let currentLine: Line = { text: '', y: 0, x: 0, height: 0, fontName: 'g_d0_f1', words: [] };

    // Sort items by their vertical, then horizontal position
    const sortedItems = items.slice().sort((a, b) => {
        const y1 = a.transform[5];
        const y2 = b.transform[5];
        const x1 = a.transform[4];
        const x2 = b.transform[4];
        if (Math.abs(y1 - y2) > Y_TOLERANCE) {
            return y2 - y1;
        }
        return x1 - x2;
    });

    for (const item of sortedItems) {
        if (!item.str.trim()) continue;

        const y = item.transform[5];
        if (
            currentLine.words.length > 0 &&
            Math.abs(y - currentLine.y) > Y_TOLERANCE
        ) {
            lines.push(currentLine);
            currentLine = { text: '', y: 0, x: 0, height: 0, fontName: 'g_d0_f1', words: [] };
        }

        if (currentLine.words.length === 0) {
            currentLine.y = y;
            currentLine.x = item.transform[4];
            currentLine.height = item.height;
            currentLine.fontName = item.fontName;
        }

        currentLine.text += item.str;
        currentLine.words.push(item);
    }
    if (currentLine.words.length > 0) {
        lines.push(currentLine);
    }

    // 2. Process lines into Markdown
    let markdown = '';
    let currentParagraph = '';

    const avgHeight = lines.reduce((sum, l) => sum + l.height, 0) / lines.length;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];

        if (isHeading(line, avgHeight)) {
            if (currentParagraph) {
                markdown += currentParagraph + '\n\n';
                currentParagraph = '';
            }
            // Simple heading level detection
            if (line.height > avgHeight * 1.8) {
                markdown += `# ${line.text}\n\n`;
            } else {
                markdown += `## ${line.text}\n\n`;
            }
        } else {
            currentParagraph += line.text.trim().endsWith('-')
                ? line.text.trim().slice(0, -1)
                : line.text.trim() + ' ';
            
            // End of paragraph check (e.g., double newline heuristic)
            const nextLine = lines[i + 1];
            if (!nextLine || (nextLine.y - line.y) > line.height * 1.5) {
                markdown += currentParagraph.trim() + '\n\n';
                currentParagraph = '';
            }
        }
    }

    if (currentParagraph) {
        markdown += currentParagraph.trim() + '\n\n';
    }

    return markdown.trim();
}
