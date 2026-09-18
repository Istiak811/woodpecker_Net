import type { AdminBillingData } from "@/types/admin-billing";

export const adminBillingData: AdminBillingData = {
  totalCollection: 105000,

  paidUsers: 105,

  unpaidUsers: 15,

  payments: [
    {
      id: 1,
      invoice: "INV-2026-009",
      customerId: "WP-1001",
      customerName: "Rahim Ahmed",
      amount: 1000,
      paymentMethod: "bKash",
      status: "paid",
      date: "September 05, 2026",
    },

    {
      id: 2,
      invoice: "INV-2026-010",
      customerId: "WP-1003",
      customerName: "Nusrat Jahan",
      amount: 1000,
      paymentMethod: "Nagad",
      status: "paid",
      date: "September 05, 2026",
    },

    {
      id: 3,
      invoice: "INV-2026-011",
      customerId: "WP-1005",
      customerName: "Sadia Akter",
      amount: 1000,
      paymentMethod: "Cash",
      status: "paid",
      date: "September 06, 2026",
    },

    {
      id: 4,
      invoice: "INV-2026-012",
      customerId: "WP-1002",
      customerName: "Karim Hasan",
      amount: 1000,
      paymentMethod: "bKash",
      status: "pending",
      date: "September 07, 2026",
    },

    {
      id: 5,
      invoice: "INV-2026-013",
      customerId: "WP-1004",
      customerName: "Tanvir Hossain",
      amount: 1000,
      paymentMethod: "Nagad",
      status: "failed",
      date: "September 07, 2026",
    },
  ],
};