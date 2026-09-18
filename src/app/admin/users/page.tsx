"use client";

import { AddUserForm } from "@/components/admin/add-user-form";
import { UserTable } from "@/components/admin/user-table";
import { users as initialUsers } from "@/data/user";
import { UserFormData } from "@/lib/validations/user";
import { User } from "@/types/user";
import { useState } from "react";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>(initialUsers);

  const handleAddUser = (data: UserFormData) => {
    const newUser: User = {
      id: Date.now(),
      customerId: `WP-${1000 + users.length + 1}`,
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      packageName: data.packageName,
      speed: data.speed,
      status: data.status,
      billStatus: data.billStatus,
    };

    setUsers((currentUsers) => [newUser, ...currentUsers]);
  };
  return (
    <div className="w-full min-w-0 flex-1 space-y-6 p-4 sm:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Users</h1>

        <p className="mt-1 text-muted-foreground">
          Manage your internet service customers.
        </p>
      </div>

      <AddUserForm onSubmitUser={handleAddUser} />

      <UserTable users={users} />
    </div>
  );
}
