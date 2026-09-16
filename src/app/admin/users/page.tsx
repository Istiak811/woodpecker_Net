import { UserTable } from "@/components/admin/user-table";
import { users } from "@/data/user";



export default function AdminUsersPage() {
  return (
    <div className="w-full min-w-0 flex-1 space-y-6 p-4 sm:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Users
        </h1>

        <p className="mt-1 text-muted-foreground">
          Manage your internet service customers.
        </p>
      </div>

      <UserTable users={users} />
    </div>
  );
}
