import { AdminComplaintTable } from "@/components/admin/admin-complaint-table";
import { adminComplaintData } from "@/data/admin-complaint";

export default function AdminComplaintPage() {
  return (
    <div className="w-full min-w-0 flex-1 space-y-6 p-4 sm:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Complaints</h1>
        <p className="mt-1 text-muted-foreground">
          Manage coustomer complaints and assign technical manpower
        </p>
      </div>
      <AdminComplaintTable
        complaints={adminComplaintData.complaints}
        manpower={adminComplaintData.manpower}
      />
    </div>
  );
}
