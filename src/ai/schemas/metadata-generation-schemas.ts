import {z} from 'genkit';

export const MetadataInputSchema = z.object({
  keyword: z.string().describe('The keyword for which the content metadata is generated.'),
  serpAnalysis: z
    .string()
    .describe("The SERP analysis result as a string."),
});
export type MetadataInput = z.infer<typeof MetadataInputSchema>;

export const MetadataOutputSchema = z.object({
  title: z.string().describe('A CTR-optimized title for the article.'),
  metaDescription: z.string().describe('A meta description between 155-160 characters.'),
  seoKeywords: z.string().describe('A comma-separated list of Primary, Secondary/LSI, and Long-tail keywords.'),
  internalLinkingSuggestions: z.string().describe('A list of suggested internal links for the article.'),
  recommendedSchemaType: z.string().describe('The recommended schema type (e.g., Article, FAQ, HowTo, Product).'),
});
export type MetadataOutput = z.infer<typeof MetadataOutputSchema>;
