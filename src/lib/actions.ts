'use server';

import { recommendWorkshops } from '@/ai/flows/recommend-workshops';
import { redirect } from 'next/navigation';
import { z } from 'zod';

// Mock authentication
export async function authenticate() {
  // In a real app, you'd validate credentials.
  // For this demo, we'll just redirect to the dashboard.
  redirect('/dashboard');
}

// AI recommendation action
const recommendationSchema = z.object({
  learningHistory: z.string().min(10, { message: 'Please describe your learning history in at least 10 characters.' }),
  interests: z.string().min(10, { message: 'Please describe your interests in at least 10 characters.' }),
});

export type RecommendationState = {
  message?: string | null;
  errors?: {
    learningHistory?: string[];
    interests?: string[];
  } | null;
  recommendations?: string[] | null;
};

export async function getWorkshopRecommendations(
  prevState: RecommendationState,
  formData: FormData
): Promise<RecommendationState> {
  const validatedFields = recommendationSchema.safeParse({
    learningHistory: formData.get('learningHistory'),
    interests: formData.get('interests'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check your inputs.',
    };
  }

  try {
    const { recommendedWorkshops } = await recommendWorkshops(validatedFields.data);
    if (!recommendedWorkshops || recommendedWorkshops.length === 0) {
      return {
        message: 'No recommendations found based on your input. Try being more specific.',
        recommendations: [],
      };
    }
    return { recommendations: recommendedWorkshops, message: 'Here are your recommendations!' };
  } catch (error) {
    console.error(error);
    return { message: 'An unexpected error occurred while fetching recommendations.' };
  }
}
