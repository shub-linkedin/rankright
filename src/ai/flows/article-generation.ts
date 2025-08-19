'use server';
/**
 * @fileOverview Generates a complete, SEO-optimized article based on a content outline.
 *
 * - generateArticle - A function that generates an SEO-optimized article.
 * - GenerateArticleInput - The input type for the generateArticle function.
 * - GenerateArticleOutput - The return type for the generateArticle function.
 */

import {ai} from '@/ai/genkit';
import { GenerateArticleInputSchema, GenerateArticleOutputSchema, GenerateArticleInput, GenerateArticleOutput } from '@/ai/schemas/article-generation-schemas';

export async function generateArticle(input: GenerateArticleInput): Promise<GenerateArticleOutput> {
  return generateArticleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateArticlePrompt',
  input: {schema: GenerateArticleInputSchema},
  output: {schema: GenerateArticleOutputSchema},
  prompt: `You are an expert SEO content writer. Generate a complete, SEO-optimized article based on the following information.

Keyword: {{{keyword}}}
Title: {{{title}}}
Meta Description: {{{metaDescription}}}
SEO Keywords: {{{seoKeywords}}}
Content Outline: {{{contentOutline}}}
Internal Linking Suggestions: {{{internalLinkingSuggestions}}}
Recommended Schema Type: {{{recommendedSchemaType}}}

Write a full SEO Optimized Article of at least 1000 words written in a human-like engaging tone optimized for Google Featured Snippets and People Also Ask. Include 5-10 FAQs with answers. Ensure the content is plagiarism-free, trending, and up-to-date.

Output the full article and FAQs.

Article:
{{#if fullArticle}}{{{fullArticle}}}{{else}}{{/if}}

FAQs:
{{#if faqs}}{{{faqs}}}{{else}}{{/if}}`,
});

const generateArticleFlow = ai.defineFlow(
  {
    name: 'generateArticleFlow',
    inputSchema: GenerateArticleInputSchema,
    outputSchema: GenerateArticleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
