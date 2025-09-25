'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing crop diseases from uploaded images.
 *
 * It includes:
 * - analyzeCropDisease - A function that takes an image of a crop and returns an analysis of potential diseases or issues.
 * - AnalyzeCropDiseaseInput - The input type for the analyzeCropdisease function, which includes the image data URI.
 * - AnalyzeCropDiseaseOutput - The output type for the analyzeCropdisease function, which includes the analysis result.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeCropDiseaseInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a crop, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});


const AnalyzeCropDiseaseOutputSchema = z.object({
  analysis: z.string().describe('The AI-powered analysis of potential diseases or issues.'),
});


export async function analyzeCropDisease(input) {
  return analyzeCropDiseaseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeCropDiseasePrompt',
  input: {schema: AnalyzeCropDiseaseInputSchema},
  output: {schema: AnalyzeCropDiseaseOutputSchema},
  prompt: `You are an expert in plant pathology. Analyze the provided image of a crop and identify any potential diseases or issues.

  Provide a detailed analysis that a farmer can easily understand, and suggest proactive measures to protect the harvest.
  Photo: {{media url=photoDataUri}}`,
});

const analyzeCropDiseaseFlow = ai.defineFlow(
  {
    name: 'analyzeCropDiseaseFlow',
    inputSchema: AnalyzeCropDiseaseInputSchema,
    outputSchema: AnalyzeCropDiseaseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output;
  }
);
