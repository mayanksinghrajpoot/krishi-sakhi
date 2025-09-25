'use server';

/**
 * @fileOverview Provides personalized advice on crop management, irrigation, and pest control based on farm specifics.
 *
 * - personalizedAgriculturalAdvisory - A function that generates personalized agricultural advice.
 * - PersonalizedAgriculturalAdvisoryInput - The input type for the personalizedAgriculturalAdvisory function.
 * - PersonalizedAgriculturalAdvisoryOutput - The return type for the personalizedAgriculturalAdvisory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedAgriculturalAdvisoryInputSchema = z.object({
  location: z
    .string()
    .describe('The geographical location of the farm.'),
  cropType: z.string().describe('The type of crop being cultivated.'),
  farmSize: z.string().describe('The size of the farm in acres.'),
  soilType: z.string().describe('The type of soil on the farm.'),
  historicalData: z
    .string()
    .optional()
    .describe(
      'Historical data related to farming activities, observations, and details.'
    ),
  specificConcerns: z
    .string()
    .optional()
    .describe(
      'Any specific concerns or questions the farmer has regarding their crops.'
    ),
});



const PersonalizedAgriculturalAdvisoryOutputSchema = z.object({
  advice: z.string().describe('Personalized advice for the farmer.'),
});



export async function personalizedAgriculturalAdvisory(
  input
) {
  return personalizedAgriculturalAdvisoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedAgriculturalAdvisoryPrompt',
  input: {schema: PersonalizedAgriculturalAdvisoryInputSchema},
  output: {schema: PersonalizedAgriculturalAdvisoryOutputSchema},
  prompt: `You are an expert agricultural advisor providing advice to farmers.

  Based on the following information, provide personalized advice to the farmer on crop management, irrigation, and pest control:

  Location: {{{location}}}
  Crop Type: {{{cropType}}}
  Farm Size: {{{farmSize}}}
  Soil Type: {{{soilType}}}
  Historical Data: {{{historicalData}}}
  Specific Concerns: {{{specificConcerns}}}
  
  Please tailor your advice to the specific circumstances of the farm to improve yield and make informed decisions.`,
});

const personalizedAgriculturalAdvisoryFlow = ai.defineFlow(
  {
    name: 'personalizedAgriculturalAdvisoryFlow',
    inputSchema: PersonalizedAgriculturalAdvisoryInputSchema,
    outputSchema: PersonalizedAgriculturalAdvisoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output;
  }
);
