"use client"

import { Line, LineChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from "recharts"
import { ChartTooltip, ChartTooltipContent, ChartContainer, type ChartConfig } from "@/components/ui/chart"

const chartData = [
  { date: "2024-01", riskScore: 45 },
  { date: "2024-02", riskScore: 48 },
  { date: "2024-03", riskScore: 55 },
  { date: "2024-04", riskScore: 52 },
  { date: "2024-05", riskScore: 60 },
  { date: "2024-06", riskScore: 65 },
]

const chartConfig = {
  riskScore: {
    label: "Overall Risk Score",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig

export function RiskTrendChart() {
  return (
    <div className="h-64 w-full">
      <ChartContainer config={chartConfig}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short' })}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip
              cursor={true}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Line
              dataKey="riskScore"
              type="monotone"
              stroke="var(--color-riskScore)"
              strokeWidth={2}
              dot={true}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  )
}
