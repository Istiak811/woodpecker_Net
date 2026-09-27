import type {
  AdminComplaint,
  Manpower,
} from "@/types/admin-complaint";

interface AssignedComplaintsProps {
  manpower: Manpower[];
  complaints: AdminComplaint[];
}

export function AssignedComplaints({
  manpower,
  complaints,
}: AssignedComplaintsProps) {
  return (
    <div className="space-y-4 rounded-xl border bg-card p-4 sm:p-6">
      <div>
        <h2 className="font-semibold">
          Assigned Complaints
        </h2>

        <p className="text-sm text-muted-foreground">
          View complaints assigned to each staff member.
        </p>
      </div>

      {manpower.map((person) => {
        const assignedComplaints = complaints.filter(
          (complaint) =>
            complaint.assignedManpowerId === person.id,
        );

        return (
          <div
            key={person.id}
            className="space-y-3 rounded-lg border p-4"
          >
            <div>
              <h3 className="font-medium">
                {person.name}
              </h3>

              <p className="text-sm text-muted-foreground">
                MP-{person.id} · {person.phone}
              </p>
            </div>

            {assignedComplaints.length > 0 ? (
              <div className="space-y-3">
                {assignedComplaints.map((complaint) => (
                  <div
                    key={complaint.id}
                    className="rounded-md bg-muted/50 p-3"
                  >
                    <p className="font-medium">
                      {complaint.subject}
                    </p>

                    <p className="mt-1 text-sm text-muted-foreground">
                      {complaint.customerName} ·{" "}
                      {complaint.customerId}
                    </p>

                    <p className="mt-2 text-xs capitalize text-muted-foreground">
                      Status:{" "}
                      {complaint.status.replace("-", " ")}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No complaints assigned.
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}