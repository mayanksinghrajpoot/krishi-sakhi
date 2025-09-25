'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting relevant data to farmers based on their context (location, crop, historical data).
 *
 * - suggestData - A function that takes farmer's context and returns suggested data.
 * - SuggestDataInput - The input type for the suggestData function.
 * - SuggestDataOutput - The output type for the suggestData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestDataInputSchema = z.object({
  location: z.string().describe('The farmer\u2019s current location.'),
  crop: z.string().describe('The type of crop being cultivated.'),
  historicalData: z.string().optional().describe('Historical farming data for the farmer, if available.'),
  minimumRequiredInfo: z.string().describe('The minimum required information the farmer has provided.'),
});


const SuggestDataOutputSchema = z.object({
  suggestedData: z.string().describe('Suggested data relevant to the farmer, based on their location, crop, and historical data.'),
});


export async function suggestData(input) {
  return suggestDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestDataPrompt',
  input: {schema: SuggestDataInputSchema},
  output: {schema: SuggestDataOutputSchema},
  prompt: `You are an AI assistant helping farmers quickly input information by suggesting relevant data based on their location, crop, and historical data.

  The farmer has provided the following minimum required information: {{{minimumRequiredInfo}}}

  Location: {{{location}}}
  Crop: {{{crop}}}
  Historical Data: {{{historicalData}}}

  Suggest additional data that would be helpful for the farmer to input, so that they don't have to type everything manually. Only suggest data that is very specific and relevant to the farmer's context. Return the suggested data in a concise string.
  `,
});

const suggestDataFlow = ai.defineFlow(
  {
    name: 'suggestDataFlow',
    inputSchema: SuggestDataInputSchema,
    outputSchema: SuggestDataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output;
  }
);
