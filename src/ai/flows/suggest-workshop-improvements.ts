'use server';

/**
 * @fileOverview Suggests improvements to existing workshops based on student feedback.
 *
 * - suggestWorkshopImprovements - A function that suggests improvements to existing workshops based on student feedback.
 * - SuggestWorkshopImprovementsInput - The input type for the suggestWorkshopImprovements function.
 * - SuggestWorkshopImprovementsOutput - The return type for the suggestWorkshopImprovements function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestWorkshopImprovementsInputSchema = z.object({
  workshopDetails: z
    .string()
    .describe('Details of the workshop, including content and objectives.'),
  studentFeedback: z.string().describe('Student feedback on the workshop.'),
});
export type SuggestWorkshopImprovementsInput = z.infer<
  typeof SuggestWorkshopImprovementsInputSchema
>;

const SuggestWorkshopImprovementsOutputSchema = z.object({
  suggestedImprovements: z
    .string()
    .describe(
      'A list of suggested improvements for the workshop based on student feedback.'
    ),
});
export type SuggestWorkshopImprovementsOutput = z.infer<
  typeof SuggestWorkshopImprovementsOutputSchema
>;

export async function suggestWorkshopImprovements(
  input: SuggestWorkshopImprovementsInput
): Promise<SuggestWorkshopImprovementsOutput> {
  return suggestWorkshopImprovementsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestWorkshopImprovementsPrompt',
  input: {schema: SuggestWorkshopImprovementsInputSchema},
  output: {schema: SuggestWorkshopImprovementsOutputSchema},
  prompt: `You are an AI assistant helping workshop admins improve their workshops.

  Based on the workshop details and student feedback provided, suggest specific,
  actionable improvements to the workshop.

  Workshop Details: {{{workshopDetails}}}
  Student Feedback: {{{studentFeedback}}}

  Suggested Improvements:`,
});

const suggestWorkshopImprovementsFlow = ai.defineFlow(
  {
    name: 'suggestWorkshopImprovementsFlow',
    inputSchema: SuggestWorkshopImprovementsInputSchema,
    outputSchema: SuggestWorkshopImprovementsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
