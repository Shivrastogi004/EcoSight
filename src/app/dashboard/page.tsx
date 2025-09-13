import { MainDashboard } from "@/components/dashboard/main-dashboard";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";

export default function DashboardPage() {
  return (
    <>
      <DashboardHeader title="Dashboard" />
      <MainDashboard />
    </>
  );
}
