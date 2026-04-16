import { createFileRoute } from "@tanstack/react-router";
import { AppSidebar } from "@/components/AppSidebar";
import { AppHeader } from "@/components/AppHeader";
import { Search, Star, Video, MapPin, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/appointments")({
  head: () => ({
    meta: [
      { title: "Appointments — SmartHealth" },
      { name: "description", content: "Book and manage your doctor appointments" },
    ],
  }),
  component: AppointmentsPage,
});

const doctors = [
  { id: "1", name: "Dr. Sarah Chen", specialty: "Cardiologist", rating: 4.9, experience: "15 years", available: true, image: "SC" },
  { id: "2", name: "Dr. Michael Park", specialty: "General Physician", rating: 4.8, experience: "12 years", available: true, image: "MP" },
  { id: "3", name: "Dr. Priya Sharma", specialty: "Dermatologist", rating: 4.7, experience: "8 years", available: false, image: "PS" },
  { id: "4", name: "Dr. James Wilson", specialty: "Orthopedic", rating: 4.9, experience: "20 years", available: true, image: "JW" },
  { id: "5", name: "Dr. Emily Rodriguez", specialty: "Neurologist", rating: 4.6, experience: "10 years", available: true, image: "ER" },
  { id: "6", name: "Dr. David Kim", specialty: "Pediatrician", rating: 4.8, experience: "14 years", available: true, image: "DK" },
];

const myAppointments = [
  { doctor: "Dr. Sarah Chen", specialty: "Cardiologist", date: "Apr 17, 2026", time: "10:00 AM", type: "video" as const, status: "confirmed" },
  { doctor: "Dr. Michael Park", specialty: "General Physician", date: "Apr 22, 2026", time: "2:30 PM", type: "in-person" as const, status: "confirmed" },
];

function AppointmentsPage() {
  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <main className="flex-1 ml-64 p-6 lg:p-8">
        <AppHeader title="Appointments" subtitle="Find doctors and book appointments" />

        {/* My Appointments */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-foreground mb-3">My Appointments</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {myAppointments.map((apt) => (
              <div key={apt.doctor + apt.date} className="healthcare-card p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{apt.doctor}</p>
                    <p className="text-xs text-muted-foreground">{apt.specialty}</p>
                  </div>
                  <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${apt.type === "video" ? "bg-info/10 text-info" : "bg-success/10 text-success"}`}>
                    {apt.type === "video" ? <Video className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" /> {apt.date} at {apt.time}
                  </span>
                  <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success capitalize">{apt.status}</span>
                </div>
                {apt.type === "video" && (
                  <button className="mt-3 w-full rounded-lg bg-primary px-4 py-2 text-xs font-medium text-primary-foreground hover:opacity-90 transition-opacity">
                    Join Video Call
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Search Doctors */}
        <h2 className="text-lg font-semibold text-foreground mb-3">Find a Doctor</h2>
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by name or specialization..."
            className="w-full h-10 rounded-lg bg-card border border-border pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {doctors.map((doc, i) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="healthcare-card p-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full gradient-primary text-sm font-bold text-primary-foreground">
                  {doc.image}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{doc.name}</p>
                  <p className="text-xs text-muted-foreground">{doc.specialty}</p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Star className="h-3 w-3 text-warning" /> {doc.rating}</span>
                <span>{doc.experience}</span>
                <span className={`ml-auto rounded-full px-2 py-0.5 font-medium ${doc.available ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>
                  {doc.available ? "Available" : "Unavailable"}
                </span>
              </div>
              <button
                disabled={!doc.available}
                className="mt-3 w-full rounded-lg bg-primary px-4 py-2 text-xs font-medium text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Book Appointment
              </button>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
