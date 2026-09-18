import type { AdminComplaintData } from "@/types/admin-complaint";

export const adminComplaintData: AdminComplaintData = {
  complaints: [
    {
      id: 1,
      customerId: "WP-1001",
      customerName: "Rahim Ahmed",
      subject: "Internet connection dropping frequently",
      category: "connection",
      description:
        "The internet connection disconnects several times throughout the day.",
      priority: "high",
      status: "open",
      createdAt: "September 05, 2026",
    },

    {
      id: 2,
      customerId: "WP-1002",
      customerName: "Karim Hasan",
      subject: "Internet speed is very slow",
      category: "speed",
      description:
        "Internet speed becomes significantly slower during the evening.",
      priority: "medium",
      status: "in-progress",
      createdAt: "September 02, 2026",
      assignedManpowerId: 1,
    },

    {
      id: 3,
      customerId: "WP-1003",
      customerName: "Nusrat Jahan",
      subject: "Router needs technical inspection",
      category: "technical",
      description:
        "The router is frequently restarting and may require technical support.",
      priority: "medium",
      status: "resolved",
      createdAt: "August 25, 2026",
      assignedManpowerId: 2,
    },

    {
      id: 4,
      customerId: "WP-1004",
      customerName: "Tanvir Hossain",
      subject: "Incorrect billing amount",
      category: "billing",
      description:
        "The bill amount appears to be different from the expected monthly charge.",
      priority: "low",
      status: "closed",
      createdAt: "August 15, 2026",
    },

    {
      id: 5,
      customerId: "WP-1005",
      customerName: "Sadia Akter",
      subject: "No internet connection",
      category: "connection",
      description:
        "The internet connection is completely unavailable since this morning.",
      priority: "high",
      status: "open",
      createdAt: "September 08, 2026",
    },
  ],

  manpower: [
    {
      id: 1,
      name: "Hasan Mahmud",
      phone: "01711112222",
      status: "assigned",
    },

    {
      id: 2,
      name: "Rakib Hossain",
      phone: "01822223333",
      status: "busy",
    },

    {
      id: 3,
      name: "Sabbir Ahmed",
      phone: "01933334444",
      status: "available",
    },

    {
      id: 4,
      name: "Imran Khan",
      phone: "01644445555",
      status: "available",
    },
  ],
};