import { motion } from "framer-motion";
import { Pill, CalendarDays, FileText, Activity } from "lucide-react";

const stats = [
  {
    label: "Medicines Active",
    value: "6",
    change: "+1 this week",
    icon: Pill,
    gradient: "gradient-primary",
  },
  {
    label: "Doses Today",
    value: "4/6",
    change: "2 remaining",
    icon: Activity,
    gradient: "gradient-success",
  },
  {
    label: "Appointments",
    value: "2",
    change: "Next: Tomorrow 10am",
    icon: CalendarDays,
    gradient: "gradient-warning",
  },
  {
    label: "Records",
    value: "12",
    change: "Last upload: 2 days ago",
    icon: FileText,
    gradient: "gradient-primary",
  },
];

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08, duration: 0.4 }}
          className="stat-card flex items-start gap-4"
        >
          <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${stat.gradient}`}>
            <stat.icon className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground">{stat.label}</p>
            <p className="text-xl font-bold text-foreground mt-0.5">{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-1 truncate">{stat.change}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
