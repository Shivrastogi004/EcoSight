// This is a server-side file.
'use server';

/**
 * @fileOverview Explains the rationale behind a specific risk prediction.
 *
 * - explainPredictionRationale - A function that takes risk prediction details and returns an explanation of the rationale.
 * - ExplainPredictionRationaleInput - The input type for the explainPredictionRationale function.
 * - ExplainPredictionRationaleOutput - The return type for the explainPredictionRationale function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainPredictionRationaleInputSchema = z.object({
  riskType: z.string().describe('The type of environmental risk (e.g., flood, wildfire, deforestation).'),
  location: z.string().describe('The geographical location for which the risk is predicted.'),
  predictionDate: z.string().describe('The date for which the risk is predicted (YYYY-MM-DD).'),
  riskLevel: z.string().describe('The predicted risk level (e.g., low, medium, high).'),
  keyFactors: z.array(z.string()).describe('Key factors contributing to the prediction (e.g., rainfall, temperature, deforestation rate).'),
  dataSources: z.array(z.string()).describe('Data sources used for the prediction (e.g., satellite imagery, IoT sensors, historical climate data).'),
});
export type ExplainPredictionRationaleInput = z.infer<typeof ExplainPredictionRationaleInputSchema>;

const ExplainPredictionRationaleOutputSchema = z.object({
  explanation: z.string().describe('A detailed explanation of the rationale behind the risk prediction.'),
});
export type ExplainPredictionRationaleOutput = z.infer<typeof ExplainPredictionRationaleOutputSchema>;

export async function explainPredictionRationale(input: ExplainPredictionRationaleInput): Promise<ExplainPredictionRationaleOutput> {
  return explainPredictionRationaleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainPredictionRationalePrompt',
  input: {schema: ExplainPredictionRationaleInputSchema},
  output: {schema: ExplainPredictionRationaleOutputSchema},
  prompt: `You are an expert AI assistant designed to explain the rationale behind environmental risk predictions.

  Given the following information about a risk prediction, provide a clear and detailed explanation of why the AI made this prediction. Highlight the key factors and data sources that contributed to the forecast.

  Risk Type: {{{riskType}}}
  Location: {{{location}}}
  Prediction Date: {{{predictionDate}}}
  Risk Level: {{{riskLevel}}}
  Key Factors: {{#each keyFactors}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Data Sources: {{#each dataSources}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Explanation:`,
});

const explainPredictionRationaleFlow = ai.defineFlow(
  {
    name: 'explainPredictionRationaleFlow',
    inputSchema: ExplainPredictionRationaleInputSchema,
    outputSchema: ExplainPredictionRationaleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
