'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing SERP results for a given keyword.
 *
 * - `analyzeSerp` - A function that takes a keyword as input and returns an analysis of the top-ranking websites.
 * - `AnalyzeSerpInput` - The input type for the `analyzeSerp` function.
 * - `AnalyzeSerpOutput` - The return type for the `analyzeSerp` function.
 */

import {ai} from '@/ai/genkit';
import { AnalyzeSerpInputSchema, AnalyzeSerpOutputSchema, AnalyzeSerpInput, AnalyzeSerpOutput } from '@/ai/schemas/serp-analysis-schemas';

export async function analyzeSerp(input: AnalyzeSerpInput): Promise<AnalyzeSerpOutput> {
  return analyzeSerpFlow(input);
}

const analyzeSerpPrompt = ai.definePrompt({
  name: 'analyzeSerpPrompt',
  input: {schema: AnalyzeSerpInputSchema},
  output: {schema: AnalyzeSerpOutputSchema},
  prompt: `You are an SEO expert tasked with analyzing the top-ranking websites for the keyword: {{{keyword}}}. Research the top-ranking and trending websites for this keyword and provide a detailed analysis of their structure (titles, headings, meta descriptions, FAQs, schema).  Focus on identifying patterns and strategies used by these websites. Return the analysis in a structured format.`, 
});

const analyzeSerpFlow = ai.defineFlow(
  {
    name: 'analyzeSerpFlow',
    inputSchema: AnalyzeSerpInputSchema,
    outputSchema: AnalyzeSerpOutputSchema,
  },
  async input => {
    const {output} = await analyzeSerpPrompt(input);
    return output!;
  }
);
