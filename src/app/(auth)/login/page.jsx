"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";

import { loginSchema } from "@/lib/zodSchemas";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { setUser } from "@/lib/store/slices/authSlice";

import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import api from "@/lib/api/api";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const router = useRouter();
  const dispatch = useAppDispatch();
  const pathname = usePathname();

  const { user, isAuthenticated } = useAppSelector(state => state.auth);

  // 🔹 LOGIN MUTATION
  const { mutate, isPending } = useMutation({
    mutationFn: (data) => api.post("/auth/login", data).then(res => res.data),
    onSuccess: (data) => {
      dispatch(setUser(data.user));
    },
    onError: (err) => {
      setErrors({ message: err.response?.data?.message || "Login failed" });
    },
  });

  // 🔹 ROLE-BASED REDIRECT (same logic as before)
  useEffect(() => {
    if (!user) return;

    if (user.role === "admin") router.replace("/dashboard/admin");
    else if (user.role === "manager") router.replace("/dashboard/manager");
    else if (user.role === "waiter") router.replace("/dashboard/waiter");
    else if (user.role === "chef") router.replace("/dashboard/chef");
    else router.replace("/dashboard");
  }, [user, router]);

// useEffect(() => {
//   if (!user || pathname === "/login") return;

//   switch (user.role) {
//     case "admin":
//       router.replace("/dashboard/admin");
//       break;
//     case "manager":
//       router.replace("/dashboard/manager");
//       break;
//     case "waiter":
//       router.replace("/dashboard/waiter");
//       break;
//     case "chef":
//       router.replace("/dashboard/chef");
//       break;
//     default:
//       router.replace("/dashboard");
//   }
// }, [user, pathname]);


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const parsed = loginSchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors = {};
      parsed.error.issues.forEach(issue => {
        fieldErrors[issue.path[0]] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    mutate(form);
  };

  if (isAuthenticated) {
    return <p className="h-screen flex items-center justify-center">Redirecting…</p>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-md w-96 space-y-4">

        {errors.message && <p className="text-red-600">{errors.message}</p>}

        <div>
          <Label>Email</Label>
          <Input name="email" value={form.email} onChange={handleChange} />
          {errors.email && <p className="text-red-600">{errors.email}</p>}
        </div>

        <div>
          <Label>Password</Label>
          <Input type="password" name="password" value={form.password} onChange={handleChange} />
          {errors.password && <p className="text-red-600">{errors.password}</p>}
        </div>

        <Button className="w-full" disabled={isPending}>
          {isPending ? "Logging in..." : "Login"}
        </Button>
      </form>
    </div>
  );
}
