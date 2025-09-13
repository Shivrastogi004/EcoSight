import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, LineChart, PieChart } from "lucide-react";
import { ClimateTrendsChart } from "@/components/dashboard/climate-trends-chart";
import { RiskFactorsChart } from "@/components/dashboard/risk-factors-chart";
import { RiskTrendChart } from "@/components/dashboard/risk-trend-chart";
import { VulnerabilityChart } from "@/components/dashboard/vulnerability-chart";

export default function AnalyticsPage() {
  return (
    <>
      <DashboardHeader title="Analytics" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto grid max-w-none auto-rows-max items-start gap-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                  <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                      <LineChart className="text-primary" />
                      Risk Trend Over Time
                  </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <RiskTrendChart />
                  </CardContent>
              </Card>
              <Card>
                  <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                      <PieChart className="text-primary" />
                      Risk Distribution
                  </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <RiskFactorsChart />
                  </CardContent>
              </Card>
              <Card>
                  <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                      <AreaChart className="text-primary" />
                      Vulnerability Assessment
                  </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <VulnerabilityChart />
                  </CardContent>
              </Card>
          </div>
          <div>
            <ClimateTrendsChart />
          </div>
        </div>
      </main>
    </>
  );
}
