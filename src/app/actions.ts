'use server';

import { analyzeSerp } from '@/ai/flows/serp-analysis';
import { generateContentOutline } from '@/ai/flows/content-outline-generation';
import { generateMetadata } from '@/ai/flows/metadata-generation';
import { generateArticle } from '@/ai/flows/article-generation';
import { z } from 'zod';

const keywordSchema = z.string().min(1, 'Keyword cannot be empty.');

export type GenerationResult = {
  title: string;
  metaDescription: string;
  seoKeywords: string;
  internalLinkingSuggestions: string;
  recommendedSchemaType: string;
  outline: string;
  fullArticle: string;
  faqs?: string;
};

export type FormState = {
  data: GenerationResult | null;
  error: string | null;
  timestamp: number;
}

export async function generateContentAction(prevState: FormState, formData: FormData): Promise<FormState> {
  const keyword = formData.get('keyword');

  const validation = keywordSchema.safeParse(keyword);
  if (!validation.success) {
    return { data: null, error: 'Invalid keyword.', timestamp: Date.now() };
  }

  try {
    // 1. SERP Analysis
    const serpAnalysisResult = await analyzeSerp({ keyword: validation.data });
    const serpAnalysis = serpAnalysisResult.analysis;

    // 2. Generate Metadata & Outline (can run in parallel)
    const [metadataResult, outlineResult] = await Promise.all([
      generateMetadata({ keyword: validation.data, serpAnalysis }),
      generateContentOutline({ keyword: validation.data, serpAnalysis }),
    ]);

    // 3. Generate Article
    const articleResult = await generateArticle({
      keyword: validation.data,
      title: metadataResult.title,
      metaDescription: metadataResult.metaDescription,
      seoKeywords: metadataResult.seoKeywords,
      contentOutline: outlineResult.outline,
      internalLinkingSuggestions: metadataResult.internalLinkingSuggestions,
      recommendedSchemaType: metadataResult.recommendedSchemaType,
    });

    const resultData: GenerationResult = {
      ...metadataResult,
      outline: outlineResult.outline,
      ...articleResult,
    };

    return { data: resultData, error: null, timestamp: Date.now() };

  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { data: null, error: `Failed to generate content: ${errorMessage}`, timestamp: Date.now() };
  }
}
