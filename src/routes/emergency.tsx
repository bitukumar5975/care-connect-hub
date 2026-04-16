import { createFileRoute } from "@tanstack/react-router";
import { AppSidebar } from "@/components/AppSidebar";
import { AppHeader } from "@/components/AppHeader";
import { Siren, Phone, MapPin, Clock, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/emergency")({
  head: () => ({
    meta: [
      { title: "Emergency SOS — SmartHealth" },
      { name: "description", content: "Emergency services and ambulance booking" },
    ],
  }),
  component: EmergencyPage,
});

const nearbyAmbulances = [
  { id: "1", name: "City Hospital Ambulance", distance: "1.2 km", eta: "4 min", available: true },
  { id: "2", name: "Metro Emergency Services", distance: "2.5 km", eta: "7 min", available: true },
  { id: "3", name: "LifeLine Ambulance", distance: "3.8 km", eta: "10 min", available: true },
  { id: "4", name: "County Medical Unit", distance: "5.1 km", eta: "14 min", available: false },
];

function EmergencyPage() {
  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <main className="flex-1 ml-64 p-6 lg:p-8">
        <AppHeader title="Emergency SOS" subtitle="Quick access to emergency services" />

        {/* SOS Button */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex flex-col items-center justify-center py-8"
        >
          <button className="relative flex h-40 w-40 items-center justify-center rounded-full gradient-emergency pulse-emergency transition-transform hover:scale-105 active:scale-95">
            <div className="text-center">
              <Siren className="mx-auto h-10 w-10 text-emergency-foreground mb-1" />
              <span className="text-lg font-bold text-emergency-foreground">SOS</span>
            </div>
          </button>
          <p className="mt-4 text-sm text-muted-foreground">Press to alert emergency services</p>
        </motion.div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <button className="healthcare-card flex items-center gap-3 p-4 hover:border-emergency/30">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emergency/10 text-emergency">
              <Phone className="h-5 w-5" />
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-foreground">Call 911</p>
              <p className="text-xs text-muted-foreground">Emergency hotline</p>
            </div>
          </button>
          <button className="healthcare-card flex items-center gap-3 p-4 hover:border-primary/30">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <MapPin className="h-5 w-5" />
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-foreground">Share Location</p>
              <p className="text-xs text-muted-foreground">Send GPS to contacts</p>
            </div>
          </button>
          <button className="healthcare-card flex items-center gap-3 p-4 hover:border-warning/30">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-warning/10 text-warning">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-foreground">Alert Contacts</p>
              <p className="text-xs text-muted-foreground">Notify emergency contacts</p>
            </div>
          </button>
        </div>

        {/* Nearby Ambulances */}
        <h2 className="text-lg font-semibold text-foreground mb-3">Nearby Ambulances</h2>
        <div className="space-y-2.5">
          {nearbyAmbulances.map((amb, i) => (
            <motion.div
              key={amb.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              className="healthcare-card flex items-center gap-4 p-4"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emergency/10 text-emergency">
                <Siren className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">{amb.name}</p>
                <div className="flex items-center gap-2 mt-0.5 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" /> {amb.distance}
                  <Clock className="h-3 w-3 ml-1" /> ETA: {amb.eta}
                </div>
              </div>
              <button
                disabled={!amb.available}
                className="rounded-lg gradient-emergency px-4 py-2 text-xs font-semibold text-emergency-foreground hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {amb.available ? "Book Now" : "Busy"}
              </button>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
