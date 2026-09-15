import {
  AlertCircle,
  Bell,
  CheckCircle2,
  CircleDollarSign,
} from "lucide-react";

import type { DashboardData } from "@/types/dashboard";
import { EmptyState } from "./empty-state";

interface RecentActivityProps {
  data: DashboardData;
}

export function RecentActivity({ data }: RecentActivityProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {/* Recent Payments */}
      <div className="rounded-xl border bg-card p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-muted p-2">
            <CircleDollarSign className="size-5" />
          </div>

          <div>
            <h2 className="font-semibold">Recent Payments</h2>

            <p className="text-sm text-muted-foreground">
              Your latest payments
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {data.payments.length === 0 ? (
            <EmptyState
              title="No payments yet"
              description="Your payment history will appear here."
            />
          ) : (
            data.payments.slice(0, 3).map((payment) => (
              <div
                key={payment.id}
                className="flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="font-medium">{payment.invoice}</p>

                  <p className="text-sm text-muted-foreground">
                    {payment.date}
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <p className="font-medium">
                    ৳{payment.amount.toLocaleString()}
                  </p>

                  <p className="text-xs capitalize text-muted-foreground">
                    {payment.status}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Recent Complaints */}
      <div className="rounded-xl border bg-card p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-muted p-2">
            <AlertCircle className="size-5" />
          </div>

          <div>
            <h2 className="font-semibold">Recent Complaints</h2>

            <p className="text-sm text-muted-foreground">
              Latest support requests
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {data.recentComplaints.length === 0 ? (
            <EmptyState
              title="No complaints"
              description="You don't have any recent complaints."
            />
          ) : (
            data.recentComplaints.slice(0, 3).map((complaint) => (
              <div
                key={complaint.id}
                className="flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium">{complaint.subject}</p>

                  <p className="text-sm text-muted-foreground">
                    {complaint.createdAt}
                  </p>
                </div>

                <span className="shrink-0 text-xs capitalize text-muted-foreground">
                  {complaint.status}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Recent Notices */}
      <div className="rounded-xl border bg-card p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-muted p-2">
            <Bell className="size-5" />
          </div>

          <div>
            <h2 className="font-semibold">Recent Notices</h2>

            <p className="text-sm text-muted-foreground">
              Latest announcements
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {data.notices.length === 0 ? (
            <EmptyState
              title="No notices"
              description="There are no announcements at the moment."
            />
          ) : (
            data.notices.slice(0, 3).map((notice) => (
              <div key={notice.id} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0" />

                <div className="min-w-0">
                  <p className="truncate font-medium">{notice.title}</p>

                  <p className="text-sm text-muted-foreground">
                    {notice.createdAt}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
