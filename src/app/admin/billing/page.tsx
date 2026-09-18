import { AdminBillingStatistics } from "@/components/admin/admin-billing-statistics";
import { AdminPaymentHistory } from "@/components/admin/admin-payment-history";
import { adminBillingData } from "@/data/admin-billing";


export default function AdminDashboardPage() {
  return (
    <div className="w-full min-w-0 flex-1 space-y-6 p-4 sm:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Admin Dashboard</h1>

        <p className="mt-1 text-muted-foreground">
          Manage your WiFi provider system.
        </p>
      </div>
      <AdminBillingStatistics billing={adminBillingData} />
      <AdminPaymentHistory payments={adminBillingData.payments} />
    </div>
  );
}
