import { Check, Clock, AlertCircle } from "lucide-react";

const medicines = [
  { name: "Metformin", dosage: "500mg", time: "8:00 AM", status: "taken" as const },
  { name: "Lisinopril", dosage: "10mg", time: "8:00 AM", status: "taken" as const },
  { name: "Atorvastatin", dosage: "20mg", time: "1:00 PM", status: "upcoming" as const },
  { name: "Metformin", dosage: "500mg", time: "6:00 PM", status: "upcoming" as const },
  { name: "Aspirin", dosage: "81mg", time: "9:00 PM", status: "upcoming" as const },
  { name: "Vitamin D", dosage: "1000 IU", time: "9:00 PM", status: "missed" as const },
];

const statusConfig = {
  taken: { icon: Check, className: "text-success bg-success/10" },
  upcoming: { icon: Clock, className: "text-info bg-info/10" },
  missed: { icon: AlertCircle, className: "text-destructive bg-destructive/10" },
};

export function UpcomingMedicines() {
  return (
    <div className="healthcare-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold text-foreground">Today's Medicines</h3>
          <p className="text-xs text-muted-foreground mt-0.5">4 of 6 doses completed</p>
        </div>
      </div>
      <div className="space-y-2.5">
        {medicines.map((med, i) => {
          const config = statusConfig[med.status];
          const Icon = config.icon;
          return (
            <div
              key={`${med.name}-${i}`}
              className="flex items-center gap-3 rounded-xl bg-muted/50 p-3 transition-colors hover:bg-muted"
            >
              <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${config.className}`}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{med.name}</p>
                <p className="text-xs text-muted-foreground">{med.dosage}</p>
              </div>
              <span className="text-xs font-medium text-muted-foreground">{med.time}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
