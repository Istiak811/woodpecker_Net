import type { Manpower } from "@/types/admin-complaint";

interface ManpowerStatisticsProps {
  manpower: Manpower[];
}

export function ManpowerStatistics({
  manpower,
}: ManpowerStatisticsProps) {
  const available = manpower.filter(
    (person) => person.status === "available",
  ).length;

  const assigned = manpower.filter(
    (person) => person.status === "assigned",
  ).length;

  const busy = manpower.filter(
    (person) => person.status === "busy",
  ).length;

  const stats = [
    {
      title: "Total Staff",
      value: manpower.length,
    },
    {
      title: "Available",
      value: available,
    },
    {
      title: "Assigned",
      value: assigned,
    },
    {
      title: "Busy",
      value: busy,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="rounded-xl border bg-card p-5"
        >
          <p className="text-sm text-muted-foreground">
            {stat.title}
          </p>

          <p className="mt-2 text-2xl font-bold">
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  );
}