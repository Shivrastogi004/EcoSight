"use client"

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartTooltip, ChartTooltipContent, ChartContainer, type ChartConfig } from "@/components/ui/chart"

const chartData = [
  { month: "January", temperature: 18.6, precipitation: 80 },
  { month: "February", temperature: 20.5, precipitation: 90 },
  { month: "March", temperature: 23.4, precipitation: 60 },
  { month: "April", temperature: 25.3, precipitation: 45 },
  { month: "May", temperature: 28.9, precipitation: 30 },
  { month: "June", temperature: 30.1, precipitation: 20 },
  { month: "July", temperature: 31.5, precipitation: 15 },
  { month: "August", temperature: 31.2, precipitation: 25 },
  { month: "September", temperature: 29.8, precipitation: 50 },
  { month: "October", temperature: 26.7, precipitation: 70 },
  { month: "November", temperature: 22.1, precipitation: 110 },
  { month: "December", temperature: 19.3, precipitation: 100 },
]

const chartConfig = {
  temperature: {
    label: "Temperature (°C)",
    color: "hsl(var(--chart-2))",
  },
  precipitation: {
    label: "Precipitation (mm)",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig

export function ClimateTrendsChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Historical Climate Trends</CardTitle>
        <CardDescription>Annual Temperature & Precipitation</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              <YAxis yAxisId="left" orientation="left" stroke="hsl(var(--chart-2))" />
              <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--chart-1))" />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar dataKey="temperature" fill="var(--color-temperature)" radius={4} yAxisId="left" />
              <Bar dataKey="precipitation" fill="var(--color-precipitation)" radius={4} yAxisId="right" />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
