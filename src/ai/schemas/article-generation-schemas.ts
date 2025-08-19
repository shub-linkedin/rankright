import {z} from 'genkit';

export const GenerateArticleInputSchema = z.object({
  keyword: z.string().describe('The primary keyword for the article.'),
  title: z.string().describe('The title of the article.'),
  metaDescription: z.string().describe('The meta description for the article.'),
  seoKeywords: z.string().describe('A comma-separated list of SEO keywords (primary, secondary/LSI, long-tail).'),
  contentOutline: z.string().describe('The content outline with H1, H2, H3 headings.'),
  internalLinkingSuggestions: z.string().optional().describe('Suggested internal links for the article.'),
  recommendedSchemaType: z.string().optional().describe('Recommended schema type for the article (Article, FAQ, HowTo, Product, etc.).'),
});
export type GenerateArticleInput = z.infer<typeof GenerateArticleInputSchema>;

export const GenerateArticleOutputSchema = z.object({
  fullArticle: z.string().describe('The complete, SEO-optimized article.'),
  faqs: z.string().optional().describe('Frequently Asked Questions with answers.'),
});
export type GenerateArticleOutput = z.infer<typeof GenerateArticleOutputSchema>;
