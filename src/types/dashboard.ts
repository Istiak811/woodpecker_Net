import { Payment } from "./billing";
import { ComplaintStatus } from "./complaint";
import { Notice } from "./notice";

export type ConnectionStatus = "connected" | "disconnected" | "suspended";

export type PaymentStatus = "paid" | "pending" | "failed";

export interface ConnectionInfo {
  status: ConnectionStatus;
  packageName: string;
  speed: string;
}

export interface BillingInfo {
  amount: number;
  paidTill: string;
  status: PaymentStatus;
}

export interface ComplaintSummary {
  openCount: number;
}

export interface Complaint {
  subject: ReactNode;
  createdAt: ReactNode;
  id: number;
  title: string;
  date: string;
  status: ComplaintStatus;
}

export interface DashboardData {
  connection: ConnectionInfo;
  billing: BillingInfo;
  complaints: ComplaintSummary;
  notices: Notice[];
  payments: Payment[];
  recentComplaints: Complaint[];
}
