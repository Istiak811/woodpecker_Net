"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Badge } from "@/components/ui/badge";
import type { Manpower } from "@/types/admin-complaint";
import { Button } from "@/components/ui/button";

interface ManpowerTableProps {
  manpower: Manpower[];
  onUpdateStatus: (id: number, status: Manpower["status"]) => void;
  onDeleteManpower: (id: number) => void;
}

export function ManpowerTable({
  manpower,
  onUpdateStatus,
  onDeleteManpower,
}: ManpowerTableProps) {
  const [search, setSearch] = useState("");
  const [memberToDelete, setMemberToDelete] = useState<Manpower | null>(null);

  const filteredManpower = useMemo(() => {
    const searchTerm = search.toLowerCase().trim();

    if (!searchTerm) {
      return manpower;
    }

    return manpower.filter((person) => {
      return (
        person.name.toLowerCase().includes(searchTerm) ||
        person.phone.includes(searchTerm) ||
        person.status.includes(searchTerm)
      );
    });
  }, [manpower, search]);

  const getStatusVariant = (status: Manpower["status"]) => {
    switch (status) {
      case "available":
        return "default";
      case "assigned":
        return "secondary";
      case "busy":
        return "destructive";
    }
  };

  return (
    <div className="space-y-4 rounded-xl border bg-card p-4 sm:p-6">
      <div>
        <h2 className="font-semibold">Staff Directory</h2>

        <p className="text-sm text-muted-foreground">
          View your technical staff and their availability.
        </p>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

        <input
          type="text"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by name, phone, or status..."
          className="h-10 w-full rounded-md border bg-background pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      <div className="min-w-0 overflow-x-auto rounded-md border">
        <table className="w-full min-w-225 text-sm">
          <thead className="bg-muted/50">
            <tr className="text-left">
              <th className="p-3 font-medium">Staff ID</th>
              <th className="p-3 font-medium">Name</th>
              <th className="p-3 font-medium">Phone</th>
              <th className="p-3 font-medium">Availability</th>
              <th className="p-3 font-medium">Update Status</th>
              <th className="p-3 font-medium">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {filteredManpower.length > 0 ? (
              filteredManpower.map((person) => (
                <tr key={person.id}>
                  <td className="p-3">MP-{person.id}</td>

                  <td className="p-3 font-medium">{person.name}</td>

                  <td className="p-3">{person.phone}</td>

                  <td className="p-3">
                    <Badge variant={getStatusVariant(person.status)}>
                      {person.status.charAt(0).toUpperCase() +
                        person.status.slice(1)}
                    </Badge>
                  </td>
                  <td className="p-3">
                    <select
                      value={person.status}
                      onChange={(event) =>
                        onUpdateStatus(
                          person.id,
                          event.target.value as Manpower["status"],
                        )
                      }
                      className="h-9 rounded-md border bg-background px-2 text-sm"
                    >
                      <option value="available">Available</option>
                      <option value="busy">Busy</option>
                    </select>
                  </td>
                  <td className="p-3">
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => setMemberToDelete(person)}
                      className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="p-8 text-center text-muted-foreground"
                >
                  {search.trim()
                    ? "No staff members match your search."
                    : "No manpower members have been added yet."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <Dialog
        open={memberToDelete !== null}
        onOpenChange={(open) => {
          if (!open) {
            setMemberToDelete(null);
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete manpower member?</DialogTitle>

            <DialogDescription>
              Are you sure you want to delete{" "}
              <strong>{memberToDelete?.name}</strong>? This action cannot be
              undone.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <Button variant="outline" onClick={() => setMemberToDelete(null)}>
              Cancel
            </Button>

            <Button
              variant="destructive"
              onClick={() => {
                if (!memberToDelete) return;

                onDeleteManpower(memberToDelete.id);
                setMemberToDelete(null);
              }}
              className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Confirm Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
