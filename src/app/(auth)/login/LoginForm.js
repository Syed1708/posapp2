"use client";

import { useMutation } from "@tanstack/react-query";
import { loginRequest } from "@/lib/api/auth";
import { useAppDispatch } from "@/lib/store/hooks";
import { setUser } from "@/lib/store/slices/authSlice";

export default function LoginForm() {
  const dispatch = useAppDispatch();

  const { mutate, isPending, error } = useMutation({
    mutationFn: loginRequest,
    onSuccess: (data) => {
      // 🔥 Sync Redux after successful login
      dispatch(setUser(data.user));
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    mutate({
      email: form.get("email"),
      password: form.get("password"),
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="email" placeholder="Email" />
      <input name="password" type="password" />
      <button disabled={isPending}>Login</button>

      {error && <p>{error.message}</p>}
    </form>
  );
}
