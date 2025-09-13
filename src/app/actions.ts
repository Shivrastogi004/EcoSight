// This is a server-side file.
'use server';

import { generateRiskSummary, type GenerateRiskSummaryInput, type GenerateRiskSummaryOutput } from '@/ai/flows/generate-risk-summary';
import { suggestInterventions, type SuggestInterventionsInput, type SuggestInterventionsOutput } from '@/ai/flows/suggest-interventions';
import { explainPredictionRationale, type ExplainPredictionRationaleInput, type ExplainPredictionRationaleOutput } from '@/ai/flows/explain-prediction-rationale';

export async function generateRiskSummaryAction(input: GenerateRiskSummaryInput): Promise<GenerateRiskSummaryOutput> {
  try {
    const output = await generateRiskSummary(input);
    return output;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to generate risk summary.");
  }
}

export async function suggestInterventionsAction(input: SuggestInterventionsInput): Promise<SuggestInterventionsOutput> {
  try {
    const output = await suggestInterventions(input);
    return output;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to suggest interventions.");
  }
}

export async function explainPredictionRationaleAction(input: ExplainPredictionRationaleInput): Promise<ExplainPredictionRationaleOutput> {
  try {
    const output = await explainPredictionRationale(input);
    return output;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to explain prediction rationale.");
  }
}
