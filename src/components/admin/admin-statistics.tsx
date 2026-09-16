import {
  CircleDollarSign,
  UserCheck,
  UserRound,
  UserRoundX,
} from "lucide-react";

import type { AdminStats } from "@/types/admin";

interface AdminStatisticsProps {
  stats: AdminStats;
}

export function AdminStatistics({
  stats,
}: AdminStatisticsProps) {
  const statistics = [
    {
      title: "Total Users",
      value: stats.totalUsers.toLocaleString(),
      description: "Registered customers",
      icon: UserRound,
    },
    {
      title: "Paid Users",
      value: stats.paidUsers.toLocaleString(),
      description: "Users who paid their bill",
      icon: UserCheck,
    },
    {
      title: "Unpaid Users",
      value: stats.unpaidUsers.toLocaleString(),
      description: "Users with pending bills",
      icon: UserRoundX,
    },
    {
      title: "Total Collection",
      value: `৳${stats.totalCollection.toLocaleString()}`,
      description: "Total collected this period",
      icon: CircleDollarSign,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {statistics.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-xl border bg-card p-5"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="rounded-lg bg-muted p-2">
                <Icon className="size-5" />
              </div>
            </div>

            <div className="mt-4">
              <p className="text-sm text-muted-foreground">
                {stat.title}
              </p>

              <p className="mt-1 text-2xl font-semibold">
                {stat.value}
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                {stat.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}