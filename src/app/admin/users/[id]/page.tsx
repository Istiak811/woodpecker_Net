import { notFound } from "next/navigation";


import { Badge } from "@/components/ui/badge";
import { users } from "@/data/user";

interface UserDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function UserDetailsPage({
  params,
}: UserDetailsPageProps) {
  const { id } = await params;

  const user = users.find(
    (item) => item.id === Number(id),
  );

  if (!user) {
    notFound();
  }

  return (
    <div className="w-full min-w-0 flex-1 space-y-6 p-4 sm:p-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          User Details
        </h1>

        <p className="mt-1 text-muted-foreground">
          View customer account information.
        </p>
      </div>

      {/* User Header */}
      <div className="rounded-xl border bg-card p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-muted-foreground">
              Customer ID
            </p>

            <h2 className="mt-1 text-xl font-semibold">
              {user.customerId}
            </h2>

            <p className="mt-1 text-muted-foreground">
              {user.fullName}
            </p>
          </div>

          <Badge
            variant={
              user.status === "active"
                ? "default"
                : user.status === "suspended"
                  ? "secondary"
                  : "outline"
            }
          >
            {user.status}
          </Badge>
        </div>
      </div>

      {/* Personal Information */}
      <div className="rounded-xl border bg-card p-5">
        <h2 className="text-lg font-semibold">
          Personal Information
        </h2>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-muted-foreground">
              Full Name
            </p>

            <p className="mt-1 font-medium">
              {user.fullName}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Email
            </p>

            <p className="mt-1 break-all font-medium">
              {user.email}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Phone
            </p>

            <p className="mt-1 font-medium">
              {user.phone}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Customer ID
            </p>

            <p className="mt-1 font-medium">
              {user.customerId}
            </p>
          </div>
        </div>
      </div>

      {/* Connection Information */}
      <div className="rounded-xl border bg-card p-5">
        <h2 className="text-lg font-semibold">
          Connection Information
        </h2>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-muted-foreground">
              Package
            </p>

            <p className="mt-1 font-medium">
              {user.packageName}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Speed
            </p>

            <p className="mt-1 font-medium">
              {user.speed}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Account Status
            </p>

            <p className="mt-1">
              <Badge variant="outline">
                {user.status}
              </Badge>
            </p>
          </div>
        </div>
      </div>

      {/* Billing Information */}
      <div className="rounded-xl border bg-card p-5">
        <h2 className="text-lg font-semibold">
          Billing Information
        </h2>

        <div className="mt-5">
          <p className="text-sm text-muted-foreground">
            Current Bill Status
          </p>

          <div className="mt-2">
            <Badge
              variant={
                user.billStatus === "paid"
                  ? "default"
                  : "destructive"
              }
            >
              {user.billStatus === "paid"
                ? "Paid"
                : "Unpaid"}
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
}