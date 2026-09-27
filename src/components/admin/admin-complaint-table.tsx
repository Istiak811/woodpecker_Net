"use client";

import { useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { AdminComplaint, Manpower } from "@/types/admin-complaint";

interface AdminComplaintTableProps {
  complaints: AdminComplaint[];
  manpower: Manpower[];
  onUpdateComplaint: (updatedComplaint: AdminComplaint) => void;
}

export function AdminComplaintTable({
  complaints,
  manpower,
  onUpdateComplaint,
}: AdminComplaintTableProps) {
  const [search, setSearch] = useState("");
  const [selectedComplaint, setSelectedComplaint] =
    useState<AdminComplaint | null>(null);

  const [selectedManpowerId, setSelectedManpowerId] = useState<number | "">("");

  const [selectedStatus, setSelectedStatus] =
    useState<AdminComplaint["status"]>("open");

  const filteredComplaints = useMemo(() => {
    const searchTerm = search.toLowerCase().trim();

    if (!searchTerm) {
      return complaints;
    }

    return complaints.filter((complaint) => {
      return (
        complaint.customerId.toLowerCase().includes(searchTerm) ||
        complaint.customerName.toLowerCase().includes(searchTerm) ||
        complaint.subject.toLowerCase().includes(searchTerm) ||
        complaint.category.toLowerCase().includes(searchTerm)
      );
    });
  }, [complaints, search]);

  const getManpowerName = (manpowerId?: number) => {
    if (!manpowerId) {
      return "Not assigned";
    }

    const person = manpower.find((item) => item.id === manpowerId);

    return person?.name ?? "Not assigned";
  };

  const getPriorityVariant = (priority: AdminComplaint["priority"]) => {
    if (priority === "high") {
      return "destructive";
    }

    if (priority === "medium") {
      return "secondary";
    }

    return "outline";
  };

  const getStatusVariant = (status: AdminComplaint["status"]) => {
    if (status === "open") {
      return "destructive";
    }

    if (status === "in-progress") {
      return "secondary";
    }

    if (status === "resolved") {
      return "default";
    }

    return "outline";
  };

  const handleUpdateComplaint = () => {
    if (!selectedComplaint) {
      return;
    }

    onUpdateComplaint({
      ...selectedComplaint,
      assignedManpowerId:
        selectedManpowerId === "" ? undefined : selectedManpowerId,
      status: selectedStatus,
    });

    setSelectedComplaint(null);
    setSelectedManpowerId("");
    setSelectedStatus("open");
  };

  // const handleStatusChange = (
  //   complaintId: number,
  //   status: AdminComplaint["status"],
  // ) => {
  //   const complaint = complaints.find((item) => item.id === complaintId);

  //   if (!complaint) return;

  //   onUpdateComplaint({
  //     ...complaint,
  //     status,
  //   });
  // };

  // const handleAssignManpower = (complaintId: number, manpowerId: number) => {
  //   const complaint = complaints.find((item) => item.id === complaintId);

  //   if (!complaint) return;

  //   onUpdateComplaint({
  //     ...complaint,
  //     assignedManpowerId: manpowerId,
  //     status: "in-progress",
  //   });
  // };
  return (
    <div className="rounded-xl border bg-card">
      {/* Header */}
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">Complaint History</h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Manage customer complaints and assignments.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search complaints..."
            className="w-full rounded-md border bg-background py-2 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </div>

      {/* Table */}
      <div className="min-w-0 overflow-x-auto">
        <table className="w-full min-w-[1100px]">
          <thead>
            <tr className="border-t bg-muted/50 text-left">
              <th className="px-5 py-3 text-sm font-medium">Customer</th>

              <th className="px-5 py-3 text-sm font-medium">Complaint</th>

              <th className="px-5 py-3 text-sm font-medium">Category</th>

              <th className="px-5 py-3 text-sm font-medium">Priority</th>

              <th className="px-5 py-3 text-sm font-medium">Status</th>

              <th className="px-5 py-3 text-sm font-medium">Manpower</th>

              <th className="px-5 py-3 text-sm font-medium">Date</th>

              <th className="px-5 py-3 text-sm font-medium">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredComplaints.map((complaint) => (
              <tr key={complaint.id} className="border-t">
                {/* Customer */}
                <td className="px-5 py-4">
                  <p className="font-medium">{complaint.customerName}</p>

                  <p className="text-sm text-muted-foreground">
                    {complaint.customerId}
                  </p>
                </td>

                {/* Complaint */}
                <td className="max-w-[250px] px-5 py-4">
                  <p className="truncate font-medium">{complaint.subject}</p>
                </td>

                {/* Category */}
                <td className="px-5 py-4 capitalize">{complaint.category}</td>

                {/* Priority */}
                <td className="px-5 py-4">
                  <Badge variant={getPriorityVariant(complaint.priority)}>
                    {complaint.priority}
                  </Badge>
                </td>

                {/* Status */}
                <td className="px-5 py-4">
                  <Badge variant={getStatusVariant(complaint.status)}>
                    {complaint.status}
                  </Badge>
                </td>

                {/* Manpower */}
                <td className="px-5 py-4">
                  {getManpowerName(complaint.assignedManpowerId)}
                </td>

                {/* Date */}
                <td className="px-5 py-4 text-sm">{complaint.createdAt}</td>

                {/* Action */}
                <td className="px-5 py-4">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedComplaint(complaint);
                      setSelectedManpowerId(complaint.assignedManpowerId ?? "");
                      setSelectedStatus(complaint.status);
                    }}
                    className="rounded-md border px-3 py-1.5 text-sm font-medium hover:bg-muted"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}

            {filteredComplaints.length === 0 && (
              <tr>
                <td
                  colSpan={8}
                  className="px-5 py-10 text-center text-sm text-muted-foreground"
                >
                  No complaints found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <Dialog
          open={!!selectedComplaint}
          onOpenChange={(open) => {
            if (!open) {
              setSelectedComplaint(null);
              setSelectedManpowerId("");
            }
          }}
        >
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Complaint Details</DialogTitle>

              <DialogDescription>
                View complaint information and assign manpower.
              </DialogDescription>
            </DialogHeader>

            {selectedComplaint && (
              <div className="space-y-5">
                {/* Customer */}
                <div>
                  <p className="text-sm text-muted-foreground">Customer</p>

                  <p className="mt-1 font-medium">
                    {selectedComplaint.customerName}
                  </p>

                  <p className="text-sm text-muted-foreground">
                    {selectedComplaint.customerId}
                  </p>
                </div>

                {/* Complaint */}
                <div>
                  <p className="text-sm text-muted-foreground">Subject</p>

                  <p className="mt-1 font-medium">
                    {selectedComplaint.subject}
                  </p>
                </div>

                {/* Category / Priority / Status */}
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Category</p>

                    <p className="mt-1 capitalize font-medium">
                      {selectedComplaint.category}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground">Priority</p>

                    <div className="mt-1">
                      <Badge
                        variant={
                          selectedComplaint.priority === "high"
                            ? "destructive"
                            : selectedComplaint.priority === "medium"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {selectedComplaint.priority}
                      </Badge>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>

                    <div className="mt-1">
                      <Badge>{selectedComplaint.status}</Badge>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <p className="text-sm text-muted-foreground">Description</p>

                  <p className="mt-1 text-sm leading-6">
                    {selectedComplaint.description}
                  </p>
                </div>

                {/* Assign Manpower */}
                <div>
                  <label htmlFor="manpower" className="text-sm font-medium">
                    Assign Manpower
                  </label>

                  <select
                    id="manpower"
                    value={selectedManpowerId}
                    onChange={(event) => {
                      const value = event.target.value;

                      setSelectedManpowerId(value ? Number(value) : "");
                    }}
                    className="mt-2 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Select manpower</option>

                    {manpower.map((person) => (
                      <option key={person.id} value={person.id}>
                        {person.name} — {person.status}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Complaint Status
                  </label>

                  <select
                    value={selectedStatus}
                    onChange={(event) =>
                      setSelectedStatus(
                        event.target.value as AdminComplaint["status"],
                      )
                    }
                    className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                  >
                    <option value="open">Open</option>

                    <option value="in-progress">In Progress</option>

                    <option value="resolved">Resolved</option>

                    <option value="closed">Closed</option>
                  </select>
                </div>
              </div>
            )}

            <DialogFooter>
              <button
                type="button"
                onClick={() => {
                  setSelectedComplaint(null);
                  setSelectedManpowerId("");
                }}
                className="rounded-md border px-4 py-2 text-sm font-medium"
              >
                Cancel
              </button>

              <button
                type="button"
                // disabled={!selectedManpowerId}
                onClick={handleUpdateComplaint}
                className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:pointer-events-none disabled:opacity-50"
              >
                Assign
              </button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
