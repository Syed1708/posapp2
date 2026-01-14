"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import api from "@/lib/api/api";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { clearUser } from "@/lib/store/slices/authSlice";

import { LogOut, Settings, User } from "lucide-react";
import { useRouter } from "next/navigation";


export default function UserMenu() {
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();
  const router = useRouter();

  // ✅ Logout function
  const logout = async () => {
    try {
      await api.post("/auth/logout"); // backend logout
      dispatch(clearUser());          // clear Redux
      router.push("/login");          // redirect to login
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  // if (!user) return null; // optional: hide menu if no user
  return (
    <DropdownMenu >
      <DropdownMenuTrigger asChild>
        <button>
          <Avatar className="cursor-pointer">
            {/* <AvatarImage src="/placeholder-user.jpg" /> */}
            {user?.name}
            <AvatarFallback>{user?.name}</AvatarFallback>
          </Avatar>
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className="w-48 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 shadow-lg"
        align="end" // aligns dropdown to right
      >
        <DropdownMenuItem className="flex items-center gap-2">
          <User size={16} /> Profile
        </DropdownMenuItem>
        <DropdownMenuItem className="flex items-center gap-2">
          <Settings size={16} /> Settings
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem className="flex items-center gap-2 text-red-500">
          <LogOut  size={16} /> 
          <button type="button" className=" cursor-pointer" onClick={logout}>Logout</button>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
