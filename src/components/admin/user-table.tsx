"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";

import type { User } from "@/types/user";

interface UserTableProps {
  users: User[];
}

export function UserTable({
  users,
}: UserTableProps) {
  const [search, setSearch] = useState("");

  const filteredUsers = useMemo(() => {
    const searchTerm = search.toLowerCase().trim();

    if (!searchTerm) {
      return users;
    }

    return users.filter((user) =>
      [
        user.customerId,
        user.fullName,
        user.email,
        user.phone,
      ]
        .join(" ")
        .toLowerCase()
        .includes(searchTerm),
    );
  }, [users, search]);

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

        <input
          type="text"
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
          placeholder="Search users..."
          className="h-10 w-full rounded-md border bg-background pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      {/* Table */}
      <div className="min-w-0 overflow-x-auto rounded-xl border">
        <table className="min-w-[900px] w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="px-4 py-3 text-left font-medium">
                Customer ID
              </th>

              <th className="px-4 py-3 text-left font-medium">
                Name
              </th>

              <th className="px-4 py-3 text-left font-medium">
                Phone
              </th>

              <th className="px-4 py-3 text-left font-medium">
                Package
              </th>

              <th className="px-4 py-3 text-left font-medium">
                Bill
              </th>

              <th className="px-4 py-3 text-left font-medium">
                Status
              </th>

              <th className="px-4 py-3 text-right font-medium">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user) => (
              <tr
                key={user.id}
                className="border-b last:border-0"
              >
                <td className="px-4 py-3 font-medium">
                  {user.customerId}
                </td>

                <td className="px-4 py-3">
                  {user.fullName}
                </td>

                <td className="px-4 py-3">
                  {user.phone}
                </td>

                <td className="px-4 py-3">
                  <div>
                    <p>{user.packageName}</p>

                    <p className="text-xs text-muted-foreground">
                      {user.speed}
                    </p>
                  </div>
                </td>

                <td className="px-4 py-3">
                  <Badge
                    variant={
                      user.billStatus === "paid"
                        ? "default"
                        : "destructive"
                    }
                  >
                    {user.billStatus === "paid"
                      ? "Paid"
                      : "Unpaid"}
                  </Badge>
                </td>

                <td className="px-4 py-3">
                  <Badge
                    variant={
                      user.status === "active"
                        ? "default"
                        : user.status === "suspended"
                          ? "secondary"
                          : "outline"
                    }
                  >
                    {user.status}
                  </Badge>
                </td>

                <td className="px-4 py-3 text-right">
                  <Link
                    href={`/admin/users/${user.id}`}
                    className="font-medium underline-offset-4 hover:underline"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}

            {filteredUsers.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-10 text-center text-muted-foreground"
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}