'use server';

/**
 * @fileOverview Handles unrecognized elements during PDF to Markdown conversion using AI.
 *
 * - handleUnrecognizedElements - A function that takes the unrecognized PDF element and converts it to Markdown.
 * - HandleUnrecognizedElementsInput - The input type for the handleUnrecognizedElements function.
 * - HandleUnrecognizedElementsOutput - The return type for the handleUnrecognizedElements function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HandleUnrecognizedElementsInputSchema = z.object({
  pdfElementText: z
    .string()
    .describe('The text content of the unrecognized PDF element.'),
  context: z.string().optional().describe('Additional context about the PDF document.'),
});
export type HandleUnrecognizedElementsInput = z.infer<
  typeof HandleUnrecognizedElementsInputSchema
>;

const HandleUnrecognizedElementsOutputSchema = z.object({
  markdownOutput: z
    .string()
    .describe('The Markdown representation of the unrecognized element.'),
});
export type HandleUnrecognizedElementsOutput = z.infer<
  typeof HandleUnrecognizedElementsOutputSchema
>;

export async function handleUnrecognizedElements(
  input: HandleUnrecognizedElementsInput
): Promise<HandleUnrecognizedElementsOutput> {
  return handleUnrecognizedElementsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'unrecognizedElementToMarkdownPrompt',
  input: {schema: HandleUnrecognizedElementsInputSchema},
  output: {schema: HandleUnrecognizedElementsOutputSchema},
  prompt: `You are an AI assistant specialized in converting unstructured PDF elements into Markdown format.

  Given the following text from a PDF element that could not be automatically converted, intelligently convert it into Markdown.
  Consider the context provided, if any, to better understand the element's role in the document.

  PDF Element Text: {{{pdfElementText}}}
  {{#if context}}
  Context: {{{context}}}
  {{/if}}
  \n  Output the converted text in markdown format.
  `, // added new line char at end
});

const handleUnrecognizedElementsFlow = ai.defineFlow(
  {
    name: 'handleUnrecognizedElementsFlow',
    inputSchema: HandleUnrecognizedElementsInputSchema,
    outputSchema: HandleUnrecognizedElementsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
