import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import type { AdminComplaint } from "@/types/admin-complaint";

interface AdminRecentComplaintsProps {
  complaints: AdminComplaint[];
}

export function AdminRecentComplaints({
  complaints,
}: AdminRecentComplaintsProps) {
  const recentComplaints = complaints.slice(0, 5);

  return (
    <div className="rounded-xl border bg-card">
      <div className="flex items-center justify-between border-b p-4">
        <div>
          <h2 className="font-semibold">
            Recent Complaints
          </h2>

          <p className="text-sm text-muted-foreground">
            Latest customer complaints.
          </p>
        </div>

        <Link
          href="/admin/complaints"
          className="text-sm font-medium text-primary hover:underline"
        >
          View all
        </Link>
      </div>

      <div className="divide-y">
        {recentComplaints.map((complaint) => (
          <div
            key={complaint.id}
            className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0">
              <p className="font-medium">
                {complaint.subject}
              </p>

              <p className="text-sm text-muted-foreground">
                {complaint.customerName} •{" "}
                {complaint.customerId}
              </p>
            </div>

            <Badge
              variant={
                complaint.status === "open"
                  ? "destructive"
                  : complaint.status === "in-progress"
                    ? "secondary"
                    : complaint.status === "resolved"
                      ? "default"
                      : "outline"
              }
              className="w-fit"
            >
              {complaint.status === "in-progress"
                ? "In Progress"
                : complaint.status.charAt(0).toUpperCase() +
                  complaint.status.slice(1)}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  );
}