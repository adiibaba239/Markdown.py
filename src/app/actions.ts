'use server';

import { handleUnrecognizedElements } from '@/ai/flows/handle-unrecognized-elements';
import { enhanceMarkdownConversion } from '@/ai/flows/enhance-markdown-conversion';

export async function processUnrecognizedElement(
  pdfElementText: string,
  context?: string
) {
  try {
    const result = await handleUnrecognizedElements({ pdfElementText, context });
    return result.markdownOutput;
  } catch (error) {
    console.error('AI Error processing element:', error);
    // Fallback to returning the original text if AI fails
    return pdfElementText;
  }
}

export async function enhanceMarkdown(markdown: string) {
  if (!markdown.trim()) {
    return markdown;
  }
  
  const result = await enhanceMarkdownConversion({ markdown });
  return result.enhancedMarkdown;
}
