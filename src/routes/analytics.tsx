import { createFileRoute } from "@tanstack/react-router";
import { AppSidebar } from "@/components/AppSidebar";
import { AppHeader } from "@/components/AppHeader";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

export const Route = createFileRoute("/analytics")({
  head: () => ({
    meta: [
      { title: "Analytics — SmartHealth" },
      { name: "description", content: "Track your medication adherence and health metrics" },
    ],
  }),
  component: AnalyticsPage,
});

const weeklyData = [
  { day: "Mon", taken: 5, missed: 1 },
  { day: "Tue", taken: 6, missed: 0 },
  { day: "Wed", taken: 4, missed: 2 },
  { day: "Thu", taken: 6, missed: 0 },
  { day: "Fri", taken: 5, missed: 1 },
  { day: "Sat", taken: 3, missed: 3 },
  { day: "Sun", taken: 6, missed: 0 },
];

const monthlyTrend = [
  { week: "W1", adherence: 85 },
  { week: "W2", adherence: 92 },
  { week: "W3", adherence: 78 },
  { week: "W4", adherence: 95 },
];

const pieData = [
  { name: "Taken", value: 35, color: "var(--success)" },
  { name: "Missed", value: 7, color: "var(--destructive)" },
];

function AnalyticsPage() {
  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <main className="flex-1 ml-64 p-6 lg:p-8">
        <AppHeader title="Analytics" subtitle="Your medication adherence and health insights" />

        {/* Summary cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="stat-card">
            <p className="text-xs font-medium text-muted-foreground">Adherence Rate</p>
            <p className="text-3xl font-bold text-success mt-1">83%</p>
            <p className="text-xs text-muted-foreground mt-1">↑ 5% from last week</p>
          </div>
          <div className="stat-card">
            <p className="text-xs font-medium text-muted-foreground">Total Doses This Week</p>
            <p className="text-3xl font-bold text-foreground mt-1">42</p>
            <p className="text-xs text-muted-foreground mt-1">35 taken · 7 missed</p>
          </div>
          <div className="stat-card">
            <p className="text-xs font-medium text-muted-foreground">Streak</p>
            <p className="text-3xl font-bold text-info mt-1">4 days</p>
            <p className="text-xs text-muted-foreground mt-1">Best: 12 days</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weekly Bar Chart */}
          <div className="healthcare-card p-5">
            <h3 className="text-base font-semibold text-foreground mb-4">Weekly Doses</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weeklyData} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", fontSize: "12px" }} />
                <Bar dataKey="taken" fill="var(--success)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="missed" fill="var(--destructive)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div className="healthcare-card p-5">
            <h3 className="text-base font-semibold text-foreground mb-4">Dose Breakdown</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" strokeWidth={0}>
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", fontSize: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6 mt-2">
              {pieData.map((item) => (
                <div key={item.name} className="flex items-center gap-2 text-xs">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: item.color }} />
                  <span className="text-muted-foreground">{item.name}: {item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly trend */}
          <div className="healthcare-card p-5 lg:col-span-2">
            <h3 className="text-base font-semibold text-foreground mb-4">Monthly Adherence Trend</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="week" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" domain={[0, 100]} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", fontSize: "12px" }} />
                <Line type="monotone" dataKey="adherence" stroke="var(--primary)" strokeWidth={2.5} dot={{ fill: "var(--primary)", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>
    </div>
  );
}
