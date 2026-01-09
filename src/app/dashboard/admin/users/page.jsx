import Link from "next/link";
import UsersTable from "./_components/UsersTable";
import { Button } from "@/components/ui/button";

export default function UsersPage() {
  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold">Users</h1>
        <Link href="/dashboard/admin/users/create">
          <Button>Add User</Button>
        </Link>
      </div>

      {/* Users table goes here */}
      <UsersTable />
    </div>
  );
}
