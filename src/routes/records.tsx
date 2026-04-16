import { createFileRoute } from "@tanstack/react-router";
import { AppSidebar } from "@/components/AppSidebar";
import { AppHeader } from "@/components/AppHeader";
import { FileText, Image, Upload, Download, Eye, Filter } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/records")({
  head: () => ({
    meta: [
      { title: "Medical Records — SmartHealth" },
      { name: "description", content: "Upload and manage your medical records securely" },
    ],
  }),
  component: RecordsPage,
});

const records = [
  { id: "1", name: "Blood Test Results", category: "Reports", date: "Apr 10, 2026", type: "PDF", size: "1.2 MB" },
  { id: "2", name: "Chest X-Ray", category: "Scans", date: "Mar 28, 2026", type: "Image", size: "3.4 MB" },
  { id: "3", name: "Dr. Chen Prescription", category: "Prescriptions", date: "Mar 15, 2026", type: "PDF", size: "0.5 MB" },
  { id: "4", name: "Allergy Test Report", category: "Reports", date: "Feb 20, 2026", type: "PDF", size: "0.8 MB" },
  { id: "5", name: "ECG Report", category: "Reports", date: "Feb 5, 2026", type: "PDF", size: "1.1 MB" },
  { id: "6", name: "MRI Scan - Knee", category: "Scans", date: "Jan 18, 2026", type: "Image", size: "5.2 MB" },
];

const categories = ["All", "Prescriptions", "Reports", "Scans"];

function RecordsPage() {
  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <main className="flex-1 ml-64 p-6 lg:p-8">
        <AppHeader title="Medical Records" subtitle="Securely store and manage your health documents" />

        {/* Upload area */}
        <div className="healthcare-card border-2 border-dashed border-primary/30 p-8 text-center mb-6">
          <Upload className="mx-auto h-10 w-10 text-primary/50 mb-3" />
          <p className="text-sm font-medium text-foreground">Drop files here or click to upload</p>
          <p className="text-xs text-muted-foreground mt-1">PDF, JPEG, PNG up to 10MB</p>
          <button className="mt-4 rounded-lg gradient-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity">
            Browse Files
          </button>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 mb-4">
          <Filter className="h-4 w-4 text-muted-foreground" />
          {categories.map((cat) => (
            <button
              key={cat}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${cat === "All" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-accent"}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Records list */}
        <div className="space-y-2.5">
          {records.map((record, i) => (
            <motion.div
              key={record.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="healthcare-card flex items-center gap-4 p-4"
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${record.type === "PDF" ? "bg-destructive/10 text-destructive" : "bg-info/10 text-info"}`}>
                {record.type === "PDF" ? <FileText className="h-5 w-5" /> : <Image className="h-5 w-5" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground">{record.name}</p>
                <p className="text-xs text-muted-foreground">{record.category} · {record.size} · {record.date}</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground hover:text-foreground transition-colors">
                  <Eye className="h-4 w-4" />
                </button>
                <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground hover:text-foreground transition-colors">
                  <Download className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
