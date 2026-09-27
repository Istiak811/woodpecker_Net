import type {
  AdminComplaint,
  Manpower,
} from "@/types/admin-complaint";

export function getManpowerStatus(
  manpowerId: number,
  complaints: AdminComplaint[],
  currentStatus: Manpower["status"],
): Manpower["status"] {
  const hasActiveComplaint = complaints.some(
    (complaint) =>
      complaint.assignedManpowerId === manpowerId &&
      complaint.status !== "resolved" &&
      complaint.status !== "closed",
  );

  if (hasActiveComplaint) {
    return "assigned";
  }

  if (currentStatus === "busy") {
    return "busy";
  }

  return "available";
}

export function getActiveComplaintCount(
  manpowerId: number,
  complaints: AdminComplaint[],
  excludeComplaintId?: number,
): number {
  return complaints.filter(
    (complaint) =>
      complaint.assignedManpowerId === manpowerId &&
      complaint.id !== excludeComplaintId &&
      complaint.status !== "resolved" &&
      complaint.status !== "closed",
  ).length;
}

export function hasActiveComplaints(
  manpowerId: number,
  complaints: AdminComplaint[],
): boolean {
  return complaints.some(
    (complaint) =>
      complaint.assignedManpowerId === manpowerId &&
      complaint.status !== "resolved" &&
      complaint.status !== "closed",
  );
}