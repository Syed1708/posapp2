"use client";

import { useAppDispatch } from "@/lib/store/hooks";
import { useQuery } from "@tanstack/react-query";
import { setUser, clearUser } from "@/lib/store/slices/authSlice";
import api from "@/lib/api/api";
import { usePathname } from "next/navigation";

export default function AuthBootstrap({ children }) {
  const dispatch = useAppDispatch();
  const pathname = usePathname();
  const isLoginPage = pathname === "/login";

  // ✅ Fetch only if NOT on login page
  useQuery({
    queryKey: ["me"],
    enabled: !isLoginPage,
    retry: false,
    queryFn: () => api.get("/auth/me").then(res => res.data),
    onSuccess: (data) => dispatch(setUser(data.user)),
    onError: () => dispatch(clearUser()),
  });

  return children;
}
