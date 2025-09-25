'use server';

/**
 * @fileOverview A multilingual user input AI flow that translates user input into English.
 *
 * - translateToEnglish - A function that translates user input to English.
 * - TranslateToEnglishInput - The input type for the translateToEnglish function.
 * - TranslateToEnglishOutput - The return type for the translateToEnglish function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateToEnglishInputSchema = z.object({
  text: z
    .string()
    .describe("The text to translate to English."),
  sourceLanguage: z.string().optional().describe("The language of the input text. If not provided, the model will attempt to detect it."),
});


const TranslateToEnglishOutputSchema = z.object({
  translatedText: z.string().describe('The translated text in English.'),
  detectedLanguage: z.string().optional().describe('The detected language of the input text, if not provided in the input.'),
});


export async function translateToEnglish(input) {
  return translateToEnglishFlow(input);
}

const translateToEnglishPrompt = ai.definePrompt({
  name: 'translateToEnglishPrompt',
  input: {schema: TranslateToEnglishInputSchema},
  output: {schema: TranslateToEnglishOutputSchema},
  prompt: `Translate the following text to English:

Text: {{{text}}}

{% if sourceLanguage %}Source Language: {{{sourceLanguage}}}{% endif %}

Output the translation, and if the source language was not provided, also output the detected language.

Make sure the translated text is accurate and preserves the meaning of the original text.`,
});

const translateToEnglishFlow = ai.defineFlow(
  {
    name: 'translateToEnglishFlow',
    inputSchema: TranslateToEnglishInputSchema,
    outputSchema: TranslateToEnglishOutputSchema,
  },
  async input => {
    const {output} = await translateToEnglishPrompt(input);
    return output;
  }
);
