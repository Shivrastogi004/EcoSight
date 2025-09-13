"use client"

import React, { useState, useTransition } from "react"
import { useForm } from "react-hook-form"
import { suggestInterventionsAction, explainPredictionRationaleAction } from "@/app/actions"
import type { GenerateRiskSummaryOutput } from "@/ai/flows/generate-risk-summary"
import type { SuggestInterventionsOutput } from "@/ai/flows/suggest-interventions"
import type { ExplainPredictionRationaleOutput } from "@/ai/flows/explain-prediction-rationale"

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Loader2, Lightbulb, ShieldAlert, BotMessageSquare } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Badge } from "../ui/badge"

interface RiskSummaryDisplayProps {
  riskSummary: GenerateRiskSummaryOutput;
}

export function RiskSummaryDisplay({ riskSummary }: RiskSummaryDisplayProps) {
  const [isPending, startTransition] = useTransition()
  const [interventions, setInterventions] = useState<SuggestInterventionsOutput | null>(null)
  const [explanation, setExplanation] = useState<ExplainPredictionRationaleOutput | null>(null)
  const [isExplanationLoading, setIsExplanationLoading] = useState(false)
  const [isInterventionLoading, setIsInterventionLoading] = useState(false)
  const { toast } = useToast()
  const form = useForm(); // Using a dummy form to get form state if needed later.

  React.useEffect(() => {
    // Reset states when a new summary comes in
    setInterventions(null);
    setExplanation(null);

    // Automatically fetch interventions when a new risk summary is available
    if (riskSummary && riskSummary.summary) {
        handleSuggestInterventions();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [riskSummary]);

  const handleSuggestInterventions = () => {
    if (!riskSummary) return;

    startTransition(async () => {
      setIsInterventionLoading(true);
      try {
        const result = await suggestInterventionsAction({
          riskType: 'Generated from summary', // This could be improved
          location: 'Varies', // This could be improved
          severity: riskSummary.confidenceLevel || 'High',
          additionalContext: riskSummary.summary,
        });
        setInterventions(result);
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Intervention Suggestion Failed",
          description: "Could not get suggestions. Please try again.",
        });
      } finally {
        setIsInterventionLoading(false);
      }
    });
  };

  const handleExplain = () => {
    if (!riskSummary) return;

    startTransition(async () => {
      setIsExplanationLoading(true);
      setExplanation(null);
      try {
        const result = await explainPredictionRationaleAction({
          riskType: 'Generated from summary',
          location: 'Varies',
          predictionDate: new Date().toISOString().split('T')[0],
          riskLevel: riskSummary.confidenceLevel || 'High',
          keyFactors: riskSummary.summary ? riskSummary.summary.split('. ').slice(0, 2) : [],
          dataSources: ['Satellite Imagery', 'Historical Climate Data'],
        });
        setExplanation(result);
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Explanation Failed",
          description: "Could not get explanation. Please try again.",
        });
      } finally {
        setIsExplanationLoading(false);
      }
    });
  }

  return (
    <Card className="animate-in fade-in-0 duration-500">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <ShieldAlert className="text-primary" />
          Risk Summary
        </CardTitle>
        {riskSummary.confidenceLevel && <Badge variant="destructive" className="w-fit">{riskSummary.confidenceLevel} Confidence</Badge>}
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="font-body text-base">{riskSummary.summary}</p>
        
        {isInterventionLoading && (
            <div className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin"/>
                <span>Generating recommendations...</span>
            </div>
        )}

        {interventions && (
          <div className="animate-in fade-in-0 duration-500">
            <h3 className="font-headline text-lg font-semibold mb-2 flex items-center gap-2"><Lightbulb className="text-accent" />Actionable Recommendations</h3>
            <ul className="list-disc pl-5 space-y-2 font-body">
              {interventions.interventions.map((item, index) => <li key={index}>{item}</li>)}
            </ul>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex-col items-start gap-4">
        <Button onClick={handleExplain} disabled={isExplanationLoading || isPending} variant="outline">
          {isExplanationLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <BotMessageSquare className="mr-2 h-4 w-4" />}
          Explain Rationale (XAI)
        </Button>
        {explanation && (
          <Card className="w-full bg-muted/50 animate-in fade-in-0 duration-500">
            <CardHeader>
              <CardTitle className="font-headline text-base flex items-center gap-2">
                <BotMessageSquare className="text-primary" />
                Prediction Rationale
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-body text-sm">{explanation.explanation}</p>
            </CardContent>
          </Card>
        )}
      </CardFooter>
    </Card>
  )
}
