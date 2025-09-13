"use client"

import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartContainer, type ChartConfig, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const chartData = [
  { factor: "Deforestation", value: 86 },
  { factor: "Wildfires", value: 74 },
  { factor: "Floods", value: 65 },
  { factor: "Drought", value: 50 },
  { factor: "Soil Erosion", value: 78 },
  { factor: "Pollution", value: 45 },
]

const chartConfig = {
  value: {
    label: "Risk Score",
  },
  deforestation: {
    label: "Deforestation",
    color: "hsl(var(--chart-1))",
  },
  wildfires: {
    label: "Wildfires",
    color: "hsl(var(--chart-2))",
  },
  floods: {
    label: "Floods",
    color: "hsl(var(--chart-3))",
  },
   drought: {
    label: "Drought",
    color: "hsl(var(--chart-4))",
  },
  soilerosion: {
    label: "Soil Erosion",
    color: "hsl(var(--chart-5))",
  },
  pollution: {
    label: "Pollution",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig

export function RiskFactorsChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Key Risk Factors</CardTitle>
        <CardDescription>Risk score distribution (out of 100)</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="mx-auto aspect-square h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={chartData}>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <PolarAngleAxis dataKey="factor" />
              <PolarGrid />
              <Radar
                dataKey="value"
                fill="hsl(var(--chart-2))"
                fillOpacity={0.6}
                stroke="hsl(var(--chart-2))"
              />
            </RadarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
