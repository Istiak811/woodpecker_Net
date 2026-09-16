"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  userSchema,
  type UserFormData,
} from "@/lib/validations/user";

interface AddUserFormProps {
  onSubmitUser: (data: UserFormData) => void;
}

export function AddUserForm({
  onSubmitUser,
}: AddUserFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      packageName: "",
      speed: "",
      status: "active",
      billStatus: "unpaid",
    },
  });

  const handleFormSubmit = (data: UserFormData) => {
    onSubmitUser(data);
    reset();
  };

  return (
    <div className="rounded-xl border bg-card p-5">
      <div>
        <h2 className="text-lg font-semibold">
          Add New User
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Create a new customer account.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(handleFormSubmit)}
        className="mt-6 space-y-5"
      >
        {/* Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="text-sm font-medium"
          >
            Full Name
          </label>

          <input
            id="fullName"
            type="text"
            {...register("fullName")}
            placeholder="Enter full name"
            className="mt-2 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
          />

          {errors.fullName && (
            <p className="mt-1 text-sm text-destructive">
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="text-sm font-medium"
          >
            Email
          </label>

          <input
            id="email"
            type="email"
            {...register("email")}
            placeholder="customer@example.com"
            className="mt-2 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
          />

          {errors.email && (
            <p className="mt-1 text-sm text-destructive">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="phone"
            className="text-sm font-medium"
          >
            Phone
          </label>

          <input
            id="phone"
            type="text"
            {...register("phone")}
            placeholder="017XXXXXXXX"
            className="mt-2 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
          />

          {errors.phone && (
            <p className="mt-1 text-sm text-destructive">
              {errors.phone.message}
            </p>
          )}
        </div>

        {/* Package + Speed */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="packageName"
              className="text-sm font-medium"
            >
              Package
            </label>

            <select
              id="packageName"
              {...register("packageName")}
              className="mt-2 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">
                Select package
              </option>
              <option value="Basic 10 Mbps">
                Basic 10 Mbps
              </option>
              <option value="Standard 15 Mbps">
                Standard 15 Mbps
              </option>
              <option value="Premium 20 Mbps">
                Premium 20 Mbps
              </option>
            </select>

            {errors.packageName && (
              <p className="mt-1 text-sm text-destructive">
                {errors.packageName.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="speed"
              className="text-sm font-medium"
            >
              Speed
            </label>

            <select
              id="speed"
              {...register("speed")}
              className="mt-2 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">
                Select speed
              </option>
              <option value="10 Mbps">
                10 Mbps
              </option>
              <option value="15 Mbps">
                15 Mbps
              </option>
              <option value="20 Mbps">
                20 Mbps
              </option>
              <option value="30 Mbps">
                30 Mbps
              </option>
              <option value="50 Mbps">
                50 Mbps
              </option>
            </select>

            {errors.speed && (
              <p className="mt-1 text-sm text-destructive">
                {errors.speed.message}
              </p>
            )}
          </div>
        </div>

        {/* Account Status + Bill Status */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="status"
              className="text-sm font-medium"
            >
              Account Status
            </label>

            <select
              id="status"
              {...register("status")}
              className="mt-2 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="active">
                Active
              </option>
              <option value="inactive">
                Inactive
              </option>
              <option value="suspended">
                Suspended
              </option>
            </select>

            {errors.status && (
              <p className="mt-1 text-sm text-destructive">
                {errors.status.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="billStatus"
              className="text-sm font-medium"
            >
              Bill Status
            </label>

            <select
              id="billStatus"
              {...register("billStatus")}
              className="mt-2 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="unpaid">
                Unpaid
              </option>
              <option value="paid">
                Paid
              </option>
            </select>

            {errors.billStatus && (
              <p className="mt-1 text-sm text-destructive">
                {errors.billStatus.message}
              </p>
            )}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="submit"
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Add User
          </button>

          <button
            type="button"
            onClick={() => reset()}
            className="rounded-md border px-4 py-2 text-sm font-medium"
          >
            Clear
          </button>
        </div>
      </form>
    </div>
  );
}