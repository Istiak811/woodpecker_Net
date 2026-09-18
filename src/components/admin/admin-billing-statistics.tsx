import {
  CircleDollarSign,
  UserCheck,
  UserRoundX,
} from "lucide-react";

import type { AdminBillingData } from "@/types/admin-billing";

interface AdminBillingStatisticsProps {
  billing: AdminBillingData;
}

export function AdminBillingStatistics({
  billing,
}: AdminBillingStatisticsProps) {
  const statistics = [
    {
      title: "Total Collection",
      value: `৳${billing.totalCollection.toLocaleString()}`,
      description: "Total payments collected",
      icon: CircleDollarSign,
    },
    {
      title: "Paid Users",
      value: billing.paidUsers.toLocaleString(),
      description: "Users who paid their bill",
      icon: UserCheck,
    },
    {
      title: "Unpaid Users",
      value: billing.unpaidUsers.toLocaleString(),
      description: "Users with pending bills",
      icon: UserRoundX,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {statistics.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-xl border bg-card p-5"
          >
            <div className="flex items-center justify-between">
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