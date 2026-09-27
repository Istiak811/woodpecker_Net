import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import type { AdminPayment } from "@/types/admin-billing";

interface AdminRecentPaymentsProps {
  payments: AdminPayment[];
}

export function AdminRecentPayments({
  payments,
}: AdminRecentPaymentsProps) {
  const recentPayments = payments.slice(0, 5);

  return (
    <div className="rounded-xl border bg-card">
      <div className="flex items-center justify-between border-b p-4">
        <div>
          <h2 className="font-semibold">
            Recent Payments
          </h2>

          <p className="text-sm text-muted-foreground">
            Latest customer payments.
          </p>
        </div>

        <Link
          href="/admin/billing"
          className="text-sm font-medium text-primary hover:underline"
        >
          View all
        </Link>
      </div>

      <div className="divide-y">
        {recentPayments.map((payment) => (
          <div
            key={payment.id}
            className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0">
              <p className="font-medium">
                {payment.customerName}
              </p>

              <p className="text-sm text-muted-foreground">
                {payment.invoice} • {payment.paymentMethod}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold">
                ৳{payment.amount.toLocaleString()}
              </span>

              <Badge
                variant={
                  payment.status === "paid"
                    ? "default"
                    : payment.status === "pending"
                      ? "secondary"
                      : "destructive"
                }
              >
                {payment.status.charAt(0).toUpperCase() +
                  payment.status.slice(1)}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}