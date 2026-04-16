import { Link, useLocation } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Pill,
  BarChart3,
  FileText,
  Siren,
  CalendarDays,
  Bell,
  User,
  Heart,
  LogOut,
} from "lucide-react";

const navItems = [
  { to: "/", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/medicines", icon: Pill, label: "Medicines" },
  { to: "/analytics", icon: BarChart3, label: "Analytics" },
  { to: "/records", icon: FileText, label: "Records" },
  { to: "/appointments", icon: CalendarDays, label: "Appointments" },
  { to: "/emergency", icon: Siren, label: "Emergency" },
  { to: "/notifications", icon: Bell, label: "Notifications" },
  { to: "/profile", icon: User, label: "Profile" },
] as const;

export function AppSidebar() {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col bg-sidebar text-sidebar-foreground">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-sidebar-border">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-primary">
          <Heart className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-sm font-bold tracking-tight text-sidebar-foreground">SmartHealth</h1>
          <p className="text-[0.65rem] text-sidebar-foreground/50 font-medium">Management System</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive = item.to === "/" 
            ? location.pathname === "/" 
            : location.pathname.startsWith(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`sidebar-nav-item ${isActive ? "sidebar-nav-item-active" : ""}`}
            >
              <item.icon className="h-[18px] w-[18px]" />
              <span>{item.label}</span>
              {item.to === "/emergency" && (
                <span className="ml-auto h-2 w-2 rounded-full bg-emergency pulse-emergency" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* User section */}
      <div className="border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sidebar-accent text-sm font-semibold text-sidebar-primary">
            JD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">John Doe</p>
            <p className="text-xs text-sidebar-foreground/50">Patient</p>
          </div>
          <button className="text-sidebar-foreground/40 hover:text-sidebar-foreground/70 transition-colors">
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
