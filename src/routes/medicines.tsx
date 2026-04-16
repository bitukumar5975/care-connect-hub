import { createFileRoute } from "@tanstack/react-router";
import { AppSidebar } from "@/components/AppSidebar";
import { AppHeader } from "@/components/AppHeader";
import { Plus, Check, Clock, AlertCircle, MoreVertical } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/medicines")({
  head: () => ({
    meta: [
      { title: "Medicines — SmartHealth" },
      { name: "description", content: "Manage your medicines, dosage schedules and reminders" },
    ],
  }),
  component: MedicinesPage,
});

interface Medicine {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  times: string[];
  status: "active" | "paused";
}

const sampleMedicines: Medicine[] = [
  { id: "1", name: "Metformin", dosage: "500mg", frequency: "Twice daily", times: ["8:00 AM", "6:00 PM"], status: "active" },
  { id: "2", name: "Lisinopril", dosage: "10mg", frequency: "Once daily", times: ["8:00 AM"], status: "active" },
  { id: "3", name: "Atorvastatin", dosage: "20mg", frequency: "Once daily", times: ["9:00 PM"], status: "active" },
  { id: "4", name: "Aspirin", dosage: "81mg", frequency: "Once daily", times: ["9:00 PM"], status: "active" },
  { id: "5", name: "Vitamin D", dosage: "1000 IU", frequency: "Once daily", times: ["8:00 AM"], status: "active" },
  { id: "6", name: "Omeprazole", dosage: "20mg", frequency: "Once daily", times: ["7:00 AM"], status: "paused" },
];

const todayDoses = [
  { medicine: "Metformin", dosage: "500mg", time: "8:00 AM", status: "taken" as const },
  { medicine: "Lisinopril", dosage: "10mg", time: "8:00 AM", status: "taken" as const },
  { medicine: "Vitamin D", dosage: "1000 IU", time: "8:00 AM", status: "missed" as const },
  { medicine: "Atorvastatin", dosage: "20mg", time: "9:00 PM", status: "upcoming" as const },
  { medicine: "Aspirin", dosage: "81mg", time: "9:00 PM", status: "upcoming" as const },
  { medicine: "Metformin", dosage: "500mg", time: "6:00 PM", status: "upcoming" as const },
];

const statusConfig = {
  taken: { icon: Check, label: "Taken", className: "text-success bg-success/10" },
  upcoming: { icon: Clock, label: "Upcoming", className: "text-info bg-info/10" },
  missed: { icon: AlertCircle, label: "Missed", className: "text-destructive bg-destructive/10" },
};

function MedicinesPage() {
  const [tab, setTab] = useState<"today" | "all">("today");

  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <main className="flex-1 ml-64 p-6 lg:p-8">
        <AppHeader title="Medicines" subtitle="Manage your prescriptions and track daily doses" />

        {/* Tabs */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => setTab("today")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${tab === "today" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-accent"}`}
          >
            Today's Schedule
          </button>
          <button
            onClick={() => setTab("all")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${tab === "all" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-accent"}`}
          >
            All Medicines
          </button>
          <button className="ml-auto flex items-center gap-2 rounded-lg gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity">
            <Plus className="h-4 w-4" />
            Add Medicine
          </button>
        </div>

        {tab === "today" ? (
          <div className="space-y-2.5">
            {todayDoses.map((dose, i) => {
              const config = statusConfig[dose.status];
              const Icon = config.icon;
              return (
                <motion.div
                  key={`${dose.medicine}-${dose.time}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="healthcare-card flex items-center gap-4 p-4"
                >
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${config.className}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-foreground">{dose.medicine}</p>
                    <p className="text-xs text-muted-foreground">{dose.dosage} · {dose.time}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${config.className}`}>
                    {config.label}
                  </span>
                  {dose.status === "upcoming" && (
                    <button className="rounded-lg bg-success px-4 py-1.5 text-xs font-medium text-success-foreground hover:opacity-90">
                      Mark Taken
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sampleMedicines.map((med, i) => (
              <motion.div
                key={med.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="healthcare-card p-4"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-foreground">{med.name}</h3>
                      <span className={`h-2 w-2 rounded-full ${med.status === "active" ? "bg-success" : "bg-muted-foreground"}`} />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{med.dosage} · {med.frequency}</p>
                  </div>
                  <button className="text-muted-foreground hover:text-foreground">
                    <MoreVertical className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {med.times.map((time) => (
                    <span key={time} className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                      {time}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
