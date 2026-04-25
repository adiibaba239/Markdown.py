'use server';

/**
 * @fileOverview A flow to enhance markdown conversion using AI.
 *
 * - enhanceMarkdownConversion - A function that enhances markdown conversion.
 * - EnhanceMarkdownConversionInput - The input type for the enhanceMarkdownConversion function.
 * - EnhanceMarkdownConversionOutput - The return type for the enhanceMarkdownConversion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceMarkdownConversionInputSchema = z.object({
  markdown: z.string().describe('The markdown content to be enhanced.'),
});

export type EnhanceMarkdownConversionInput = z.infer<
  typeof EnhanceMarkdownConversionInputSchema
>;

const EnhanceMarkdownConversionOutputSchema = z.object({
  enhancedMarkdown: z.string().describe('The enhanced markdown content.'),
});

export type EnhanceMarkdownConversionOutput = z.infer<
  typeof EnhanceMarkdownConversionOutputSchema
>;

export async function enhanceMarkdownConversion(
  input: EnhanceMarkdownConversionInput
): Promise<EnhanceMarkdownConversionOutput> {
  return enhanceMarkdownConversionFlow(input);
}

const enhanceMarkdownConversionPrompt = ai.definePrompt({
  name: 'enhanceMarkdownConversionPrompt',
  input: {schema: EnhanceMarkdownConversionInputSchema},
  output: {schema: EnhanceMarkdownConversionOutputSchema},
  prompt: `You are an AI expert in markdown formatting. Your task is to enhance the given markdown content to ensure it is well-structured, readable, and accurate.

  Original Markdown:
  {{markdown}}

  Instructions:
  - Correct any formatting errors.
  - Improve the structure of the document by adding or adjusting headings, lists, and paragraphs as needed.
  - Ensure the content is coherent and logically organized.
  - Do not add any new content that is not already present in the original markdown.
  - Do not remove any content from the original markdown.

  Enhanced Markdown:
  `,
});

const enhanceMarkdownConversionFlow = ai.defineFlow(
  {
    name: 'enhanceMarkdownConversionFlow',
    inputSchema: EnhanceMarkdownConversionInputSchema,
    outputSchema: EnhanceMarkdownConversionOutputSchema,
  },
  async input => {
    const {output} = await enhanceMarkdownConversionPrompt(input);
    return output!;
  }
);
