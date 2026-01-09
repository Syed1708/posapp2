"use client";

import ThemeToggle from "./ThemeToggle";
import UserMenu from "./UserMenu";

export default function Topbar({ user }) {
  return (
    <header className=" relative  top-0 z-40 bg-white dark:bg-zinc-900 shadow px-4 h-16 flex justify-between items-center">
      <h1 className="text-lg font-semibold hidden sm:block">Dashboard</h1>
      <div className="flex items-center absolute right-2">
        <ThemeToggle />
        <UserMenu user={user}/>
      </div>
    </header>
  );
}
