// components/dashboard/Sidebar.jsx
"use client";

import { useState, useEffect } from "react";
import { Menu, X, Home, Layers, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar({ role }) {

    // const [mounted, setMounted] = useState(false);


  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  //   useEffect(() => {
  //     setMounted(true)
  //   },[]);

  // if (!mounted || !role) {
  //   // Wait for hydration & role to be defined
  //   return (
  //     <aside className="w-60 hidden md:block bg-white dark:bg-zinc-900 border-r" />
  //   );
  // }

  const links = [
    { label: "Dashboard", icon: <Home size={18} />, href: "/dashboard/admin" },
    { label: "Categories", icon: <Layers size={18} />, href: "/dashboard/admin/categories", roles: ["admin", "staff"] },
    { label: "Users", icon: <Users size={18} />, href: "/dashboard/admin/users", roles: ["admin"] },
  ];

  const visibleLinks = links.filter(link => !link.roles || link.roles.includes(role));
   const isActive = (href) => pathname === href;

  return (
    <>
      {/* Mobile Hamburger — single icon */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded bg-white dark:bg-zinc-900 shadow"
        onClick={() => setMobileOpen(true)}
      >
        <Menu size={22} />
      </button>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0  bg-black/40 z-40 md:hidden transition-opacity ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Sidebar */}
      <aside
        className={`
          fixed md:relative z-50 h-full bg-white dark:bg-zinc-900 border-r 
          transition-all duration-300 
          ${collapsed ? "w-16" : "w-60"}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <div className="flex justify-between items-center p-4 my-1 border-b">
          {!collapsed && <h2 className="text-lg font-semibold">Menu</h2>}
          <button onClick={() => setCollapsed(!collapsed)}>
            {collapsed ? <Menu size={22} /> : <X size={22} />}
          </button>
        </div>

        <nav className="mt-4 space-y-2 p-2">
          {visibleLinks.map(link => (
            <Link
              key={link.label}
              href={link.href}
              className={`
                flex items-center gap-3 p-3 rounded
                hover:bg-gray-200 dark:hover:bg-zinc-800
                ${isActive(link.href) ? 'bg-blue-500 text-white dark:bg-blue-600' : ''}
              `}
              onClick={() => setMobileOpen(false)} // close mobile menu when clicked
            >
              {link.icon}
              {!collapsed && <span>{link.label}</span>}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}
