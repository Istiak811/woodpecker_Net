export type UserBillStatus =
  | "paid"
  | "unpaid";

export type UserStatus =
  | "active"
  | "inactive"
  | "suspended";

export interface User {
  id: number;
  customerId: string;
  fullName: string;
  email: string;
  phone: string;
  packageName: string;
  speed: string;
  billStatus: UserBillStatus;
  status: UserStatus;
}