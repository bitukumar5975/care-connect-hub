import { createFileRoute } from "@tanstack/react-router";
import { AppSidebar } from "@/components/AppSidebar";
import { AppHeader } from "@/components/AppHeader";
import { Bell, Pill, CalendarDays, Siren, Check } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/notifications")({
  head: () => ({
    meta: [
      { title: "Notifications — SmartHealth" },
      { name: "description", content: "Stay updated with medicine reminders and alerts" },
    ],
  }),
  component: NotificationsPage,
});

const notifications = [
  { id: "1", type: "medicine" as const, title: "Time for Atorvastatin", desc: "20mg dose scheduled for 9:00 PM", time: "5 min ago", read: false },
  { id: "2", type: "appointment" as const, title: "Appointment Reminder", desc: "Dr. Sarah Chen tomorrow at 10:00 AM", time: "1 hour ago", read: false },
  { id: "3", type: "emergency" as const, title: "Emergency Contact Updated", desc: "Jane Doe added as emergency contact", time: "3 hours ago", read: false },
  { id: "4", type: "medicine" as const, title: "Missed Dose: Vitamin D", desc: "You missed your 8:00 AM dose", time: "8 hours ago", read: true },
  { id: "5", type: "appointment" as const, title: "Appointment Confirmed", desc: "Dr. Michael Park on Apr 22 at 2:30 PM", time: "Yesterday", read: true },
  { id: "6", type: "medicine" as const, title: "Prescription Renewal", desc: "Metformin prescription expires in 5 days", time: "2 days ago", read: true },
];

const typeConfig = {
  medicine: { icon: Pill, className: "bg-primary/10 text-primary" },
  appointment: { icon: CalendarDays, className: "bg-success/10 text-success" },
  emergency: { icon: Siren, className: "bg-emergency/10 text-emergency" },
};

function NotificationsPage() {
  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <main className="flex-1 ml-64 p-6 lg:p-8">
        <AppHeader title="Notifications" subtitle="Stay updated with your health alerts" />

        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-muted-foreground">3 unread notifications</p>
          <button className="flex items-center gap-1.5 text-xs font-medium text-primary hover:underline">
            <Check className="h-3.5 w-3.5" /> Mark all as read
          </button>
        </div>

        <div className="space-y-2">
          {notifications.map((notif, i) => {
            const config = typeConfig[notif.type];
            const Icon = config.icon;
            return (
              <motion.div
                key={notif.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className={`healthcare-card flex items-start gap-4 p-4 ${!notif.read ? "border-l-3 border-l-primary" : "opacity-70"}`}
              >
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${config.className}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground">{notif.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{notif.desc}</p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">{notif.time}</span>
              </motion.div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
