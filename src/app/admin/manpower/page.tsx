"use client";

import { AddManpowerForm } from "@/components/admin/add-manpower-form";
import { ManpowerStatistics } from "@/components/admin/manpower-statistics";
import { ManpowerTable } from "@/components/admin/manpower-table";

import type { Manpower } from "@/types/admin-complaint";
import type { ManpowerFormData } from "@/lib/validations/manpower";
import { AssignedComplaints } from "@/components/admin/assigned-complaints";
import { useAdminData } from "@/components/admin/admin-data-provider";
import { hasActiveComplaints } from "@/lib/utils/manpower-status";
import { toast } from "sonner";

export default function AdminManpowerPage() {
  //   const [manpower, setManpower] = useState<Manpower[]>(
  //     adminComplaintData.manpower,
  //   );

  //   const [complaints, setComplaints] = useState(adminComplaintData.complaints);
  const { manpower, setManpower, complaints, setComplaints } = useAdminData();

  const handleAddManpower = (data: ManpowerFormData) => {
    const newManpower: Manpower = {
      id:
        manpower.length > 0
          ? Math.max(...manpower.map((person) => person.id)) + 1
          : 1,
      name: data.name,
      phone: data.phone,
      status: data.status,
    };

    setManpower((currentManpower) => [...currentManpower, newManpower]);
  };

  const handleUpdateStatus = (id: number, status: Manpower["status"]) => {
    if (status === "available" && hasActiveComplaints(id, complaints)) {
      toast.error(
        "This member has active complaints and cannot be marked available.",
      );
      return;
    }

    setManpower((currentManpower) =>
      currentManpower.map((person) =>
        person.id === id ? { ...person, status } : person,
      ),
    );
  };

  const handleDeleteManpower = (manpowerId: number) => {
    if (hasActiveComplaints(manpowerId, complaints)) {
      toast.error(
        "Cannot delete this member because they have active complaints assigned.",
      );
      return;
    }

    setManpower((currentManpower) =>
      currentManpower.filter((person) => person.id !== manpowerId),
    );

    const updatedComplaints = complaints.map((complaint) =>
      complaint.assignedManpowerId === manpowerId
        ? { ...complaint, assignedManpowerId: undefined }
        : complaint,
    );

    setComplaints(updatedComplaints);

    toast.success("Manpower member deleted successfully.");
  };

  return (
    <div className="w-full min-w-0 flex-1 space-y-6 p-4 sm:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Manpower</h1>

        <p className="mt-1 text-muted-foreground">
          Manage technical staff and their availability.
        </p>
      </div>

      <ManpowerStatistics manpower={manpower} />

      <AddManpowerForm onAddManpower={handleAddManpower} />

      <ManpowerTable
        manpower={manpower}
        onUpdateStatus={handleUpdateStatus}
        onDeleteManpower={handleDeleteManpower}
      />

      <AssignedComplaints manpower={manpower} complaints={complaints} />
    </div>
  );
}
