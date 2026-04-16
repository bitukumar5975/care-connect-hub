import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const data = [
  { day: "Mon", taken: 5, missed: 1 },
  { day: "Tue", taken: 6, missed: 0 },
  { day: "Wed", taken: 4, missed: 2 },
  { day: "Thu", taken: 6, missed: 0 },
  { day: "Fri", taken: 5, missed: 1 },
  { day: "Sat", taken: 3, missed: 3 },
  { day: "Sun", taken: 6, missed: 0 },
];

export function DoseChart() {
  return (
    <div className="healthcare-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold text-foreground">Weekly Dose Tracking</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Taken vs missed doses this week</p>
        </div>
        <select className="h-8 rounded-md border border-border bg-card px-2 text-xs text-foreground focus:outline-none">
          <option>This Week</option>
          <option>Last Week</option>
          <option>This Month</option>
        </select>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
          <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
          <Tooltip
            contentStyle={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              fontSize: "12px",
            }}
          />
          <Legend iconType="circle" wrapperStyle={{ fontSize: "12px" }} />
          <Bar dataKey="taken" fill="var(--success)" radius={[4, 4, 0, 0]} name="Taken" />
          <Bar dataKey="missed" fill="var(--destructive)" radius={[4, 4, 0, 0]} name="Missed" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
