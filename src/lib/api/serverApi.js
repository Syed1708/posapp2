import axios from "axios";
import { cookies } from "next/headers";

export async function serverApi() {
  // Get token from cookies (since your JWT is stored there)

  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;

  const instance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api",
    headers: {
      "Content-Type": "application/json",
      ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
    },
  });

  return instance;
}
