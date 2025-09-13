"use client"

import React, { useTransition } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { generateRiskSummaryAction } from "@/app/actions"
import type { GenerateRiskSummaryOutput } from "@/ai/flows/generate-risk-summary"

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Loader2, Sparkles } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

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

interface RiskPredictionFormProps {
  setRiskSummary: (summary: GenerateRiskSummaryOutput | null) => void;
  setRegion: (region: string) => void;
  setImage: (image: string | null) => void;
  isGenerating: boolean;
  setIsGenerating: (isGenerating: boolean) => void;
}

export function RiskPredictionForm({ setRiskSummary, setRegion, setImage, isGenerating, setIsGenerating }: RiskPredictionFormProps) {
  const [isPending, startTransition] = useTransition()
  const { toast } = useToast()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      region: "Ganga river",
      riskFactors: ["deforestation", "wildfires", "floods"],
      includeHistoricalData: true,
      includeSensorData: false,
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    startTransition(async () => {
      setIsGenerating(true);
      setRiskSummary(null);
      setRegion(values.region);
      setImage(null);

      try {
        const summaryResult = await generateRiskSummaryAction({
          region: values.region,
          riskFactors: values.riskFactors,
          historicalData: values.includeHistoricalData ? "Included" : undefined,
          sensorData: values.includeSensorData ? "Included" : undefined,
        });

        setRiskSummary(summaryResult);
        if (summaryResult.satelliteImagery) {
          setImage(summaryResult.satelliteImagery);
        } else {
          setImage(`https://picsum.photos/seed/${values.region}/600/400`);
        }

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
  
  return (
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
  )
}
