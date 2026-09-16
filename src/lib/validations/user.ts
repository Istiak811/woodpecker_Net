import { z } from "zod";

export const userSchema = z.object({
  fullName: z
    .string()
    .min(2, "Name must be at least 2 characters"),

  email: z
    .string()
    .email("Please enter a valid email address"),

  phone: z
    .string()
    .min(10, "Please enter a valid phone number"),

  packageName: z
    .string()
    .min(1, "Package is required"),

  speed: z
    .string()
    .min(1, "Speed is required"),

  status: z.enum([
    "active",
    "inactive",
    "suspended",
  ]),

  billStatus: z.enum([
    "paid",
    "unpaid",
  ]),
});

export type UserFormData = z.infer<
  typeof userSchema
>;