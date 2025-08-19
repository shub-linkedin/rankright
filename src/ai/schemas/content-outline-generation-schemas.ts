import {z} from 'genkit';

export const ContentOutlineInputSchema = z.object({
  serpAnalysis: z
    .string()
    .describe("The SERP analysis result as a string."),
  keyword: z.string().describe('The keyword for which the content outline is generated.'),
});
export type ContentOutlineInput = z.infer<typeof ContentOutlineInputSchema>;

export const ContentOutlineOutputSchema = z.object({
  outline: z.string().describe('The generated content outline with H1, H2, and H3 headings.'),
});
export type ContentOutlineOutput = z.infer<typeof ContentOutlineOutputSchema>;
