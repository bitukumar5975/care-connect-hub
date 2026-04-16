import { createFileRoute } from "@tanstack/react-router";
import { AppSidebar } from "@/components/AppSidebar";
import { AppHeader } from "@/components/AppHeader";
import { User, Phone, Mail, MapPin, Shield, Heart, AlertCircle } from "lucide-react";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — SmartHealth" },
      { name: "description", content: "Manage your personal and medical profile" },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <main className="flex-1 ml-64 p-6 lg:p-8">
        <AppHeader title="Profile" subtitle="Manage your personal and medical information" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile card */}
          <div className="healthcare-card p-6 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full gradient-primary text-2xl font-bold text-primary-foreground">
              JD
            </div>
            <h2 className="mt-4 text-lg font-bold text-foreground">John Doe</h2>
            <p className="text-sm text-muted-foreground">Patient ID: #P-2026-0421</p>
            <div className="mt-4 space-y-2 text-left">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" /> john.doe@email.com
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" /> +1 (555) 123-4567
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" /> San Francisco, CA
              </div>
            </div>
            <button className="mt-5 w-full rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity">
              Edit Profile
            </button>
          </div>

          {/* Medical Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="healthcare-card p-5">
              <h3 className="text-base font-semibold text-foreground mb-4 flex items-center gap-2">
                <Heart className="h-4 w-4 text-emergency" /> Medical Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: "Blood Type", value: "O+" },
                  { label: "Age", value: "34 years" },
                  { label: "Height", value: "5'10\" (178 cm)" },
                  { label: "Weight", value: "165 lbs (75 kg)" },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl bg-muted/50 p-3">
                    <p className="text-xs text-muted-foreground">{item.label}</p>
                    <p className="text-sm font-semibold text-foreground mt-0.5">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="healthcare-card p-5">
              <h3 className="text-base font-semibold text-foreground mb-4 flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-warning" /> Medical History
              </h3>
              <div className="space-y-2">
                {["Type 2 Diabetes (2020)", "Hypertension (2019)", "Seasonal Allergies"].map((condition) => (
                  <div key={condition} className="flex items-center gap-2 rounded-xl bg-muted/50 p-3 text-sm text-foreground">
                    <span className="h-2 w-2 rounded-full bg-warning" />
                    {condition}
                  </div>
                ))}
              </div>
            </div>

            <div className="healthcare-card p-5">
              <h3 className="text-base font-semibold text-foreground mb-4 flex items-center gap-2">
                <Shield className="h-4 w-4 text-primary" /> Security
              </h3>
              <div className="space-y-3">
                <button className="w-full rounded-xl bg-muted/50 p-3 text-left text-sm font-medium text-foreground hover:bg-muted transition-colors">
                  Change Password
                </button>
                <button className="w-full rounded-xl bg-muted/50 p-3 text-left text-sm font-medium text-foreground hover:bg-muted transition-colors">
                  Two-Factor Authentication
                </button>
                <button className="w-full rounded-xl bg-muted/50 p-3 text-left text-sm font-medium text-foreground hover:bg-muted transition-colors">
                  Download My Data
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
