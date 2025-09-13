import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { CreatePlanDialog } from "@/components/risk-management/create-plan-dialog";
import { MitigationPlanList } from "@/components/risk-management/mitigation-plan-list";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck } from "lucide-react";

export default function RiskManagementPage() {

  return (
    <>
      <DashboardHeader title="Risk Management" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-7xl">
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <ShieldCheck className="text-primary" />
                  Mitigation Strategies
                </CardTitle>
                <CardDescription>
                  Proactive plans and strategies to mitigate identified environmental risks.
                </CardDescription>
              </div>
               <CreatePlanDialog />
            </CardHeader>
            <CardContent className="space-y-6">
              <MitigationPlanList />
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
