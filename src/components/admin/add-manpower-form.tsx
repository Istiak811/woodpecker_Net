"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  manpowerSchema,
  type ManpowerFormData,
} from "@/lib/validations/manpower";

interface AddManpowerFormProps {
  onAddManpower: (data: ManpowerFormData) => void;
}

export function AddManpowerForm({
  onAddManpower,
}: AddManpowerFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ManpowerFormData>({
    resolver: zodResolver(manpowerSchema),
    defaultValues: {
      name: "",
      phone: "",
      status: "available",
    },
  });

  const onSubmit = (data: ManpowerFormData) => {
    onAddManpower(data);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 rounded-xl border bg-card p-4 sm:p-6"
    >
      <div>
        <h2 className="font-semibold">Add Staff Member</h2>

        <p className="text-sm text-muted-foreground">
          Register a new technical staff member.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="space-y-2">
          <label className="text-sm font-medium">
            Full Name
          </label>

          <input
            {...register("name")}
            placeholder="Enter full name"
            className="h-10 w-full rounded-md border bg-background px-3 text-sm"
          />

          {errors.name && (
            <p className="text-sm text-destructive">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">
            Phone Number
          </label>

          <input
            {...register("phone")}
            placeholder="01XXXXXXXXX"
            className="h-10 w-full rounded-md border bg-background px-3 text-sm"
          />

          {errors.phone && (
            <p className="text-sm text-destructive">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">
            Availability
          </label>

          <select
            {...register("status")}
            className="h-10 w-full rounded-md border bg-background px-3 text-sm"
          >
            <option value="available">Available</option>
            <option value="assigned">Assigned</option>
            <option value="busy">Busy</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
      >
        Add Staff Member
      </button>
    </form>
  );
}