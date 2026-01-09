import { cookies } from "next/headers";

const res = await fetch("http://localhost:4000/api/auth/me", {
  headers: {
    Cookie: cookies().toString(),
  },
});
