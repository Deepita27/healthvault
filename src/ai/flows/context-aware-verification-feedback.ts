'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing context-aware verification feedback
 * based on the issuer's registration status.
 *
 * - ContextAwareVerificationFeedbackInput - The input type for the context aware verification feedback function.
 * - ContextAwareVerificationFeedbackOutput - The output type for the context aware verification feedback function.
 * - getContextAwareVerificationFeedback - A function that returns context aware feedback about an issuer.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContextAwareVerificationFeedbackInputSchema = z.object({
  credentialHash: z.string().describe('The hash of the credential to verify.'),
  issuerAddress: z.string().describe('The address of the issuer.'),
  isIssuerRegistered: z.boolean().describe('Whether the issuer is registered.'),
});
export type ContextAwareVerificationFeedbackInput = z.infer<typeof ContextAwareVerificationFeedbackInputSchema>;

const ContextAwareVerificationFeedbackOutputSchema = z.object({
  feedback: z.string().describe('Context-aware feedback about the credential verification.'),
});
export type ContextAwareVerificationFeedbackOutput = z.infer<typeof ContextAwareVerificationFeedbackOutputSchema>;

export async function getContextAwareVerificationFeedback(
  input: ContextAwareVerificationFeedbackInput
): Promise<ContextAwareVerificationFeedbackOutput> {
  return contextAwareVerificationFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contextAwareVerificationFeedbackPrompt',
  input: {schema: ContextAwareVerificationFeedbackInputSchema},
  output: {schema: ContextAwareVerificationFeedbackOutputSchema},
  prompt: `You are an expert blockchain credential verifier. You take in a credential hash,
the issuer's address, and whether the issuer is registered. Based on this information, you
provide context-aware feedback about the credential verification. Make sure the feedback is clear, concise, and helpful.

{% if isIssuerRegistered %}
The issuer is registered. Provide positive feedback about the credential verification.
{% else %}
The issuer is not registered. Alert the verifier that the issuer is not registered, and that the credential should be carefully vetted.
{% endif %}
`,
});

const contextAwareVerificationFeedbackFlow = ai.defineFlow(
  {
    name: 'contextAwareVerificationFeedbackFlow',
    inputSchema: ContextAwareVerificationFeedbackInputSchema,
    outputSchema: ContextAwareVerificationFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
