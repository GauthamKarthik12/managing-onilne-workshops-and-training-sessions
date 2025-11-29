'use server';

/**
 * @fileOverview This file defines a Genkit flow for recommending workshops to students based on their learning history and interests.
 *
 * The flow takes student learning history and interests as input and returns a list of recommended workshops.
 * It uses a Genkit prompt to generate the recommendations.
 *
 * @exports {recommendWorkshops} - The main function to recommend workshops.
 * @exports {RecommendWorkshopsInput} - The input type for the recommendWorkshops function.
 * @exports {RecommendWorkshopsOutput} - The output type for the recommendWorkshops function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema
const RecommendWorkshopsInputSchema = z.object({
  learningHistory: z
    .string()
    .describe('The learning history of the student.'),
  interests: z.string().describe('The interests of the student.'),
});

export type RecommendWorkshopsInput = z.infer<typeof RecommendWorkshopsInputSchema>;

// Define the output schema
const RecommendWorkshopsOutputSchema = z.object({
  recommendedWorkshops: z
    .array(z.string())
    .describe('A list of recommended workshops for the student.'),
});

export type RecommendWorkshopsOutput = z.infer<typeof RecommendWorkshopsOutputSchema>;

// Define the main function that calls the flow
export async function recommendWorkshops(
  input: RecommendWorkshopsInput
): Promise<RecommendWorkshopsOutput> {
  return recommendWorkshopsFlow(input);
}

// Define the prompt
const recommendWorkshopsPrompt = ai.definePrompt({
  name: 'recommendWorkshopsPrompt',
  input: {schema: RecommendWorkshopsInputSchema},
  output: {schema: RecommendWorkshopsOutputSchema},
  prompt: `You are an AI assistant designed to recommend workshops to students based on their learning history and interests.

  Learning History: {{{learningHistory}}}
  Interests: {{{interests}}}

  Based on the student's learning history and interests, recommend a list of workshops that would be suitable for them. Return the workshops as a list of strings.
  `,
});

// Define the flow
const recommendWorkshopsFlow = ai.defineFlow(
  {
    name: 'recommendWorkshopsFlow',
    inputSchema: RecommendWorkshopsInputSchema,
    outputSchema: RecommendWorkshopsOutputSchema,
  },
  async input => {
    const {output} = await recommendWorkshopsPrompt(input);
    return output!;
  }
);
