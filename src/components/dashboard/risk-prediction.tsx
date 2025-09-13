"use client"

import React, { useState, useTransition } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { generateRiskSummaryAction, suggestInterventionsAction, explainPredictionRationaleAction } from "@/app/actions"
import type { GenerateRiskSummaryOutput } from "@/ai/flows/generate-risk-summary"
import type { SuggestInterventionsOutput } from "@/ai/flows/suggest-interventions"
import type { ExplainPredictionRationaleOutput } from "@/ai/flows/explain-prediction-rationale"

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Loader2, Sparkles, Lightbulb, ShieldAlert, BotMessageSquare } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Badge } from "../ui/badge"

const riskFactors = [
  { id: "floods", label: "Floods" },
  { id: "wildfires", label: "Wildfires" },
  { id: "deforestation", label: "Deforestation" },
  { id: "drought", label: "Drought" },
  { id: "air_pollution", label: "Air Pollution" },
] as const

const formSchema = z.object({
  region: z.string().min(2, { message: "Region is required." }),
  riskFactors: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one risk factor.",
  }),
  includeHistoricalData: z.boolean().default(false).optional(),
  includeSensorData: z.boolean().default(false).optional(),
})

interface RiskPredictionProps {
  setRiskSummary: (summary: GenerateRiskSummaryOutput | null) => void;
  setRegion: (region: string) => void;
  setImage: (image: string | null) => void;
  isGenerating: boolean;
  setIsGenerating: (isGenerating: boolean) => void;
}

export function RiskPrediction({ setRiskSummary, setRegion, setImage, isGenerating, setIsGenerating }: RiskPredictionProps) {
  const [isPending, startTransition] = useTransition()
  const [localRiskSummary, setLocalRiskSummary] = useState<GenerateRiskSummaryOutput | null>(null)
  const [interventions, setInterventions] = useState<SuggestInterventionsOutput | null>(null)
  const [explanation, setExplanation] = useState<ExplainPredictionRationaleOutput | null>(null)
  const [isExplanationLoading, setIsExplanationLoading] = useState(false)
  const { toast } = useToast()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      region: "Amazon Rainforest",
      riskFactors: ["deforestation", "wildfires"],
      includeHistoricalData: true,
      includeSensorData: false,
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    startTransition(async () => {
      setIsGenerating(true);
      setLocalRiskSummary(null);
      setRiskSummary(null);
      setInterventions(null);
      setExplanation(null);
      setRegion(values.region);
      setImage(null);

      try {
        const summaryResult = await generateRiskSummaryAction({
          region: values.region,
          riskFactors: values.riskFactors,
          historicalData: values.includeHistoricalData ? "Included" : undefined,
          sensorData: values.includeSensorData ? "Included" : undefined,
        });

        setLocalRiskSummary(summaryResult);
        setRiskSummary(summaryResult);
        if (summaryResult.satelliteImagery) {
          setImage(summaryResult.satelliteImagery);
        } else {
          // Fallback to a placeholder if no image is generated
          setImage(`https://picsum.photos/seed/${values.region}/600/400`);
        }

        const interventionsResult = await suggestInterventionsAction({
            riskType: values.riskFactors.join(', '),
            location: values.region,
            severity: summaryResult.confidenceLevel || 'High',
            additionalContext: summaryResult.summary
        });
        setInterventions(interventionsResult);

      } catch (error) {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Prediction Failed",
          description: error instanceof Error ? error.message : "Could not generate risk prediction. Please try again.",
        })
      } finally {
        setIsGenerating(false);
      }
    });
  }
  
  const handleExplain = () => {
    if (!localRiskSummary) return;
    
    startTransition(async () => {
      setIsExplanationLoading(true);
      setExplanation(null);
      try {
          const result = await explainPredictionRationaleAction({
              riskType: form.getValues('riskFactors').join(', '),
              location: form.getValues('region'),
              predictionDate: new Date().toISOString().split('T')[0],
              riskLevel: localRiskSummary.confidenceLevel || 'High',
              keyFactors: localRiskSummary.summary ? localRiskSummary.summary.split('. ').slice(0, 2) : [],
              dataSources: ['Satellite Imagery', 'Historical Climate Data']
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
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Sparkles className="text-accent" />
            AI-Powered Risk Prediction
          </CardTitle>
          <CardDescription>
            Configure parameters to generate a localized environmental risk forecast.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="region"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Region</FormLabel>
                    <FormControl>
                       <Input placeholder="e.g., California, USA" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="riskFactors"
                render={() => (
                  <FormItem>
                     <div className="mb-4">
                        <FormLabel>Risk Factors</FormLabel>
                     </div>
                     <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {riskFactors.map((item) => (
                        <FormField
                            key={item.id}
                            control={form.control}
                            name="riskFactors"
                            render={({ field }) => {
                            return (
                                <FormItem
                                key={item.id}
                                className="flex flex-row items-center space-x-2 space-y-0"
                                >
                                <FormControl>
                                    <Checkbox
                                    checked={field.value?.includes(item.id)}
                                    onCheckedChange={(checked) => {
                                        return checked
                                        ? field.onChange([...(field.value || []), item.id])
                                        : field.onChange(
                                            field.value?.filter(
                                            (value) => value !== item.id
                                            )
                                        )
                                    }}
                                    />
                                </FormControl>
                                <FormLabel className="font-normal">
                                    {item.label}
                                </FormLabel>
                                </FormItem>
                            )
                            }}
                        />
                        ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
                />
                 <div className="flex items-center space-x-4">
                     <FormField
                        control={form.control}
                        name="includeHistoricalData"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                                <FormControl>
                                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                                </FormControl>
                                <FormLabel className="text-sm font-normal">Include Historical Data</FormLabel>
                            </FormItem>
                        )}
                        />
                     <FormField
                        control={form.control}
                        name="includeSensorData"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                                <FormControl>
                                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                                </FormControl>
                                <FormLabel className="text-sm font-normal">Include IoT Sensor Data</FormLabel>
                            </FormItem>
                        )}
                        />
                 </div>

            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isPending || isGenerating}>
                {(isPending || isGenerating) && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate Prediction
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      
      {isGenerating && (
         <Card className="flex flex-col items-center justify-center p-8">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground font-body">Generating AI prediction...</p>
         </Card>
      )}

      {!isGenerating && localRiskSummary && (
        <Card className="animate-in fade-in-0 duration-500">
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <ShieldAlert className="text-primary"/>
                    Risk Summary: {form.getValues('region')}
                </CardTitle>
                {localRiskSummary.confidenceLevel && <Badge variant="destructive" className="w-fit">{localRiskSummary.confidenceLevel} Confidence</Badge>}
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="font-body text-base">{localRiskSummary.summary}</p>
                {interventions && (
                    <div>
                        <h3 className="font-headline text-lg font-semibold mb-2 flex items-center gap-2"><Lightbulb className="text-accent" />Actionable Recommendations</h3>
                        <ul className="list-disc pl-5 space-y-2 font-body">
                            {interventions.interventions.map((item, index) => <li key={index}>{item}</li>)}
                        </ul>
                    </div>
                )}
            </CardContent>
             <CardFooter className="flex-col items-start gap-4">
                <Button onClick={handleExplain} disabled={isExplanationLoading} variant="outline">
                    {isExplanationLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <BotMessageSquare className="mr-2 h-4 w-4"/>}
                    Explain Rationale (XAI)
                </Button>
                {explanation && (
                    <Card className="w-full bg-muted/50 animate-in fade-in-0 duration-500">
                        <CardHeader>
                            <CardTitle className="font-headline text-base flex items-center gap-2">
                                <BotMessageSquare className="text-primary"/>
                                Prediction Rationale
                            </CardTitle>
                        </Header>
                        <CardContent>
                            <p className="font-body text-sm">{explanation.explanation}</p>
                        </CardContent>
                    </Card>
                )}
            </CardFooter>
        </Card>
      )}
    </div>
  )
}
