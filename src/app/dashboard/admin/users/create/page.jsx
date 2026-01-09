import Link from "next/link";
import { Button } from "@/components/ui/button";
import CreateUserForm from "../_components/CreateUserForm";
import { getCurrentUser } from "@/lib/getCurrentUser";

export default async function UsersCreatePage() {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    // not logged in → redirect
    redirect("/login");
  }



  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold">Create New Users</h1>
        <Link href="/dashboard/admin/users">
          <Button>Back Users</Button>
        </Link>
      </div>

      <CreateUserForm currentUser={currentUser} />
    </div>
  );
}
