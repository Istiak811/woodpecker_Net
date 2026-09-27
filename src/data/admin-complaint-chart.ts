import type { AdminComplaint } from "@/types/admin-complaint";

export interface ComplaintStatusData {
  status: string;
  count: number;
}

export function getComplaintStatusData(
  complaints: AdminComplaint[],
): ComplaintStatusData[] {
  const statuses = [
    "open",
    "in-progress",
    "resolved",
    "closed",
  ] as const;

  return statuses.map((status) => ({
    status:
      status === "in-progress"
        ? "In Progress"
        : status.charAt(0).toUpperCase() +
          status.slice(1),

    count: complaints.filter(
      (complaint) => complaint.status === status,
    ).length,
  }));
}