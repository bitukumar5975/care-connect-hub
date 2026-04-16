import { Video, MapPin } from "lucide-react";

const appointments = [
  {
    doctor: "Dr. Sarah Chen",
    specialty: "Cardiologist",
    date: "Tomorrow",
    time: "10:00 AM",
    type: "video" as const,
  },
  {
    doctor: "Dr. Michael Park",
    specialty: "General Physician",
    date: "Apr 22",
    time: "2:30 PM",
    type: "in-person" as const,
  },
];

export function UpcomingAppointments() {
  return (
    <div className="healthcare-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold text-foreground">Upcoming Appointments</h3>
          <p className="text-xs text-muted-foreground mt-0.5">2 scheduled</p>
        </div>
      </div>
      <div className="space-y-3">
        {appointments.map((apt) => (
          <div key={apt.doctor} className="rounded-xl border border-border p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-semibold text-foreground">{apt.doctor}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{apt.specialty}</p>
              </div>
              <div className={`flex h-7 w-7 items-center justify-center rounded-lg ${apt.type === "video" ? "bg-info/10 text-info" : "bg-success/10 text-success"}`}>
                {apt.type === "video" ? <Video className="h-3.5 w-3.5" /> : <MapPin className="h-3.5 w-3.5" />}
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
              <span className="font-medium text-foreground">{apt.date}</span>
              <span>•</span>
              <span>{apt.time}</span>
              <span>•</span>
              <span className="capitalize">{apt.type === "video" ? "Video Call" : "In Person"}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
