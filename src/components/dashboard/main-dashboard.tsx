"use client";

import React, { useState } from 'react';
import type { GenerateRiskSummaryOutput } from "@/ai/flows/generate-risk-summary";
import { ClimateTrendsChart } from "./climate-trends-chart";
import { RegionMap } from "./region-map";
import { RiskFactorsChart } from "./risk-factors-chart";
import { RiskPredictionForm } from "./risk-prediction-form";
import { RiskSummaryDisplay } from './risk-summary-display';
import { Loader2 } from 'lucide-react';
import { Card } from '../ui/card';

export function MainDashboard() {
  const [riskSummary, setRiskSummary] = useState<GenerateRiskSummaryOutput | null>(null);
  const [region, setRegion] = useState("Amazon Rainforest");
  const [image, setImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto grid max-w-none auto-rows-max items-start gap-6 lg:grid-cols-3">
        <div className="grid gap-6 lg:col-span-2">
          <RiskPredictionForm
            setRiskSummary={setRiskSummary}
            setRegion={setRegion}
            setImage={setImage}
            isGenerating={isGenerating}
            setIsGenerating={setIsGenerating}
          />
           {isGenerating && (
            <Card className="flex flex-col items-center justify-center p-8 animate-in fade-in-0 duration-500">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="mt-4 text-muted-foreground font-body">Generating AI prediction, summary, and map...</p>
                <p className="text-sm text-muted-foreground">This may take a moment.</p>
            </Card>
          )}
          {!isGenerating && riskSummary && (
            <RiskSummaryDisplay riskSummary={riskSummary} />
          )}
        </div>
        <div className="grid gap-6">
          <RegionMap region={region} image={image} isGenerating={isGenerating} />
          <RiskFactorsChart />
        </div>
        <div className="lg:col-span-3">
          <ClimateTrendsChart />
        </div>
      </div>
    </main>
  );
}
