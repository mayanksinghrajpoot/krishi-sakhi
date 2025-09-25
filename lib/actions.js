'use server';

import { analyzeCropDisease } from '@/ai/flows/analyze-crop-disease';
import { personalizedAgriculturalAdvisory } from '@/ai/flows/personalized-agricultural-advisory';
import { suggestData } from '@/ai/flows/suggest-data-from-context';
import { translateToEnglish } from '@/ai/flows/multilingual-user-input';
import { z } from 'zod';

const GENERIC_ERROR_MESSAGE = 'An unexpected error occurred. Please try again later.';

export async function analyzeImageAction(input) {
  try {
    const result = await analyzeCropDisease(input);
    return { success: true, analysis: result.analysis };
  } catch (error) {
    console.error(error);
    return { success: false, error: GENERIC_ERROR_MESSAGE };
  }
}

export async function getAdvisoryAction(input) {
  try {
    const result = await personalizedAgriculturalAdvisory(input);
    return { success: true, advice: result.advice };
  } catch (error) {
    console.error(error);
    return { success: false, error: GENERIC_ERROR_MESSAGE };
  }
}

export async function getSuggestionAction(input) {
  try {
    const result = await suggestData(input);
    return { success: true, suggestion: result.suggestedData };
  } catch (error) {
    console.error(error);
    return { success: false, error: GENERIC_ERROR_MESSAGE };
  }
}

export async function translateTextAction(input) {
  try {
    const result = await translateToEnglish(input);
    return { success: true, translatedText: result.translatedText };
  } catch (error) {
    console.error(error);
    return { success: false, error: GENERIC_ERROR_MESSAGE };
  }
}

const diaryEntrySchema = z.object({
  title: z.string().min(1, "Title is required."),
  content: z.string().min(1, "Content is required."),
  tags: z.string().optional(),
});

export async function createDiaryEntryAction(prevState, formData) {
  const validatedFields = diaryEntrySchema.safeParse({
    title: formData.get('title'),
    content: formData.get('content'),
    tags: formData.get('tags'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  // Here you would typically save the data to a database.
  // For this demo, we'll just log it and return the data.
  console.log('New Diary Entry:', validatedFields.data);
  
  return { 
    success: true, 
    message: 'Diary entry created successfully.',
    data: validatedFields.data,
  };
}
