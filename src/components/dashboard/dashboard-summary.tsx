import {
  CircleDollarSign,
  MessageCircleWarning,
  Wifi,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";

import type { DashboardData } from "@/types/dashboard";

interface DashboardSummaryProps {
  data: DashboardData;
}

export function DashboardSummary({
  data,
}: DashboardSummaryProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {/* Connection */}
      <div className="rounded-xl border bg-card p-5">
        <div className="flex items-center justify-between">
          <div className="rounded-lg bg-muted p-2">
            <Wifi className="size-5" />
          </div>

          <Badge
            variant={
              data.connection.status === "connected"
                ? "default"
                : "destructive"
            }
          >
            {data.connection.status === "connected"
              ? "Connected"
              : "Offline"}
          </Badge>
        </div>

        <div className="mt-4">
          <p className="text-sm text-muted-foreground">
            Connection
          </p>

          <p className="mt-1 text-xl font-semibold">
            {data.connection.packageName}
          </p>

          <p className="mt-1 text-sm text-muted-foreground">
            {data.connection.speed}
          </p>
        </div>
      </div>

      {/* Current Bill */}
      <div className="rounded-xl border bg-card p-5">
        <div className="flex items-center justify-between">
          <div className="rounded-lg bg-muted p-2">
            <CircleDollarSign className="size-5" />
          </div>

          <Badge
            variant={
              data.billing.status === "paid"
                ? "default"
                : "secondary"
            }
          >
            {data.billing.status}
          </Badge>
        </div>

        <div className="mt-4">
          <p className="text-sm text-muted-foreground">
            Current Bill
          </p>

          <p className="mt-1 text-2xl font-semibold">
            ৳{data.billing.amount.toLocaleString()}
          </p>

          <p className="mt-1 text-sm text-muted-foreground">
            Paid till {data.billing.paidTill}
          </p>
        </div>
      </div>

      {/* Complaints */}
      <div className="rounded-xl border bg-card p-5">
        <div className="flex items-center justify-between">
          <div className="rounded-lg bg-muted p-2">
            <MessageCircleWarning className="size-5" />
          </div>

          <Badge
            variant={
              data.complaints.openCount > 0
                ? "destructive"
                : "default"
            }
          >
            {data.complaints.openCount > 0
              ? "Needs Attention"
              : "All Clear"}
          </Badge>
        </div>

        <div className="mt-4">
          <p className="text-sm text-muted-foreground">
            Open Complaints
          </p>

          <p className="mt-1 text-2xl font-semibold">
            {data.complaints.openCount}
          </p>

          <p className="mt-1 text-sm text-muted-foreground">
            Active complaints
          </p>
        </div>
      </div>
    </div>
  );
}