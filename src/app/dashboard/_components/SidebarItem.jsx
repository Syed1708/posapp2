"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

export default function SidebarItem({ icon: Icon, label, href, collapsed }) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link href={href}>
      <div
        className={`relative flex items-center gap-3 px-4 py-2 rounded-lg 
          transition-colors cursor-pointer
          ${active ? "bg-blue-600 text-white" : "hover:bg-gray-200 dark:hover:bg-gray-700"}
          ${collapsed ? "justify-center px-3" : ""}
        `}
      >
        {/* Active Highlight Bar */}
        {active && (
          <motion.div
            layoutId="activeIndicator"
            className="absolute left-0 top-0 h-full w-1 bg-blue-400 rounded-r"
          />
        )}

        {/* Icon */}
        <Icon size={20} />

        {/* Label (Hide in collapsed mode) */}
        {!collapsed && <span>{label}</span>}
      </div>
    </Link>
  );
}
