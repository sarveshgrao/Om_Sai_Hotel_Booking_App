'use server';
/**
 * @fileOverview A Genkit flow for generating personalized recommendations for Shirdi.
 *
 * - personalizeShirdiRecommendations - A function that handles the generation of Shirdi recommendations.
 * - PersonalizedShirdiRecommendationsInput - The input type for the personalizeShirdiRecommendations function.
 * - PersonalizedShirdiRecommendationsOutput - The return type for the personalizeShirdiRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedShirdiRecommendationsInputSchema = z.object({
  startDate: z.string().describe('The start date of the booking in ISO format (YYYY-MM-DD).'),
  endDate: z.string().describe('The end date of the booking in ISO format (YYYY-MM-DD).'),
  interests: z.array(z.string()).describe('A list of the user\u0027s interests, e.g., "spiritual", "foodie", "history", "shopping".'),
});
export type PersonalizedShirdiRecommendationsInput = z.infer<typeof PersonalizedShirdiRecommendationsInputSchema>;

const RecommendationItemSchema = z.object({
  name: z.string().describe('The name of the recommendation.'),
  description: z.string().describe('A brief description of the recommendation.'),
});

const EateryRecommendationItemSchema = z.object({
  name: z.string().describe('The name of the eatery.'),
  description: z.string().describe('A brief description of the eatery.'),
  cuisine: z.string().optional().describe('The type of cuisine offered by the eatery.'),
});

const PersonalizedShirdiRecommendationsOutputSchema = z.object({
  attractions: z.array(RecommendationItemSchema).describe('Recommended local attractions in Shirdi.'),
  temples: z.array(RecommendationItemSchema).describe('Recommended temples in Shirdi.'),
  eateries: z.array(EateryRecommendationItemSchema).describe('Recommended eateries in Shirdi.'),
});
export type PersonalizedShirdiRecommendationsOutput = z.infer<typeof PersonalizedShirdiRecommendationsOutputSchema>;

export async function personalizeShirdiRecommendations(input: PersonalizedShirdiRecommendationsInput): Promise<PersonalizedShirdiRecommendationsOutput> {
  return personalizedShirdiRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedShirdiRecommendationsPrompt',
  input: {schema: PersonalizedShirdiRecommendationsInputSchema},
  output: {schema: PersonalizedShirdiRecommendationsOutputSchema},
  prompt: `You are an expert local guide in Shirdi, India. Your task is to provide personalized recommendations for attractions, temples, and eateries based on a traveler's booking dates and expressed interests.\n\nThe traveler will be staying from {{{startDate}}} to {{{endDate}}}.\nTheir interests include: {{#each interests}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}.\n\nPlease provide at least 3 recommendations for each category (attractions, temples, and eateries) that are highly relevant to Shirdi and the traveler's interests, considering their duration of stay. If no specific interests are provided, suggest popular and must-visit places. Ensure descriptions are concise and informative.\n\nOutput must be a JSON object with 'attractions', 'temples', and 'eateries' arrays, each containing objects with 'name' and 'description' fields. For 'eateries', an optional 'cuisine' field can be included.`,
});

const personalizedShirdiRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedShirdiRecommendationsFlow',
    inputSchema: PersonalizedShirdiRecommendationsInputSchema,
    outputSchema: PersonalizedShirdiRecommendationsOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
