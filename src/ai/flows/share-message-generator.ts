'use server';

/**
 * @fileOverview Share message generator for credential sharing.
 *
 * - generateShareMessage - A function that generates a suggested phrase for sharing a credential.
 * - ShareMessageGeneratorInput - The input type for the generateShareMessage function.
 * - ShareMessageGeneratorOutput - The return type for the generateShareMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ShareMessageGeneratorInputSchema = z.object({
  name: z.string().describe('The name of the credential holder.'),
  degree: z.string().describe('The degree earned.'),
  date: z.string().describe('The graduation date.'),
});
export type ShareMessageGeneratorInput = z.infer<typeof ShareMessageGeneratorInputSchema>;

const ShareMessageGeneratorOutputSchema = z.object({
  shareMessage: z.string().describe('The suggested phrase for sharing the credential.'),
});
export type ShareMessageGeneratorOutput = z.infer<typeof ShareMessageGeneratorOutputSchema>;

export async function generateShareMessage(input: ShareMessageGeneratorInput): Promise<ShareMessageGeneratorOutput> {
  return shareMessageGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'shareMessageGeneratorPrompt',
  input: {schema: ShareMessageGeneratorInputSchema},
  output: {schema: ShareMessageGeneratorOutputSchema},
  prompt: `You are a marketing expert specializing in crafting compelling share messages.

  Given the following credential information, generate a short and engaging message that the credential holder can use to share their achievement on social media or other platforms.

  Name: {{{name}}}
  Degree: {{{degree}}}
  Graduation Date: {{{date}}}
  
  The message should be concise, attention-grabbing, and highlight the significance of the accomplishment.
  `,
});

const shareMessageGeneratorFlow = ai.defineFlow(
  {
    name: 'shareMessageGeneratorFlow',
    inputSchema: ShareMessageGeneratorInputSchema,
    outputSchema: ShareMessageGeneratorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
