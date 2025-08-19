'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating content outlines optimized for SEO.
 *
 * The flow takes a SERP analysis as input and generates a content outline with H1, H2, and H3 headings.
 *
 * @exports {
 *   generateContentOutline: function
 *   ContentOutlineInput: type
 *   ContentOutlineOutput: type
 * }
 */

import {ai} from '@/ai/genkit';
import { ContentOutlineInputSchema, ContentOutlineOutputSchema, ContentOutlineInput, ContentOutlineOutput } from '@/ai/schemas/content-outline-generation-schemas';


export async function generateContentOutline(input: ContentOutlineInput): Promise<ContentOutlineOutput> {
  return contentOutlineFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contentOutlinePrompt',
  input: {schema: ContentOutlineInputSchema},
  output: {schema: ContentOutlineOutputSchema},
  prompt: `You are an expert SEO content strategist. Based on the following SERP analysis for the keyword "{{{keyword}}}", generate an SEO-optimized content outline with H1, H2, and H3 headings. The outline should be comprehensive and cover all important aspects related to the keyword.

SERP Analysis:
{{{serpAnalysis}}}

Content Outline:
`, // Ensure proper Handlebars syntax
});

const contentOutlineFlow = ai.defineFlow(
  {
    name: 'contentOutlineFlow',
    inputSchema: ContentOutlineInputSchema,
    outputSchema: ContentOutlineOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
