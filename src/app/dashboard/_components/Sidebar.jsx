"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useAppSelector } from "@/lib/store/hooks";
import { SIDEBAR_LINKS } from "./sidebar.config";

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { permissions, dashboardBase } = useAppSelector(
    (state) => state.auth
  );

  console.log(dashboardBase);
  
  if (!dashboardBase) return null; // prevent hydration flicker

  // 🔐 permission check
  const canAccess = (requiredPermissions) =>
    requiredPermissions.some((p) => permissions.includes(p));

  const isActive = (fullPath) =>
    pathname === fullPath || pathname.startsWith(fullPath + "/");

  return (
    <>
      {/* Mobile hamburger */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-white shadow rounded"
        onClick={() => setMobileOpen(true)}
      >
        <Menu size={22} />
      </button>

      {/* Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:relative z-50 h-full bg-white dark:bg-zinc-900 border-r
          transition-all duration-300
          ${collapsed ? "w-16" : "w-60"}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          {!collapsed && <h2 className="text-lg font-semibold">Menu</h2>}
          <button onClick={() => setCollapsed(!collapsed)}>
            {collapsed ? <Menu size={20} /> : <X size={20} />}
          </button>
        </div>

        {/* Links */}
        <nav className="p-2 space-y-1">
          {SIDEBAR_LINKS.map((link) => {
            if (!canAccess(link.permissions)) return null;

            const fullPath = `${dashboardBase}${link.path}`;
            const Icon = link.icon;

            return (
              <Link
                key={link.label}
                href={fullPath}
                onClick={() => setMobileOpen(false)}
                className={`
                  flex items-center gap-3 p-3 rounded
                  hover:bg-gray-200 dark:hover:bg-zinc-800
                  ${
                    isActive(fullPath)
                      ? "bg-blue-500 text-white"
                      : ""
                  }
                `}
              >
                <Icon size={18} />
                {!collapsed && <span>{link.label}</span>}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
