'use server';

/**
 * @fileOverview Email generator for newly issued credentials.
 *
 * - generateCredentialEmail - A function that generates a professional email body for a new credential.
 * - CredentialEmailInput - The input type for the generateCredentialEmail function.
 * - CredentialEmailOutput - The return type for the generateCredentialEmail function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CredentialEmailInputSchema = z.object({
  studentName: z.string().describe('The name of the credential holder.'),
  degree: z.string().describe('The degree earned.'),
  credentialHash: z.string().describe('The unique hash of the credential on the blockchain.'),
});
export type CredentialEmailInput = z.infer<typeof CredentialEmailInputSchema>;

const CredentialEmailOutputSchema = z.object({
  emailBody: z.string().describe('The generated email body.'),
});
export type CredentialEmailOutput = z.infer<typeof CredentialEmailOutputSchema>;

export async function generateCredentialEmail(input: CredentialEmailInput): Promise<CredentialEmailOutput> {
  return credentialEmailFlow(input);
}

const prompt = ai.definePrompt({
  name: 'credentialEmailPrompt',
  input: {schema: CredentialEmailInputSchema},
  output: {schema: CredentialEmailOutputSchema},
  prompt: `You are an administrative assistant at a university. Your task is to draft a professional and clear email to a student who has just been issued a digital credential on the blockchain.

  The email should:
  1.  Congratulate the student on their achievement.
  2.  Clearly state the credential they have received.
  3.  Provide the unique blockchain credential hash for their records.
  4.  Briefly explain that this hash can be used to verify their credential's authenticity.
  5.  Maintain a positive and official tone.

  Student Name: {{{studentName}}}
  Degree: {{{degree}}}
  Credential Hash: {{{credentialHash}}}
  `,
});

const credentialEmailFlow = ai.defineFlow(
  {
    name: 'credentialEmailFlow',
    inputSchema: CredentialEmailInputSchema,
    outputSchema: CredentialEmailOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
