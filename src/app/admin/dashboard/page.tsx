import { AdminRecentComplaints } from "@/components/admin/admin-recent-complaints";
import { AdminRecentPayments } from "@/components/admin/admin-recent-payments";
import { AdminStatistics } from "@/components/admin/admin-statistics";
import { ComplaintStatusChart } from "@/components/admin/complaint-status-chart";
import { PaymentCollectionChart } from "@/components/admin/payment-collection-chart";
import { adminStats } from "@/data/admin";
import { adminBillingData } from "@/data/admin-billing";
import { paymentCollectionData } from "@/data/admin-chart";
import { adminComplaintData } from "@/data/admin-complaint";
import { getComplaintStatusData } from "@/data/admin-complaint-chart";

export default function AdminDashboardPage() {
  return (
    <div className="w-full min-w-0 flex-1 space-y-6 p-4 sm:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Admin Dashboard</h1>

        <p className="mt-1 text-muted-foreground">
          Manage your WiFi provider system.
        </p>
      </div>

      <AdminStatistics stats={adminStats} />
      <div className="grid gap-6 lg:grid-cols-2">
        <PaymentCollectionChart data={paymentCollectionData} />

        <ComplaintStatusChart
          data={getComplaintStatusData(adminComplaintData.complaints)}
        />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <AdminRecentComplaints complaints={adminComplaintData.complaints} />

        <AdminRecentPayments payments={adminBillingData.payments} />
      </div>
    </div>
  );
}
