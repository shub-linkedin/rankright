import {z} from 'genkit';

export const AnalyzeSerpInputSchema = z.object({
  keyword: z.string().describe('The keyword to analyze SERP results for.'),
});
export type AnalyzeSerpInput = z.infer<typeof AnalyzeSerpInputSchema>;

export const AnalyzeSerpOutputSchema = z.object({
  analysis: z.string().describe('An analysis of the top-ranking websites for the given keyword.'),
});
export type AnalyzeSerpOutput = z.infer<typeof AnalyzeSerpOutputSchema>;
