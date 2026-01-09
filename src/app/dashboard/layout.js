// app/dashboard/layout.js
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import Sidebar from "./_components/Sidebar";
import Topbar from "./_components/Topbar";
import { ThemeProvider } from "./_components/theme-provider";
import { serverApi } from "@/lib/api/serverApi";
export default async function DashboardLayout({ children }) {
  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken")?.value;

  if (!token) {
    // not authenticated - redirect (server-side)
    redirect("/login");
  }

  // serverApi reads cookies() internally and attaches Authorization
  const api = await serverApi();
  const { data } = await api.get("/auth/me");
  const user = data?.user || null;

  if (!user) {
    // fallback safety
    redirect("/login");
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div className="h-screen flex bg-gray-100 dark:bg-zinc-900">
        {/* pass role to Sidebar and user to Topbar */}
        <Sidebar role={user.role} />
        <div className="flex-1 flex flex-col min-h-0">
          <Topbar user={user} />
          <main className="p-6 overflow-auto">{children}</main>
        </div>
      </div>
    </ThemeProvider>
  );
}
