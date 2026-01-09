"use client";

import { useAppDispatch } from "@/lib/store/hooks";
import { clearUser } from "@/lib/store/slices/authSlice";
import { logoutRequest } from "@/lib/api/auth";

export default function LogoutButton() {
  const dispatch = useAppDispatch();

  const logout = async () => {
    await logoutRequest();
    dispatch(clearUser());
  };

  return <button onClick={logout}>Logout</button>;
}
