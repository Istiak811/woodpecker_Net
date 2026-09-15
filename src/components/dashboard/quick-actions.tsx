import Link from "next/link";
import {
  CreditCard,
  FileText,
  MessageSquarePlus,
  Wifi,
} from "lucide-react";

const actions = [
  {
    title: "Make Payment",
    description: "Pay your current bill",
    href: "/billing",
    icon: CreditCard,
  },
  {
    title: "Add Complaint",
    description: "Report an internet issue",
    href: "/complaints",
    icon: MessageSquarePlus,
  },
  {
    title: "Connection",
    description: "View connection details",
    href: "/connection",
    icon: Wifi,
  },
  {
    title: "Documents",
    description: "Manage your documents",
    href: "/documents",
    icon: FileText,
  },
];

export function QuickActions() {
  return (
    <div className="rounded-xl border bg-card p-5">
      <div>
        <h2 className="text-lg font-semibold">
          Quick Actions
        </h2>

        <p className="text-sm text-muted-foreground">
          Quickly access common actions.
        </p>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.href}
              href={action.href}
              className="group rounded-xl border p-4 transition hover:bg-muted"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted transition group-hover:bg-background">
                <Icon className="h-5 w-5" />
              </div>

              <h3 className="mt-4 font-medium">
                {action.title}
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                {action.description}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}