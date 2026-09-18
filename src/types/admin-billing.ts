export type AdminPaymentStatus =
  | "paid"
  | "pending"
  | "failed";

export interface AdminPayment {
  id: number;
  invoice: string;
  customerId: string;
  customerName: string;
  amount: number;
  paymentMethod: string;
  status: AdminPaymentStatus;
  date: string;
}

export interface AdminBillingData {
  totalCollection: number;
  paidUsers: number;
  unpaidUsers: number;
  payments: AdminPayment[];
}