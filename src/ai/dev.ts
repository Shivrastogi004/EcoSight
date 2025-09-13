import { config } from 'dotenv';
config();

import '@/ai/flows/generate-risk-summary.ts';
import '@/ai/flows/suggest-interventions.ts';
import '@/ai/flows/explain-prediction-rationale.ts';