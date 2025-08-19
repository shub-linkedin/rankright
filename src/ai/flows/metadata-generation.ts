'use server';

import {ai} from '@/ai/genkit';
import { MetadataInputSchema, MetadataOutputSchema, MetadataInput, MetadataOutput } from '@/ai/schemas/metadata-generation-schemas';


export async function generateMetadata(input: MetadataInput): Promise<MetadataOutput> {
  return generateMetadataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMetadataPrompt',
  input: {schema: MetadataInputSchema},
  output: {schema: MetadataOutputSchema},
  prompt: `You are an expert SEO content strategist. Based on the keyword "{{keyword}}" and the following SERP analysis, generate the required metadata for an article intended to outrank the competition.

SERP Analysis:
{{{serpAnalysis}}}

Generate the following:
1.  A click-through-rate (CTR) optimized title.
2.  A meta description between 155 and 160 characters.
3.  A comma-separated list of SEO keywords, including Primary, Secondary/LSI, and Long-tail keywords.
4.  A list of internal linking suggestions.
5.  A recommended schema type (e.g., Article, FAQ, HowTo, Product).
`,
});

const generateMetadataFlow = ai.defineFlow(
  {
    name: 'generateMetadataFlow',
    inputSchema: MetadataInputSchema,
    outputSchema: MetadataOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
