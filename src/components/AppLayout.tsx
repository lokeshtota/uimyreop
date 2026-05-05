import { useState } from "react";
import { Outlet } from "react-router-dom";
import AppSidebar from "./AppSidebar";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";

const AppLayout = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <AppSidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <div className={cn("transition-all duration-1300", collapsed ? "ml-16" : "ml-56")}>
        <header className="h-14 bg-card border-b flex items-center px-6 sticky top-0 z-30">
          <span className="font-bold text-lg text-white">RightMedNx</span>
        </header>
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
