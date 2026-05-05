import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard, Users, UserCog, CalendarDays, ClipboardList,
  Menu, Stethoscope, IndianRupee, Pill, BarChart3, Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/patients", label: "Patients", icon: Users },
  { to: "/doctors", label: "Doctors", icon: UserCog },
  { to: "/appointments", label: "Appointments", icon: CalendarDays },
  { to: "/treatments", label: "Treatments", icon: Stethoscope },
  { to: "/prescriptions", label: "Prescriptions", icon: Pill },
  { to: "/billing", label: "Billing", icon: IndianRupee },
  { to: "/follow-ups", label: "Follow-ups", icon: ClipboardList },
  { to: "/reports", label: "Reports", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings },
];

interface AppSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const AppSidebar = ({ collapsed, onToggle }: AppSidebarProps) => {
  const location = useLocation();

  return (
    <aside
      className={cn(
        "h-screen bg-card border-r border-sidebar-border flex flex-col transition-all duration-300 fixed left-0 top-0 z-40",
        collapsed ? "w-16" : "w-56"
      )}
    >
      <div className="flex items-center gap-2 p-4 border-b border-sidebar-border">
        <button onClick={onToggle} className="text-muted-foreground hover:text-foreground transition-colors">
          <Menu size={20} />
        </button>
        {!collapsed && <span className="font-bold text-lg text-white">RightMedNx</span>}
      </div>
      <nav className="flex-1 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.to;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={cn(
                "flex items-center gap-3 px-4 py-2.5 mx-2 rounded-md text-sm font-medium transition-colors",
                isActive
                  ? "bg-accent text-accent-foreground"
                  : "text-sidebar-foreground hover:bg-accent/50"
              )}
            >
              <item.icon size={18} />
              {!collapsed && item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};

export default AppSidebar;
