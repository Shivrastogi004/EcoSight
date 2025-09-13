'use server';

/**
 * @fileOverview A flow for generating a concise summary of predicted environmental risks for a selected region.
 *
 * - generateRiskSummary - A function that generates the risk summary.
 * - GenerateRiskSummaryInput - The input type for the generateRiskSummary function.
 * - GenerateRiskSummaryOutput - The return type for the generateRiskSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { googleAI } from '@genkit-ai/googleai';

const GenerateRiskSummaryInputSchema = z.object({
  region: z.string().describe('The region for which to generate the risk summary.'),
  riskFactors: z
    .array(z.string())
    .describe('A list of environmental risk factors to consider.'),
  historicalData: z
    .string()
    .optional()
    .describe('Historical climate data for the region (optional).'),
  sensorData: z
    .string()
    .optional()
    .describe('IoT sensor data for the region (optional).'),
  satelliteImagery: z
    .string()
    .optional()
    .describe(
      "A photo of a plant, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'. (optional)."
    ),
});
export type GenerateRiskSummaryInput = z.infer<typeof GenerateRiskSummaryInputSchema>;

const GenerateRiskSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the predicted environmental risks.'),
  confidenceLevel: z
    .string()
    .optional()
    .describe('An optional description of how confident the model is in its prediction.'),
  recommendations: z
    .string()
    .optional()
    .describe('Proactive intervention recommendations based on predicted risks.'),
  satelliteImagery: z
    .string()
    .optional()
    .describe(
      "Satellite imagery data for the region, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'. (optional)."
    ),
});
export type GenerateRiskSummaryOutput = z.infer<typeof GenerateRiskSummaryOutputSchema>;

export async function generateRiskSummary(
  input: GenerateRiskSummaryInput
): Promise<GenerateRiskSummaryOutput> {
  return generateRiskSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRiskSummaryPrompt',
  input: {schema: GenerateRiskSummaryInputSchema},
  output: {schema: z.object({
    summary: z.string().describe('A concise summary of the predicted environmental risks.'),
    confidenceLevel: z
      .string()
      .optional()
      .describe('An optional description of how confident the model is in its prediction.'),
    recommendations: z
      .string()
      .optional()
      .describe('Proactive intervention recommendations based on predicted risks.'),
  })},
  prompt: `You are an expert in environmental risk assessment. Generate a concise summary of the predicted environmental risks for the specified region, considering the provided risk factors, historical data, sensor data, and satellite imagery.

Region: {{{region}}}
Risk Factors: {{#each riskFactors}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
{{#if historicalData}}Historical Data: {{{historicalData}}}{{/if}}
{{#if sensorData}}Sensor Data: {{{sensorData}}}{{/if}}
{{#if satelliteImagery}}Satellite Imagery: {{media url=satelliteImagery}}{{/if}}

Summary:
Confidence Level (Optional):
Recommendations (Optional):`,
});

const generateRiskSummaryFlow = ai.defineFlow(
  {
    name: 'generateRiskSummaryFlow',
    inputSchema: GenerateRiskSummaryInputSchema,
    outputSchema: GenerateRiskSummaryOutputSchema,
  },
  async input => {
    const [summaryResponse, imageResponse] = await Promise.allSettled([
      prompt(input),
      ai.generate({
        model: googleAI.model('gemini-2.5-flash-image-preview'),
        prompt: `Generate a satellite style map image for the region: ${input.region}. The image should look like a modern, clean satellite map view.`,
        config: {
            responseModalities: ['TEXT', 'IMAGE'],
        },
      }),
    ]);

    if (summaryResponse.status === 'rejected') {
      throw summaryResponse.reason;
    }
    
    const summaryOutput = summaryResponse.value.output!;
    const satelliteImagery =
      imageResponse.status === 'fulfilled' && imageResponse.value.media?.url
        ? imageResponse.value.media.url
        : undefined;

    return {
      ...summaryOutput,
      satelliteImagery,
    };
  }
);
