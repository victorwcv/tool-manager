"use client";

import { Link, useLocation } from "react-router";
import { BarChart3, PlusCircle, Undo2 } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { path: "/", label: "Dashboard", icon: BarChart3 },
  { path: "/loan", label: "Prestar", icon: PlusCircle },
  { path: "/return", label: "Devolver", icon: Undo2 },
] as const;

export const BottomNav: React.FC = () => {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around items-center h-16">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex flex-col items-center justify-center flex-1 text-xs gap-1 transition-colors",
              isActive ? "text-primary font-semibold" : "text-gray-500"
            )}
          >
            <item.icon
              className={cn(
                "w-6 h-6 transition-all duration-300",
                isActive && "scale-110"
              )}
            />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};
