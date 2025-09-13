'use server';

/**
 * @fileOverview An AI agent that suggests proactive interventions and mitigation strategies based on predicted environmental risks.
 *
 * - suggestInterventions - A function that suggests interventions based on environmental risks.
 * - SuggestInterventionsInput - The input type for the suggestInterventions function.
 * - SuggestInterventionsOutput - The return type for the suggestInterventions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestInterventionsInputSchema = z.object({
  riskType: z
    .string()
    .describe('The type of environmental risk (e.g., flood, wildfire, deforestation).'),
  location: z.string().describe('The location where the risk is predicted.'),
  severity: z
    .string()
    .describe('The severity of the predicted risk (e.g., low, medium, high).'),
  additionalContext: z
    .string()
    .optional()
    .describe('Any additional context or information about the predicted risk.'),
});
export type SuggestInterventionsInput = z.infer<typeof SuggestInterventionsInputSchema>;

const SuggestInterventionsOutputSchema = z.object({
  interventions: z
    .array(z.string())
    .describe(
      'A list of suggested proactive interventions and mitigation strategies.'
    ),
  explanation: z
    .string()
    .describe(
      'An explanation of why these interventions are recommended based on the input risk factors.'
    ),
});
export type SuggestInterventionsOutput = z.infer<typeof SuggestInterventionsOutputSchema>;

export async function suggestInterventions(
  input: SuggestInterventionsInput
): Promise<SuggestInterventionsOutput> {
  return suggestInterventionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestInterventionsPrompt',
  input: {schema: SuggestInterventionsInputSchema},
  output: {schema: SuggestInterventionsOutputSchema},
  prompt: `You are an expert in environmental risk management and mitigation.

Based on the predicted environmental risk, location, and severity, suggest proactive interventions and mitigation strategies. Explain why these interventions are recommended.

Risk Type: {{{riskType}}}
Location: {{{location}}}
Severity: {{{severity}}}
Additional Context: {{{additionalContext}}}

Provide a list of interventions and an explanation for each. Focus on actionable and practical steps that can be taken to reduce potential losses and enhance resilience.

Interventions and explanations should be clear and concise.`,
});

const suggestInterventionsFlow = ai.defineFlow(
  {
    name: 'suggestInterventionsFlow',
    inputSchema: SuggestInterventionsInputSchema,
    outputSchema: SuggestInterventionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
