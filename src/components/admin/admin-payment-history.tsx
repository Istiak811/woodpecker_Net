"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type {
  AdminPayment,
  AdminPaymentStatus,
} from "@/types/admin-billing";

interface AdminPaymentHistoryProps {
  payments: AdminPayment[];
}

export function AdminPaymentHistory({
  payments,
}: AdminPaymentHistoryProps) {
  const [search, setSearch] = useState("");

  const filteredPayments = useMemo(() => {
    const searchTerm = search.toLowerCase().trim();

    if (!searchTerm) {
      return payments;
    }

    return payments.filter((payment) => {
      return (
        payment.invoice
          .toLowerCase()
          .includes(searchTerm) ||
        payment.customerId
          .toLowerCase()
          .includes(searchTerm) ||
        payment.customerName
          .toLowerCase()
          .includes(searchTerm)
      );
    });
  }, [payments, search]);

  const getStatusVariant = (
    status: AdminPaymentStatus,
  ) => {
    if (status === "paid") {
      return "default";
    }

    if (status === "failed") {
      return "destructive";
    }

    return "secondary";
  };

  return (
    <div className="rounded-xl border bg-card">
      {/* Header */}
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">
            Payment History
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            View payment records from all customers.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <input
            type="text"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="Search payments..."
            className="w-full rounded-md border bg-background py-2 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </div>

      {/* Table */}
      <div className="min-w-0 overflow-x-auto">
        <table className="w-full min-w-[850px]">
          <thead>
            <tr className="border-t bg-muted/50 text-left">
              <th className="px-5 py-3 text-sm font-medium">
                Invoice
              </th>

              <th className="px-5 py-3 text-sm font-medium">
                Customer
              </th>

              <th className="px-5 py-3 text-sm font-medium">
                Amount
              </th>

              <th className="px-5 py-3 text-sm font-medium">
                Method
              </th>

              <th className="px-5 py-3 text-sm font-medium">
                Status
              </th>

              <th className="px-5 py-3 text-sm font-medium">
                Date
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredPayments.map((payment) => (
              <tr
                key={payment.id}
                className="border-t"
              >
                <td className="px-5 py-4">
                  <p className="font-medium">
                    {payment.invoice}
                  </p>
                </td>

                <td className="px-5 py-4">
                  <p className="font-medium">
                    {payment.customerName}
                  </p>

                  <p className="text-sm text-muted-foreground">
                    {payment.customerId}
                  </p>
                </td>

                <td className="px-5 py-4 font-medium">
                  ৳{payment.amount.toLocaleString()}
                </td>

                <td className="px-5 py-4">
                  {payment.paymentMethod}
                </td>

                <td className="px-5 py-4">
                  <Badge
                    variant={getStatusVariant(
                      payment.status,
                    )}
                  >
                    {payment.status}
                  </Badge>
                </td>

                <td className="px-5 py-4 text-sm">
                  {payment.date}
                </td>
              </tr>
            ))}

            {filteredPayments.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-10 text-center text-sm text-muted-foreground"
                >
                  No payments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}