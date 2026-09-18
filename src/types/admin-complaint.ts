export type ManpowerStatus =
  | "available"
  | "assigned"
  | "busy";

export interface Manpower {
  id: number;
  name: string;
  phone: string;
  status: ManpowerStatus;
}

export interface AdminComplaint {
  id: number;
  customerId: string;
  customerName: string;
  subject: string;
  category: string;
  description: string;
  priority: "low" | "medium" | "high";
  status:
    | "open"
    | "in-progress"
    | "resolved"
    | "closed";
  createdAt: string;
  assignedManpowerId?: number;
}

export interface AdminComplaintData {
  complaints: AdminComplaint[];
  manpower: Manpower[];
}