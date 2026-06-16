'use server';

import {generateObject} from 'ai';
import {google} from '@ai-sdk/google';
import {z} from 'zod';

const PortfolioImprovementSuggestionsInputSchema = z.object({
  portfolioContent: z
    .string()
    .describe('The current content of the portfolio.'),
  desiredStyle: z
    .string()
    .describe(
      'The desired style of the portfolio (e.g., minimalist, corporate).'
    ),
});
export type PortfolioImprovementSuggestionsInput =
  z.infer<typeof PortfolioImprovementSuggestionsInputSchema>;

const PortfolioImprovementSuggestionsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe(
      'AI-powered suggestions on how to improve the portfolio content to match the desired style.'
    ),
});
export type PortfolioImprovementSuggestionsOutput =
  z.infer<typeof PortfolioImprovementSuggestionsOutputSchema>;

export async function getPortfolioImprovementSuggestions(
  input: PortfolioImprovementSuggestionsInput
): Promise<PortfolioImprovementSuggestionsOutput> {
  const {object} = await generateObject({
    model: google('gemini-2.0-flash'),
    schema: PortfolioImprovementSuggestionsOutputSchema,
    prompt: `You are an AI portfolio assistant. Your task is to provide suggestions on how to improve a portfolio's content to match a desired style.

Current Portfolio Content: ${input.portfolioContent}
Desired Style: ${input.desiredStyle}

Provide specific and actionable suggestions to improve the portfolio content, such as phrasing, keyword optimization, and overall presentation, so that the portfolio matches the desired style.
Format the suggestions as a single paragraph.`,
  });

  return object;
}
