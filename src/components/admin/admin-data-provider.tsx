/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

import { useEffect } from "react";
import {
  getActiveComplaintCount,
  getManpowerStatus,
} from "@/lib/utils/manpower-status";

import type { AdminComplaint, Manpower } from "@/types/admin-complaint";
import { adminComplaintData } from "@/data/admin-complaint";
import { MAX_ACTIVE_COMPLAINTS } from "@/lib/constants/admin";
import { toast } from "sonner";

interface AdminDataContextType {
  complaints: AdminComplaint[];
  manpower: Manpower[];
  setComplaints: React.Dispatch<React.SetStateAction<AdminComplaint[]>>;
  setManpower: React.Dispatch<React.SetStateAction<Manpower[]>>;
  handleUpdateComplaint: (updatedComplaint: AdminComplaint) => void;
}
const STORAGE_KEY = "woodpecker-admin-data";

const AdminDataContext = createContext<AdminDataContextType | undefined>(
  undefined,
);

export function AdminDataProvider({ children }: { children: ReactNode }) {
  const [complaints, setComplaints] = useState<AdminComplaint[]>(
    adminComplaintData.complaints,
  );

  const [manpower, setManpower] = useState<Manpower[]>(
    adminComplaintData.manpower,
  );

  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => {
    try {
      const savedData = localStorage.getItem(STORAGE_KEY);

      if (savedData) {
        const parsedData = JSON.parse(savedData);

        if (
          Array.isArray(parsedData.complaints) &&
          Array.isArray(parsedData.manpower)
        ) {
          setComplaints(parsedData.complaints);
          setManpower(parsedData.manpower);
        }
      }
    } catch (error) {
      console.error("Failed to load admin data:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    localStorage.setItem(STORAGE_KEY, JSON.stringify({ complaints, manpower }));
  }, [complaints, manpower, isLoaded]);

  const handleUpdateComplaint = (updatedComplaint: AdminComplaint) => {
    const isActiveComplaint =
      updatedComplaint.status !== "resolved" &&
      updatedComplaint.status !== "closed";

    if (updatedComplaint.assignedManpowerId && isActiveComplaint) {
      const activeCount = getActiveComplaintCount(
        updatedComplaint.assignedManpowerId,
        complaints,
        updatedComplaint.id,
      );

      if (activeCount >= MAX_ACTIVE_COMPLAINTS) {
        toast.error("This manpower member has reached the 5-complaint limit.");
        return;
      }
    }
    const previousComplaint = complaints.find(
      (complaint) => complaint.id === updatedComplaint.id,
    );

    const updatedComplaints = complaints.map((complaint) =>
      complaint.id === updatedComplaint.id ? updatedComplaint : complaint,
    );

    setComplaints(updatedComplaints);

    const affectedManpowerIds = new Set<number>();

    if (previousComplaint?.assignedManpowerId) {
      affectedManpowerIds.add(previousComplaint.assignedManpowerId);
    }

    if (updatedComplaint.assignedManpowerId) {
      affectedManpowerIds.add(updatedComplaint.assignedManpowerId);
    }

    setManpower((currentManpower) =>
      currentManpower.map((person) =>
        affectedManpowerIds.has(person.id)
          ? {
              ...person,
              status: getManpowerStatus(
                person.id,
                updatedComplaints,
                person.status,
              ),
            }
          : person,
      ),
    );
  };

  if (!isLoaded) {
  return (
<div className="flex min-h-screen items-center justify-center">
  <div className="flex flex-col items-center gap-3">
    <div
      className="size-8 animate-spin rounded-full border-4 border-muted border-t-primary"
      aria-label="Loading"
    />

    <p className="text-sm text-muted-foreground">
      Loading admin data...
    </p>
  </div>
</div>
  );
}

  return (
    <AdminDataContext.Provider
      value={{
        complaints,
        manpower,
        setComplaints,
        setManpower,
        handleUpdateComplaint,
      }}
    >
      {children}
    </AdminDataContext.Provider>
  );
}

export function useAdminData() {
  const context = useContext(AdminDataContext);

  if (!context) {
    throw new Error("useAdminData must be used within AdminDataProvider");
  }

  return context;
}
