// This is a server-side file.
'use server';

/**
 * @fileOverview Provides personalized product recommendations based on user browsing history.
 *
 * - personalizedProductRecommendations - A function that generates product recommendations.
 * - PersonalizedProductRecommendationsInput - The input type for the personalizedProductRecommendations function.
 * - PersonalizedProductRecommendationsOutput - The return type for the personalizedProductRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedProductRecommendationsInputSchema = z.object({
  browsingHistory: z
    .string()
    .describe(
      'A comma-separated list of product names or categories the user has recently viewed.'
    ),
  currentProduct: z
    .string()
    .optional()
    .describe(
      'The name of the product currently being viewed, if any.  This can be used to provide more relevant recommendations.'
    ),
});
export type PersonalizedProductRecommendationsInput = z.infer<
  typeof PersonalizedProductRecommendationsInputSchema
>;

const PersonalizedProductRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe(
      'A comma-separated list of product recommendations based on the user browsing history.'
    ),
});
export type PersonalizedProductRecommendationsOutput = z.infer<
  typeof PersonalizedProductRecommendationsOutputSchema
>;

export async function personalizedProductRecommendations(
  input: PersonalizedProductRecommendationsInput
): Promise<PersonalizedProductRecommendationsOutput> {
  return personalizedProductRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedProductRecommendationsPrompt',
  input: {schema: PersonalizedProductRecommendationsInputSchema},
  output: {schema: PersonalizedProductRecommendationsOutputSchema},
  prompt: `You are a personal shopping assistant for an online boutique.

  Based on the user's browsing history, provide personalized product recommendations.

  Browsing History: {{{browsingHistory}}}

  {{#if currentProduct}}
  The user is currently viewing: {{{currentProduct}}}.
  Take this into account when generating recommendations.
  {{/if}}

  Provide a comma-separated list of product recommendations that the user might be interested in.  Do not include any products already in the browsing history.
  Be brief. Do not include any introductory or concluding remarks.
  Do not make up product names; only suggest real products.
  `,
});

const personalizedProductRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedProductRecommendationsFlow',
    inputSchema: PersonalizedProductRecommendationsInputSchema,
    outputSchema: PersonalizedProductRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
