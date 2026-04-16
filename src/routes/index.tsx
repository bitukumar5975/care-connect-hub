import { createFileRoute } from "@tanstack/react-router";
import { AppSidebar } from "@/components/AppSidebar";
import { AppHeader } from "@/components/AppHeader";
import { DashboardStats } from "@/components/DashboardStats";
import { DoseChart } from "@/components/DoseChart";
import { UpcomingMedicines } from "@/components/UpcomingMedicines";
import { UpcomingAppointments } from "@/components/UpcomingAppointments";
import { Siren } from "lucide-react";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — SmartHealth" },
      { name: "description", content: "Your personal healthcare management dashboard" },
      { property: "og:title", content: "SmartHealth Dashboard" },
      { property: "og:description", content: "Manage your health, medicines, and appointments" },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <main className="flex-1 ml-64 p-6 lg:p-8">
        <AppHeader title="Dashboard" subtitle="Welcome back, John. Here's your health summary." />
        
        <DashboardStats />

        {/* Emergency SOS Banner */}
        <div className="mt-6 gradient-emergency rounded-2xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emergency-foreground/20">
              <Siren className="h-5 w-5 text-emergency-foreground" />
            </div>
            <div>
              <p className="text-sm font-semibold text-emergency-foreground">Emergency SOS</p>
              <p className="text-xs text-emergency-foreground/70">Press to alert emergency services & book ambulance</p>
            </div>
          </div>
          <Link
            to="/emergency"
            className="rounded-xl bg-emergency-foreground/20 px-5 py-2 text-sm font-semibold text-emergency-foreground backdrop-blur-sm hover:bg-emergency-foreground/30 transition-colors pulse-emergency"
          >
            SOS
          </Link>
        </div>

        {/* Charts & Lists */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <DoseChart />
          <UpcomingMedicines />
        </div>

        <div className="mt-6">
          <UpcomingAppointments />
        </div>
      </main>
    </div>
  );
}
